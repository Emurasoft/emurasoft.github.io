import { Glob } from 'bun';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import legacyRedirectsData from '../src/data/legacy-redirects.json';
import { entryOutputFile } from '../src/lib/help-url';
import { redirectOutputFile, type LegacyRedirect } from '../src/lib/legacy-redirects';
import { LANGS } from '../src/lib/langs';

const ROOT = resolve(import.meta.dir, '..');
const OUT_DIR = 'dist/web';
const SAMPLE_FILES = [
	'en/index.html',
	'en/404.html',
	'en/cmd/index.html',
	'en/cmd/csv/align_center.html',
	...LANGS.map((lang) => `${lang}/index.html`),
];
const ROOT_FILES = ['index.html', '404.html', 'robots.txt', 'sitemap_index.xml', '_headers'];
const SITEMAP_FILES = LANGS.map((lang) => `${lang}/sitemap.xml`);
const REDIRECTS = legacyRedirectsData as LegacyRedirect[];

const normalize = (path: string): string => {
	return path.split('\\').join('/');
};

const listExpectedOutputs = async (): Promise<Set<string>> => {
	const expected = new Set<string>();
	for (const lang of LANGS) {
		const contentRoot = `src/content/help/${lang}`;
		for await (const relative of new Glob('**/*.md').scan({ cwd: join(ROOT, contentRoot) })) {
			const docname = normalize(relative).slice(0, -'.md'.length);
			expected.add(entryOutputFile(lang, docname));
		}
		expected.add(`${lang}/search.html`);
		expected.add(`${lang}/genindex.html`);
	}
	for (const redirect of REDIRECTS) {
		expected.add(redirectOutputFile(redirect));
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
		for await (const relative of new Glob('**/*.html').scan({ cwd: directory })) {
			actual.add(`${lang}/${normalize(relative)}`);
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
	const expected = await listExpectedOutputs();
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
	const pageCount = expected.size - REDIRECTS.length;
	console.log(
		`Checked ${pageCount} content pages, ${REDIRECTS.length} redirect pages, ${ROOT_FILES.length} root files, and ${SITEMAP_FILES.length} sitemaps.`,
	);
};

void main();
