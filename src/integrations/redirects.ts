import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import legacyRedirectsData from '../data/legacy-redirects.json';
import { entryOutputFile } from '../lib/help-url';
import {
	findRedirectProblems,
	redirectOutputFile,
	renderRedirectPage,
	type LegacyRedirect,
} from '../lib/legacy-redirects';
import { BUILD_LANGS, LANGS, type Lang } from '../lib/langs';
import { getSiteDataSync } from '../lib/site';

const REDIRECTS = legacyRedirectsData as LegacyRedirect[];

/**
 * Write one meta-refresh page for every legacy flat Help URL. The manifest is
 * generated once from `_add_to_build`; this build only expands the committed
 * data, so the source tree is no longer part of the build input.
 */
export function redirectsIntegration(): AstroIntegration {
	return {
		name: 'help-redirects',
		hooks: {
			'astro:build:done': ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const problems = findRedirectProblems(REDIRECTS, collectRealOutputs());
				if (problems.length > 0) {
					throw new Error(`Legacy redirect build failed:\n${problems.join('\n')}`);
				}
				const counts = new Map<Lang, number>();
				for (const redirect of REDIRECTS) {
					const output = join(root, redirectOutputFile(redirect));
					if (existsSync(output)) {
						throw new Error(`Refusing to overwrite build output: ${output}`);
					}
					mkdirSync(dirname(output), { recursive: true });
					writeFileSync(output, renderRedirectPage(redirect));
					counts.set(redirect.lang, (counts.get(redirect.lang) ?? 0) + 1);
				}
				const summary = LANGS.map((lang) => `${lang} ${counts.get(lang) ?? 0}`).join(', ');
				logger.info(`Wrote ${REDIRECTS.length} legacy redirect pages (${summary}).`);
			},
		},
	};
}

function collectRealOutputs(): Set<string> {
	const outputs = new Set<string>(['index.html', '404.html']);
	for (const lang of BUILD_LANGS) {
		outputs.add(`${lang}/index.html`);
		outputs.add(`${lang}/search.html`);
		outputs.add(`${lang}/genindex.html`);
		for (const docname of getSiteDataSync(lang).index.keys()) {
			outputs.add(entryOutputFile(lang, docname));
		}
	}
	return outputs;
}
