import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { contentWatchIntegration } from './src/integrations/content-watch';
import { deferredScriptsIntegration } from './src/integrations/deferred-scripts';
import { minifyHtmlIntegration } from './src/integrations/minify-html';
import { outputShapeIntegration } from './src/integrations/output-shape';
import { pagefindIntegration } from './src/integrations/pagefind';
import { sidebarNavIntegration } from './src/integrations/sidebar-nav';
import { sitemapIntegration } from './src/integrations/sitemap';
import { tomlPlugin } from './src/integrations/toml';
import { HELP_ORIGIN } from './src/lib/origin';

// https://astro.build/config
export default defineConfig({
	// Canonical URLs and the sitemap (added in later steps) use this origin.
	site: HELP_ORIGIN,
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
	// Rendering 11,000+ pages serially takes most of the build. Workers load
	// only the languages they render because route enumeration no longer reads
	// site data. The default worker count (CPU cores minus one) oversubscribes
	// this machine and is slower than eight workers.
	experimental: {
		parallelPrerender: { workers: 8 },
	},
	// The Help build is fully static and adds no client-side routing.
	prefetch: false,
	// The dev toolbar runs its own audits that are irrelevant to this site.
	devToolbar: {
		enabled: false,
	},
	vite: {
		plugins: [tomlPlugin(), tailwindcss()],
		server: {
			watch: {
				// The dev server registers an fs watcher for every file under the
				// project root. Build outputs and Python virtualenvs hold more than
				// a hundred thousand files that never need live reload; watching
				// them blocks startup for over a minute on Windows and trips Vite's
				// 60-second module runner timeout.
				ignored: [
					// Help Markdown is read by `contentWatchIntegration`, which uses
					// recursive directory handles. Watching it here would register a
					// watcher per file for all 11,000+ pages.
					'**/src/content/help/**',
					'**/_build/**',
					'**/dist/**',
					'**/.venv/**',
					'**/venv/**',
					'**/__pycache__/**',
					'**/automation-test/**',
					'**/.wrangler/**',
					'**/*.log',
					'**/test-results/**',
					'**/playwright-report/**',
				],
			},
		},
	},
	// Help Markdown is rendered by `src/lib/markdown/render.ts` during route
	// generation, so no `markdown` processor is configured here.
	// `file` format writes `en.html` and `en/cmd.html`; the integration moves
	// those to the `index.html` paths the Help URLs use.
	integrations: [
		contentWatchIntegration(),
		outputShapeIntegration(),
		sitemapIntegration(),
		sidebarNavIntegration(),
		// The loader must exist before the minifier sees the page, and the
		// sidebar script must be written before the pages that reference it.
		deferredScriptsIntegration(),
		minifyHtmlIntegration(),
		// The hook order is the array order, so Pagefind must stay last: it
		// indexes the final page layout, not the pre-shape build output.
		pagefindIntegration(),
	],
});
