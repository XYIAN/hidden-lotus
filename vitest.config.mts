import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
	},
	// The app's PostCSS config uses Next's string plugin names; tests do not need CSS.
	css: { postcss: { plugins: [] } },
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: ['./src/test/setup.tsx'],
		include: ['src/**/*.test.{ts,tsx}'],
		css: false,
	},
})
