import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { outputShapeIntegration } from './src/integrations/output-shape';
import { redirectsIntegration } from './src/integrations/redirects';
import { sitemapIntegration } from './src/integrations/sitemap';
import { HELP_MARKDOWN_FEATURES, helpHastPlugins, helpMdastPlugins } from './src/lib/markdown/plugins';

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
	markdown: {
		// The current Help pages render plain `<pre><code>` blocks and do not
		// apply smart quotes to prose.
		syntaxHighlight: false,
		processor: satteri({
			mdastPlugins: helpMdastPlugins,
			hastPlugins: helpHastPlugins,
			features: HELP_MARKDOWN_FEATURES,
		}),
	},
	// `file` format writes `en.html` and `en/cmd.html`; the integration moves
	// those to the `index.html` paths the Help URLs use.
	integrations: [outputShapeIntegration(), sitemapIntegration(), redirectsIntegration()],
});
