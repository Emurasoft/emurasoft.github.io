import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { EXPECTED_REDIRECTS, type PageFact, type RedirectFact } from './baseline/types';
import { findRedirectProblems, toLegacyRedirect, type LegacyRedirect } from '../src/lib/legacy-redirects';
import { LANGS, type Lang } from '../src/lib/langs';

const ROOT = resolve(import.meta.dir, '..');
const SOURCE_ROOT = join(ROOT, '_add_to_build');
const MANIFEST_PATH = join(ROOT, 'src/data/legacy-redirects.json');
const BASELINE_PATH = join(ROOT, 'tests/fixtures/baseline/redirects.json');
const PAGES_ROOT = join(ROOT, 'tests/fixtures/baseline/pages');

const main = (): void => {
	const redirects = readRedirects();
	verifyAgainstBaseline(redirects);
	const problems = findRedirectProblems(redirects, readRealOutputs());
	if (problems.length > 0) {
		throw new Error(`Legacy redirect manifest problems:\n${problems.join('\n')}`);
	}
	writeFileSync(MANIFEST_PATH, `${JSON.stringify(redirects, null, '\t')}\n`);
	const counts = LANGS.map((lang) => `${lang} ${countByLang(redirects).get(lang) ?? 0}`).join(', ');
	console.log(`Wrote ${redirects.length} legacy redirects to src/data/legacy-redirects.json (${counts}).`);
};

const readRedirects = (): LegacyRedirect[] => {
	if (!existsSync(SOURCE_ROOT)) {
		throw new Error(
			'Missing legacy redirect source tree: _add_to_build. Step 9 generates the manifest once; the committed manifest is the build input.',
		);
	}
	const redirects: LegacyRedirect[] = [];
	for (const lang of LANGS) {
		const directory = join(SOURCE_ROOT, lang);
		const names = readdirSync(directory, { withFileTypes: true })
			.filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
			.map((entry) => entry.name)
			.toSorted();
		for (const name of names) {
			const sourceFile = `${lang}/${name}`;
			const html = readFileSync(join(directory, name), 'utf8');
			try {
				redirects.push(toLegacyRedirect(lang, sourceFile, html));
			} catch (error) {
				throw new Error(`${sourceFile}: ${errorMessage(error)}`, { cause: error });
			}
		}
	}
	return redirects;
};

const verifyAgainstBaseline = (redirects: readonly LegacyRedirect[]): void => {
	const baseline = JSON.parse(readFileSync(BASELINE_PATH, 'utf8')) as RedirectFact[];
	const expected = new Map(baseline.map((item) => [item.sourceUrlWithHtml, item]));
	if (expected.size !== redirects.length) {
		throw new Error(`Legacy redirect count ${redirects.length}, baseline ${expected.size}`);
	}
	const counts = countByLang(redirects);
	for (const lang of LANGS) {
		const actual = counts.get(lang) ?? 0;
		if (actual !== EXPECTED_REDIRECTS[lang]) {
			throw new Error(`Legacy redirects ${lang}: ${actual}, expected ${EXPECTED_REDIRECTS[lang]}`);
		}
	}
	for (const redirect of redirects) {
		const item = expected.get(redirect.source);
		if (item === undefined) {
			throw new Error(`Legacy redirect not in baseline: ${redirect.source}`);
		}
		if (item.target !== redirect.target || item.external !== redirect.external) {
			throw new Error(`Legacy redirect differs from baseline: ${redirect.source}`);
		}
		expected.delete(redirect.source);
	}
	if (expected.size > 0) {
		throw new Error(`Baseline redirect missing from manifest: ${[...expected.keys()][0]}`);
	}
};

const readRealOutputs = (): Set<string> => {
	const outputs = new Set<string>();
	for (const lang of LANGS) {
		const path = join(PAGES_ROOT, `${lang}.jsonl`);
		for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
			if (line.length === 0) {
				continue;
			}
			const page = JSON.parse(line) as PageFact;
			outputs.add(page.outputFile);
		}
	}
	return outputs;
};

const countByLang = (redirects: readonly LegacyRedirect[]): Map<Lang, number> => {
	const counts = new Map<Lang, number>();
	for (const redirect of redirects) {
		counts.set(redirect.lang, (counts.get(redirect.lang) ?? 0) + 1);
	}
	return counts;
};

const errorMessage = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	return String(error);
};

main();
