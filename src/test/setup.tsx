import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { afterEach, vi } from 'vitest'

afterEach(() => cleanup())

export const routerPush = vi.fn()

vi.mock('next/navigation', () => ({
	useRouter: () => ({ push: routerPush, replace: vi.fn(), back: vi.fn() }),
	usePathname: () => '/',
	notFound: () => {
		throw new Error('NEXT_NOT_FOUND')
	},
}))

vi.mock('next/image', () => ({
	default: (props: ComponentProps<'img'> & { fill?: boolean; priority?: boolean }) => {
		const imgProps = { ...props }
		delete imgProps.fill
		delete imgProps.priority
		// eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
		return <img {...imgProps} />
	},
}))

// jsdom does not implement matchMedia or IntersectionObserver
Object.defineProperty(window, 'matchMedia', {
	writable: true,
	value: (query: string) => ({
		matches: false,
		media: query,
		onchange: null,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		addListener: vi.fn(),
		removeListener: vi.fn(),
		dispatchEvent: vi.fn(),
	}),
})

class NoopObserver {
	observe() {}
	unobserve() {}
	disconnect() {}
	takeRecords() {
		return []
	}
}
vi.stubGlobal('IntersectionObserver', NoopObserver)
vi.stubGlobal('ResizeObserver', NoopObserver)
