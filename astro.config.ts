import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { outputShapeIntegration } from './src/integrations/output-shape';
import { redirectsIntegration } from './src/integrations/redirects';
import { sitemapIntegration } from './src/integrations/sitemap';

// https://astro.build/config
export default defineConfig({
	// Canonical URLs and the sitemap (added in later steps) use this origin.
	site: 'https://help.emeditor.com',
	// The current site serves section pages at `/cmd/` and leaf pages without a
	// trailing slash. `ignore` leaves both shapes alone; `always` would add a
	// slash to every leaf URL and enlarge the redirect surface.
	trailingSlash: 'ignore',
	// Astro writes `index.html` for section pages and `<name>.html` for leaf
	// pages, which is the shape the Worker's auto-trailing-slash handling serves.
	build: {
		format: 'file',
	},
	outDir: './dist/web',
	// The Help build is fully static and adds no client-side routing.
	prefetch: false,
	// The dev toolbar runs its own audits that are irrelevant to this site.
	devToolbar: {
		enabled: false,
	},
	vite: {
		plugins: [tailwindcss()],
		server: {
			watch: {
				// The dev server registers an fs watcher for every file under the
				// project root. Build outputs and Python virtualenvs hold more than
				// a hundred thousand files that never need live reload; watching
				// them blocks startup for over a minute on Windows and trips Vite's
				// 60-second module runner timeout.
				ignored: [
					'**/_build/**',
					'**/dist/**',
					'**/.venv/**',
					'**/venv/**',
					'**/__pycache__/**',
					'**/automation-test/**',
					'**/.wrangler/**',
				],
			},
		},
	},
	// Help Markdown is rendered by `src/lib/markdown/render.ts` during route
	// generation, so no `markdown` processor is configured here.
	// `file` format writes `en.html` and `en/cmd.html`; the integration moves
	// those to the `index.html` paths the Help URLs use.
	integrations: [outputShapeIntegration(), sitemapIntegration(), redirectsIntegration()],
});
