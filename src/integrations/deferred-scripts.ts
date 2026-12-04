import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { mapConcurrent } from '../lib/concurrency';
import { deferLayoutScripts } from '../lib/deferred-scripts';

const CONCURRENCY = 8;

/**
 * Move the layout scripts behind the loader in `deferredScripts` after Astro
 * writes the pages. This runs after `output-shape` has placed the files at
 * their final paths and before the minifier, which sees the whole page either
 * way. A page missing one of the two scripts means the layout changed in a way
 * this step no longer understands, so the build fails instead of shipping a
 * page whose controls never initialize.
 */
export const deferredScriptsIntegration = (): AstroIntegration => {
	return {
		name: 'help-deferred-scripts',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const files = readdirSync(root, { recursive: true, encoding: 'utf8' })
					.map((entry) => join(root, entry))
					.filter((path) => path.endsWith('.html'));
				let applied = 0;
				await mapConcurrent(files, CONCURRENCY, (path) => {
					const source = readFileSync(path, 'utf8');
					let result;
					try {
						result = deferLayoutScripts(source);
					} catch (error) {
						const message = error instanceof Error ? error.message : String(error);
						throw new Error(`${path}: ${message}`, { cause: error });
					}
					if (result.applied) {
						writeFileSync(path, result.html);
						applied += 1;
					}
					return Promise.resolve();
				});
				logger.info(`Deferred layout scripts on ${applied} of ${files.length} HTML files`);
			},
		},
	};
};
