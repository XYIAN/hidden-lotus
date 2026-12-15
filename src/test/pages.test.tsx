import AboutPage from '@/app/about/page'
import ClassesPage from '@/app/classes/page'
import ContactPage from '@/app/contact/page'
import MorPage from '@/app/mor/page'
import NotFound from '@/app/not-found'
import HomePage from '@/app/page'
import PrivacyPage from '@/app/privacy/page'
import StoryPage from '@/app/story/page'
import TeamPage from '@/app/team/page'
import TermsPage from '@/app/terms/page'
import { TeamCard } from '@/components/common/cards/team-card'
import { classesData } from '@/constants/classes'
import { teamData } from '@/constants/team'
import { Providers } from '@/lib/providers'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { describe, expect, it } from 'vitest'
import { routerPush } from './setup'

const renderPage = (ui: ReactElement) => render(<Providers>{ui}</Providers>)

describe('pages render', () => {
	const pages: Array<[string, () => ReactElement]> = [
		['home', () => <HomePage />],
		['about', () => <AboutPage />],
		['classes', () => <ClassesPage />],
		['team', () => <TeamPage />],
		['story', () => <StoryPage />],
		['contact', () => <ContactPage />],
		['mor', () => <MorPage />],
		['privacy', () => <PrivacyPage />],
		['terms', () => <TermsPage />],
		['not-found', () => <NotFound />],
	]

	it.each(pages)('%s renders a heading without throwing', (_name, page) => {
		renderPage(page())
		expect(screen.getAllByRole('heading').length).toBeGreaterThan(0)
	})

	it('lists every class on the classes page', () => {
		renderPage(<ClassesPage />)
		for (const item of classesData) {
			expect(screen.getAllByText(item.name).length).toBeGreaterThan(0)
		}
	})

	it('lists every team member on the team page', () => {
		renderPage(<TeamPage />)
		for (const member of teamData) {
			expect(screen.getAllByText(member.name).length).toBeGreaterThan(0)
		}
	})
})

describe('TeamCard', () => {
	it('navigates to the slug the static export generates', async () => {
		const member = teamData[0]
		renderPage(<TeamCard member={member} />)
		await userEvent.click(screen.getByRole('button', { name: /learn more/i }))
		expect(routerPush).toHaveBeenCalledWith('/team/jaideep-patel')
	})
})
