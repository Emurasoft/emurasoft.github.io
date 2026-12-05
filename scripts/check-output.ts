import { Glob } from 'bun';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { entryOutputFile, markdownAssetPath } from '../src/lib/help-url';
import { LANGS } from '../src/lib/langs';
import { getDocnames } from '../src/lib/site';
import { toPosixPath } from './lib/paths';

const ROOT = resolve(import.meta.dir, '..');
const OUT_DIR = 'dist/web';
const SAMPLE_FILES = [
	'en/index.html',
	'en/cmd/index.html',
	'en/cmd/csv/align_center.html',
	...LANGS.map((lang) => `${lang}/index.html`),
];
const ROOT_FILES = ['index.html', '404.html', 'robots.txt', 'sitemap_index.xml', '_headers'];
const SITEMAP_FILES = LANGS.map((lang) => `${lang}/sitemap.xml`);

const listExpectedOutputs = (): Set<string> => {
	const expected = new Set<string>();
	for (const lang of LANGS) {
		for (const docname of getDocnames(lang).list) {
			expected.add(entryOutputFile(lang, docname));
			// Every page also has a sibling Markdown copy. The leading slash of
			// the served path is not part of a build-output path.
			expected.add(markdownAssetPath(lang, docname).slice(1));
		}
		expected.add(`${lang}/search.html`);
		expected.add(`${lang}/genindex.html`);
	}
	return expected;
};

const listActualOutputs = async (): Promise<Set<string>> => {
	const actual = new Set<string>();
	for (const lang of LANGS) {
		const directory = join(ROOT, OUT_DIR, lang);
		if (!existsSync(directory)) {
			continue;
		}
		for (const pattern of ['**/*.html', '**/*.md']) {
			for await (const relative of new Glob(pattern).scan({ cwd: directory })) {
				actual.add(`${lang}/${toPosixPath(relative)}`);
			}
		}
	}
	return actual;
};

const checkFiles = (files: string[], problems: string[]): void => {
	for (const file of files) {
		if (!existsSync(join(ROOT, OUT_DIR, file))) {
			problems.push(`missing output: ${file}`);
		}
	}
};

const main = async (): Promise<void> => {
	const problems: string[] = [];
	const expected = listExpectedOutputs();
	const actual = await listActualOutputs();
	for (const file of expected) {
		if (!actual.has(file)) {
			problems.push(`missing output: ${file}`);
		}
	}
	for (const file of actual) {
		if (!expected.has(file)) {
			problems.push(`unexpected output: ${file}`);
		}
	}
	checkFiles(ROOT_FILES, problems);
	checkFiles(SITEMAP_FILES, problems);
	checkFiles(SAMPLE_FILES, problems);
	for (const problem of problems) {
		console.error(`check-output: ${problem}`);
	}
	if (problems.length > 0) {
		process.exitCode = 1;
		return;
	}
	console.log(
		`Checked ${expected.size} content outputs, ${ROOT_FILES.length} root files, and ${SITEMAP_FILES.length} sitemaps.`,
	);
};

void main();
