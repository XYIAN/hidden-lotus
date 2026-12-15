'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'

interface LoadingProviderProps {
	children: React.ReactNode
}

const subscribeNoop = () => () => {}

export function LoadingProvider({ children }: LoadingProviderProps) {
	const pathname = usePathname()
	// The path whose one-second overlay has already finished
	const [settledPath, setSettledPath] = useState<string | null>(null)
	// False on the server and during hydration, so the overlay is never in the static HTML
	const hydrated = useSyncExternalStore(
		subscribeNoop,
		() => true,
		() => false
	)
	const loading = hydrated && settledPath !== pathname

	useEffect(() => {
		// Show the overlay for a second on first load and on every route change
		const timer = setTimeout(() => setSettledPath(pathname), 1000)
		return () => clearTimeout(timer)
	}, [pathname])

	return (
		<>
			{children}
			{loading && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 transition-opacity duration-300">
					<div className="bg-white rounded-full p-6 shadow-lg flex flex-col items-center">
						<span className="loader mb-2"></span>
						<span className="text-primary-green font-semibold">Loading...</span>
					</div>
					<style jsx>{`
						.loader {
							border: 4px solid #e0e0e0;
							border-top: 4px solid #7e9c6f;
							border-radius: 50%;
							width: 36px;
							height: 36px;
							animation: spin 1s linear infinite;
						}
						@keyframes spin {
							0% {
								transform: rotate(0deg);
							}
							100% {
								transform: rotate(360deg);
							}
						}
					`}</style>
				</div>
			)}
		</>
	)
}
