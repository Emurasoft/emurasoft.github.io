import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import * as pagefind from 'pagefind';
import { LANGS } from '../lib/langs';

/**
 * One fragment file per page would add every Help page to the build output a
 * second time, which exceeds the Worker's asset limit. A shared set of fifty
 * fragment files per language keeps the index small.
 */
const MAX_FRAGMENTS = 50;

/**
 * Index each language separately, so Pagefind keeps that language's stemming
 * and Chinese/Japanese segmentation, and write the bundle inside the language
 * folder. The hook runs last because it must see the final page layout.
 */
export const pagefindIntegration = (): AstroIntegration => {
	return {
		name: 'help-pagefind',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				try {
					for (const lang of LANGS) {
						const languageRoot = join(root, lang);
						const created = await pagefind.createIndex({ maxFragments: MAX_FRAGMENTS });
						const errors = [...created.errors];
						if (created.index === undefined) {
							throw new Error(`Pagefind could not create the ${lang} index:\n${errors.join('\n')}`);
						}
						const indexed = await created.index.addDirectory({ path: languageRoot, glob: '**/*.html' });
						errors.push(...indexed.errors);
						const written = await created.index.writeFiles({ outputPath: join(languageRoot, 'pagefind') });
						errors.push(...written.errors);
						await created.index.deleteIndex();
						if (errors.length > 0) {
							throw new Error(`Pagefind failed for ${lang}:\n${errors.join('\n')}`);
						}
						logger.info(`Indexed ${indexed.page_count} ${lang} pages with Pagefind.`);
					}
				} finally {
					await pagefind.close();
				}
			},
		},
	};
};
