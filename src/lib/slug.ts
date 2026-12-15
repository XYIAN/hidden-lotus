/** URL slug for a team member, e.g. "Jaideep Patel" -> "jaideep-patel". */
export function teamSlug(name: string): string {
	return name.trim().toLowerCase().replace(/\s+/g, '-')
}
