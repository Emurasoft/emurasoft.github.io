import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { LANGS } from '../lib/langs';
import { parseSidebarNavSource, sidebarNavSource, sidebarNavSrc } from '../lib/sidebar-nav';

/**
 * Write one shared sidebar script per language. Every page links the hashed
 * file, so the branch data is downloaded once and cached instead of repeated in
 * 11,000 pages. The file name depends only on its content, so the parallel
 * prerender workers and later rebuilds agree on it.
 */
export const sidebarNavIntegration = (): AstroIntegration => {
	return {
		name: 'help-sidebar-nav',
		hooks: {
			'astro:build:done': ({ dir, logger }) => {
				const assetsDir = join(fileURLToPath(dir), '_astro');
				mkdirSync(assetsDir, { recursive: true });
				const written: string[] = [];
				for (const lang of LANGS) {
					const source = sidebarNavSource(lang);
					if (Object.keys(parseSidebarNavSource(source)).length === 0) {
						throw new Error(`help-sidebar-nav: ${lang} has no sidebar sections`);
					}
					const name = basename(sidebarNavSrc(lang));
					writeFileSync(join(assetsDir, name), source, 'utf8');
					written.push(name);
				}
				logger.info(`Wrote shared sidebar scripts: ${written.join(', ')}`);
			},
		},
	};
};
