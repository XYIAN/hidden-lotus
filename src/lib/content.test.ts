import { classesData } from '@/constants/classes'
import { storiesData } from '@/constants/stories'
import { teamData } from '@/constants/team'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { teamSlug } from './slug'

const inPublic = (path: string) => existsSync(join(process.cwd(), 'public', path))
const unique = (values: unknown[]) => new Set(values).size === values.length

describe('teamSlug', () => {
	it('lowercases and hyphenates names', () => {
		expect(teamSlug('Jaideep Patel')).toBe('jaideep-patel')
		expect(teamSlug('  Mary  Ann   Lee ')).toBe('mary-ann-lee')
	})
})

describe('site content', () => {
	it('gives every team member a unique, URL-safe slug', () => {
		const slugs = teamData.map((member) => teamSlug(member.name))
		expect(unique(slugs)).toBe(true)
		for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/)
	})

	it('gives classes and stories unique ids', () => {
		expect(unique(classesData.map((c) => c.id))).toBe(true)
		expect(unique(storiesData.map((s) => s.id))).toBe(true)
	})

	it('only references images that exist in public/', () => {
		const images = [
			...teamData.map((m) => m.image),
			...storiesData.map((s) => s.image),
			...classesData.map((c) => c.image),
		].filter((image): image is string => Boolean(image))
		expect(images.length).toBeGreaterThan(0)
		for (const image of images) expect(inPublic(image), image).toBe(true)
	})
})
