import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import minifyHtml from '@minify-html/node';
import type { AstroIntegration } from 'astro';
import { mapConcurrent } from '../lib/concurrency';

const { minify } = minifyHtml;

const CONCURRENCY = 8;

/**
 * Shrink the generated pages after Astro writes them. Optional attribute quotes
 * and whitespace between tags take a noticeable share of 11,000 pages, but the
 * minifier leaves `<pre>` content, inline JavaScript, and inline CSS alone so
 * the page still renders and behaves the same.
 */
export const minifyHtmlIntegration = (): AstroIntegration => {
	return {
		name: 'help-minify-html',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				const root = fileURLToPath(dir);
				const files = readdirSync(root, { recursive: true, encoding: 'utf8' })
					.map((entry) => join(root, entry))
					.filter((path) => path.endsWith('.html'));
				let before = 0;
				let after = 0;
				let written = 0;
				await mapConcurrent(files, CONCURRENCY, (path) => {
					const source = readFileSync(path);
					const output = minify(source, {
						keep_closing_tags: true,
						keep_html_and_head_opening_tags: true,
						minify_css: false,
						minify_js: false,
					});
					before += source.length;
					after += output.length;
					if (output.length < source.length) {
						writeFileSync(path, output);
						written += 1;
					}
					return Promise.resolve();
				});
				logger.info(`Minified ${written} of ${files.length} HTML files: ${before} -> ${after} bytes`);
			},
		},
	};
};
