import { existsSync, mkdirSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import legacyRedirectsData from '../data/legacy-redirects.json';
import { mapConcurrent } from '../lib/concurrency';
import { entryOutputFile } from '../lib/help-url';
import {
	findRedirectProblems,
	redirectOutputFile,
	renderRedirectPage,
	type LegacyRedirect,
} from '../lib/legacy-redirects';
import { LANGS, type Lang } from '../lib/langs';
import { getDocnames } from '../lib/site';

const REDIRECTS = legacyRedirectsData as LegacyRedirect[];
const WRITE_LIMIT = 32;

/**
 * Write one meta-refresh page for every legacy flat Help URL. The manifest is
 * generated once from `_add_to_build`; this build only expands the committed
 * data, so the source tree is no longer part of the build input.
 */
export const redirectsIntegration = (): AstroIntegration => {
	return {
		name: 'help-redirects',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const problems = findRedirectProblems(REDIRECTS, collectRealOutputs());
				if (problems.length > 0) {
					throw new Error(`Legacy redirect build failed:\n${problems.join('\n')}`);
				}
				const jobs = REDIRECTS.map((redirect) => ({
					redirect,
					output: join(root, redirectOutputFile(redirect)),
				}));
				for (const directory of new Set(jobs.map(({ output }) => dirname(output)))) {
					mkdirSync(directory, { recursive: true });
				}
				const counts = new Map<Lang, number>();
				await mapConcurrent(jobs, WRITE_LIMIT, async ({ redirect, output }) => {
					if (existsSync(output)) {
						throw new Error(`Refusing to overwrite build output: ${output}`);
					}
					await writeFile(output, renderRedirectPage(redirect));
					counts.set(redirect.lang, (counts.get(redirect.lang) ?? 0) + 1);
				});
				const summary = LANGS.map((lang) => `${lang} ${counts.get(lang) ?? 0}`).join(', ');
				logger.info(`Wrote ${REDIRECTS.length} legacy redirect pages (${summary}).`);
			},
		},
	};
};

const collectRealOutputs = (): Set<string> => {
	const outputs = new Set<string>(['index.html', '404.html']);
	for (const lang of LANGS) {
		outputs.add(`${lang}/index.html`);
		outputs.add(`${lang}/search.html`);
		outputs.add(`${lang}/genindex.html`);
		for (const docname of getDocnames(lang).list) {
			outputs.add(entryOutputFile(lang, docname));
		}
	}
	return outputs;
};
