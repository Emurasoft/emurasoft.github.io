import { Glob } from 'bun';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { entryOutputFile } from '../src/lib/help-url';
import { BUILD_LANGS, LANGS } from '../src/lib/langs';

const ROOT = resolve(import.meta.dir, '..');
const OUT_DIR = 'dist/web';
const LANG = BUILD_LANGS[0];
const CONTENT_ROOT = `src/content/help/${LANG}`;
const SAMPLE_FILES = ['en/index.html', 'en/404.html', 'en/cmd/index.html', 'en/cmd/csv/align_center.html'];
const GENERATED_FILES = ['en/search.html', 'en/genindex.html'];
const ROOT_FILES = ['index.html', '404.html', 'robots.txt', 'sitemap_index.xml', '_headers'];
const SITEMAP_FILES = LANGS.map((lang) => `${lang}/sitemap.xml`);
const OTHER_LANG_DIRS = ['ja', 'ko', 'zh-cn', 'zh-tw'];

function normalize(path: string): string {
	return path.split('\\').join('/');
}

async function listExpectedOutputs(): Promise<Set<string>> {
	const expected = new Set<string>();
	const glob = new Glob('**/*.md');
	for await (const relative of glob.scan({ cwd: join(ROOT, CONTENT_ROOT) })) {
		const docname = normalize(relative).slice(0, -'.md'.length);
		expected.add(entryOutputFile(LANG, docname));
	}
	for (const file of GENERATED_FILES) {
		expected.add(file);
	}
	return expected;
}

async function listActualOutputs(): Promise<Set<string>> {
	const actual = new Set<string>();
	const glob = new Glob('**/*.html');
	for await (const relative of glob.scan({ cwd: join(ROOT, OUT_DIR, LANG) })) {
		actual.add(`${LANG}/${normalize(relative)}`);
	}
	return actual;
}

function checkFiles(files: string[], problems: string[]): void {
	for (const file of files) {
		if (!existsSync(join(ROOT, OUT_DIR, file))) {
			problems.push(`missing output: ${file}`);
		}
	}
}

async function checkOtherLanguages(problems: string[]): Promise<void> {
	for (const lang of OTHER_LANG_DIRS) {
		const directory = join(ROOT, OUT_DIR, lang);
		if (!existsSync(directory)) {
			continue;
		}
		for await (const relative of new Glob('**/*.html').scan({ cwd: directory })) {
			problems.push(`unexpected language output: ${lang}/${normalize(relative)}`);
		}
	}
}

async function main(): Promise<void> {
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
	await checkOtherLanguages(problems);
	for (const problem of problems) {
		console.error(`check-output: ${problem}`);
	}
	if (problems.length > 0) {
		process.exitCode = 1;
		return;
	}
	console.log(
		`Checked ${expected.size} English pages, ${ROOT_FILES.length} root files, and ${SITEMAP_FILES.length} sitemaps.`,
	);
}

void main();
