import { existsSync, mkdirSync, renameSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { routeParam } from '../lib/help-url';
import { LANGS } from '../lib/langs';
import { listSectionDocnames } from '../lib/site';

/**
 * Astro's `file` build format writes `en.html` for the language home and
 * `en/cmd.html` for a section page, but the Help site serves those URLs from
 * `en/index.html` and `en/cmd/index.html`. Move the files into place after the
 * build so the output shape matches the Worker's URL handling.
 */
export const outputShapeIntegration = (): AstroIntegration => {
	return {
		name: 'help-output-shape',
		hooks: {
			'astro:build:done': ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				let moved = 0;
				for (const lang of LANGS) {
					moveOutput(join(root, `${lang}.html`), join(root, lang, 'index.html'));
					for (const docname of listSectionDocnames(lang)) {
						const section = routeParam(docname);
						moveOutput(join(root, lang, `${section}.html`), join(root, lang, section, 'index.html'));
						moved++;
					}
					moved++;
				}
				logger.info(`Moved ${moved} language and section pages into index.html files.`);
			},
		},
	};
};

const moveOutput = (from: string, to: string): void => {
	if (!existsSync(from)) {
		throw new Error(`Expected build output is missing: ${from}`);
	}
	if (existsSync(to)) {
		throw new Error(`Refusing to overwrite build output: ${to}`);
	}
	mkdirSync(dirname(to), { recursive: true });
	renameSync(from, to);
};
