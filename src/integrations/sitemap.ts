import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { LANGS } from '../lib/langs';
import { renderSitemap, sitemapUrls } from '../lib/sitemap';

/**
 * Write one sitemap per language. This runs for every language in LANGS, not
 * only the languages whose pages render in this build, because the cutover
 * ships the complete sitemap surface.
 */
export const sitemapIntegration = (): AstroIntegration => {
	return {
		name: 'help-sitemap',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				for (const lang of LANGS) {
					const languageDir = join(root, lang);
					mkdirSync(languageDir, { recursive: true });
					const urls = await sitemapUrls(lang);
					writeFileSync(join(languageDir, 'sitemap.xml'), renderSitemap(urls));
					logger.info(`Wrote ${lang}/sitemap.xml with ${urls.length} URLs.`);
				}
			},
		},
	};
};
