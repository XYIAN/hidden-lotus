import type { Story } from '@/constants/stories'
import { storiesData } from '@/constants/stories'
import { describe, expect, it } from 'vitest'
import { filterStories } from './filter-stories'

const story = (over: Partial<Story>): Story => ({
	id: 'a',
	title: 'Morning Flow',
	author: 'Ada',
	date: 'January 2025',
	excerpt: 'A gentle start',
	content: '',
	category: 'Yoga',
	image: '/story-1.JPG',
	...over,
})

const stories = [
	story({ id: 'a' }),
	story({ id: 'b', title: 'Sound Bath', author: 'Ben', category: 'Meditation' }),
	story({ id: 'c', title: 'Community Night', excerpt: 'Flow together', category: 'Community' }),
]

describe('filterStories', () => {
	it('returns everything when no filter is set', () => {
		expect(filterStories(stories, '', '')).toHaveLength(3)
	})

	it('searches title, excerpt and author without case sensitivity', () => {
		expect(filterStories(stories, 'FLOW', '').map((s) => s.id)).toEqual(['a', 'c'])
		expect(filterStories(stories, 'ben', '').map((s) => s.id)).toEqual(['b'])
	})

	it('ignores surrounding whitespace in the search term', () => {
		expect(filterStories(stories, '  sound ', '').map((s) => s.id)).toEqual(['b'])
	})

	it('matches the category exactly, ignoring case', () => {
		expect(filterStories(stories, '', 'meditation').map((s) => s.id)).toEqual(['b'])
		expect(filterStories(stories, '', 'med')).toEqual([])
	})

	it('combines search and category', () => {
		expect(filterStories(stories, 'flow', 'community').map((s) => s.id)).toEqual(['c'])
		expect(filterStories(stories, 'flow', 'meditation')).toEqual([])
	})

	it('does not mutate the input', () => {
		const copy = [...stories]
		filterStories(stories, 'flow', 'yoga')
		expect(stories).toEqual(copy)
	})

	it('finds the published story by its author', () => {
		expect(filterStories(storiesData, 'hidden lotus', '')).not.toHaveLength(0)
	})
})
