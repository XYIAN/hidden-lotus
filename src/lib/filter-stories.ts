import type { Story } from '@/constants/stories'

/**
 * Filters stories by a free-text search (title, excerpt, author) and an
 * exact, case-insensitive category. Empty values match everything.
 */
export function filterStories(
	stories: Story[],
	searchTerm: string,
	category: string
): Story[] {
	const term = searchTerm.trim().toLowerCase()
	const wanted = category.toLowerCase()

	return stories.filter((story) => {
		const matchesTerm =
			!term ||
			story.title.toLowerCase().includes(term) ||
			story.excerpt.toLowerCase().includes(term) ||
			story.author.toLowerCase().includes(term)
		const matchesCategory = !wanted || story.category.toLowerCase() === wanted
		return matchesTerm && matchesCategory
	})
}
