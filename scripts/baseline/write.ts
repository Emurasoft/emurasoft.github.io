import { mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import type {
	FreezeFact,
	GeneratedFact,
	Lang,
	LocalizedFact,
	NavFact,
	PageFact,
	RedirectFact,
	RootFact,
	SitemapFact,
} from './types';
import { LANGS } from './types';

export interface FixtureData {
	freeze: FreezeFact;
	pages: Record<Lang, PageFact[]>;
	nav: Record<Lang, NavFact>;
	sitemaps: Record<Lang, SitemapFact>;
	generated: Record<Lang, GeneratedFact>;
	redirects: RedirectFact[];
	localized: Record<Lang, LocalizedFact>;
	root: RootFact;
}

export const json = (value: unknown): string => {
	return `${JSON.stringify(value, null, 2)}\n`;
};

export const writeFixture = async (directory: string, data: FixtureData): Promise<void> => {
	await rm(directory, { recursive: true, force: true });
	for (const sub of ['pages', 'nav', 'sitemaps', 'generated']) {
		await mkdir(`${directory}/${sub}`, { recursive: true });
	}

	await Bun.write(`${directory}/freeze.json`, json(data.freeze));
	await Bun.write(`${directory}/redirects.json`, json(data.redirects));
	await Bun.write(`${directory}/localized.json`, json(data.localized));
	await Bun.write(`${directory}/root.json`, json(data.root));
	await Bun.write(`${directory}/README.md`, buildReadme(data.freeze));

	for (const lang of LANGS) {
		const lines = data.pages[lang].map((page) => `${JSON.stringify(page)}\n`);
		await Bun.write(`${directory}/pages/${lang}.jsonl`, lines.join(''));
		await Bun.write(`${directory}/nav/${lang}.json`, json(data.nav[lang]));
		await Bun.write(`${directory}/sitemaps/${lang}.json`, json(data.sitemaps[lang]));
		await Bun.write(`${directory}/generated/${lang}.json`, json(data.generated[lang]));
	}
};

const listFiles = async (directory: string, prefix = ''): Promise<string[]> => {
	let entries;
	try {
		entries = await readdir(directory, { withFileTypes: true });
	} catch {
		return [];
	}
	const files: string[] = [];
	for (const entry of entries) {
		const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
		if (entry.isDirectory()) {
			files.push(...(await listFiles(`${directory}/${entry.name}`, relative)));
		} else {
			files.push(relative);
		}
	}
	return files.toSorted();
};

export const directoriesEqual = async (a: string, b: string): Promise<boolean> => {
	const aStat = await stat(a).catch(() => null);
	const bStat = await stat(b).catch(() => null);
	if (!aStat || !bStat) {
		return false;
	}
	const aFiles = await listFiles(a);
	const bFiles = await listFiles(b);
	if (aFiles.length !== bFiles.length) {
		return false;
	}
	for (let index = 0; index < aFiles.length; index += 1) {
		if (aFiles[index] !== bFiles[index]) {
			return false;
		}
		const left = Buffer.from(await Bun.file(`${a}/${aFiles[index]}`).arrayBuffer());
		const right = Buffer.from(await Bun.file(`${b}/${bFiles[index]}`).arrayBuffer());
		if (!left.equals(right)) {
			return false;
		}
	}
	return true;
};

export const replaceDirectory = async (temp: string, target: string): Promise<void> => {
	await rm(target, { recursive: true, force: true });
	await rename(temp, target);
};

export const buildReadme = (freeze: FreezeFact): string => {
	const pageRows = LANGS.map((lang) => `| ${lang} | ${freeze.expectedPages[lang].toLocaleString('en-US')} |`).join(
		'\n',
	);
	return `# Sphinx baseline fixture

This directory records what the Sphinx build produced immediately before the Astro migration. Steps 4–11 compare their output against these files. Treat them as read-only: regenerate them instead of editing them.

## Freeze point

- Release tag: \`${freeze.tag}\` (provenance only; both 26.4.1 and 26.4.2 point at \`${freeze.tagCommit}\`)
- Built commit: \`${freeze.commit}\` on \`main\`, ${freeze.commitDate}
- Version file during the build: \`${freeze.version}\`
- Platform: ${freeze.platform}, Python ${freeze.python}, Sphinx ${freeze.sphinx}, myst-parser ${freeze.mystParser}
- Builder: \`${freeze.builder}\`

The tag does not identify the freeze commit. The site behavior captured here is the deployed \`main\` build, which is ahead of the release tag.

## Regenerating and verifying

Prerequisites: Python with \`requirements.txt\` installed in \`.venv\`, Bun, and a clone with full history (the sitemap lastmod and footer dates come from Git).

\`\`\`
bun install
bun run baseline
bun run baseline:verify
\`\`\`

The capture writes \`tests/fixtures/baseline.tmp\`, verifies it, then either replaces this directory or reports \`baseline: unchanged\`. A failed run leaves this directory untouched. The raw Sphinx output stays in \`_build/baseline/<lang>\` and is not committed.

Build command (one per language):

\`\`\`
${freeze.buildCommand}
\`\`\`

Served-URL check (run against the raw build tree, before \`_add_to_build\` is overlaid):

\`\`\`
${freeze.checks.join('\n')}
\`\`\`

## Expected counts

| Language | Pages |
| --- | --- |
${pageRows}

- Content pages: ${Object.values(freeze.expectedPages)
		.reduce((a, b) => a + b, 0)
		.toLocaleString('en-US')}
- Orphan pages: ${freeze.expectedOrphans}
- Redirect stubs: ${Object.values(freeze.expectedRedirects)
		.reduce((a, b) => a + b, 0)
		.toLocaleString('en-US')}
- Sitemap URLs: ${LANGS.map((lang) => freeze.expectedSitemaps[lang].toLocaleString('en-US')).join(' / ')}

## Layout

- \`freeze.json\`: commit, tag, tool versions, build command, and expected counts.
- \`pages/<lang>.jsonl\`: one page per line, sorted by URL.
- \`nav/<lang>.json\`: the sidebar top level and one branch per section, extracted from the raw sidebar before post-build processing.
- \`sitemaps/<lang>.json\`: every URL with its lastmod and both alternate maps.
- \`generated/<lang>.json\`: facts for the search and genindex pages.
- \`redirects.json\`: every stub in \`_add_to_build\`.
- \`localized.json\`: title suffixes, footer text, and labels per language.
- \`root.json\`: verbatim root files plus the redirect and 404 facts.

## Fields

Each page record contains: \`docname\`, \`sourcePath\`, \`outputFile\`, \`url\`, \`title\`, \`h1\`, \`description\`, \`canonical\`, \`htmlLang\`, \`orphan\`, \`headings\`, \`pageToc\`, \`breadcrumbs\`, \`prevNext\`, \`images\`, \`visibleToctrees\`, \`sidebar\`, and \`footer\`. Headings carry the nearest enclosing section id. \`pageToc\` is \`null\` when the right sidebar is absent. \`breadcrumbs\` and \`prevNext\` are \`null\` when the theme emits no block. Image and link targets are absolute served URLs.

## Determinism

There is no capture timestamp. A second run at the same commit writes byte-identical files except for the copyright year in footer strings, which changes only when the capture crosses a calendar year.

## Deliberate differences

These are recorded as Sphinx produced them, but later steps intentionally change them, so parity checks exclude them:

- Search result content (the main plan's D7 replaces it).
- Root 404 \`noindex\` and the visible root fallback (the main plan's D8 adds both).
- The sitemaps omit the \`search\` and \`genindex\` pages, which Sphinx listed; the search page is \`noindex\` and the index page is an empty stub, so neither is submitted.
- The \`genindex\` page is \`noindex\`, while Sphinx left the empty index page indexable.
- The five hreflang alternates emitted for every URL even when a translation is missing; \`existingAlternates\` is the derived, existence-filtered view and is not Sphinx output.
- The redirect \`.html\` hop in \`targetRaw\` (the main plan's D8 normalizes it).
- Last-updated dates: Sphinx recorded the Git author date at the freeze commit, while the Astro build derives it from the build checkout. Parity masks the date in footer text and does not compare sitemap \`lastmod\` values; every other footer character and every remaining sitemap URL and alternate is still compared.
`;
};
