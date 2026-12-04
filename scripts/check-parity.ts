import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse } from 'node-html-parser';
import { removeEmptyTocEntries } from '../src/lib/page-toc';
import { parseSidebarNavSource, type SidebarNode } from '../src/lib/sidebar-nav';
import { extractGenerated, extractLocalized, extractSitemap } from './baseline/extract';
import { readSidebar } from './baseline/nav';
import { LANGS, type Lang, type NavEntry, type PageFact } from './baseline/types';
import { extractAstroPage, extractAstroRoot } from './parity/astro-extract';
import { loadBaseline, type BaselineData } from './parity/baseline';
import {
	compareField,
	formatProblem,
	isExcluded,
	normalizeFooterText,
	normalizeImageSrc,
	normalizeTitleSeparator,
	resolveHeadingIds,
	type ParityProblem,
} from './parity/compare';

const DEFAULT_ROOT = 'dist/web';
const FIXTURE = resolve(import.meta.dir, '../tests/fixtures/baseline');
const MAX_REPORTED = 25;
const ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const RESERVED_DOCNAMES = ['search', 'genindex'];

const PAGE_FIELDS = [
	'docname',
	'outputFile',
	'url',
	'title',
	'h1',
	'description',
	'canonical',
	'htmlLang',
	'headings',
	'pageToc',
	'breadcrumbs',
	'prevNext',
	'images',
	'visibleToctrees',
	'sidebar',
] as const;

const GENERATED_FIELDS = ['title', 'canonical', 'htmlLang', 'noindex'] as const;
const LOCALIZED_FIELDS = [
	'titleSuffix',
	'htmlLang',
	'homeFooterText',
	'previousTopicLabel',
	'nextTopicLabel',
	'searchTitle',
	'indexTitle',
	'searchPlaceholder',
] as const;

const readOutput = async (rootDir: string, file: string): Promise<string | null> => {
	if (!existsSync(join(rootDir, file))) {
		return null;
	}
	return Bun.file(join(rootDir, file)).text();
};

const missingOutput = (problems: ParityProblem[], file: string): void => {
	problems.push({ where: file, field: 'outputFile', expected: 'a built HTML file', actual: null });
};

const extractionProblem = (problems: ParityProblem[], file: string, error: unknown): void => {
	const message = error instanceof Error ? error.message : String(error);
	problems.push({ where: file, field: 'extract', expected: 'a parsable page', actual: message });
};

/**
 * The Sphinx capture gave the homepage logo, which had no alt text, its file
 * path as the alt. The content now describes the image, so parity compares
 * that one image by source and still compares every other alt text.
 */
const PLACEHOLDER_ALT_SOURCE = /\/_static\/logo-minified-margins\.svg$/;

const normalizeImages = (images: PageFact['images']): PageFact['images'] => {
	return images.map((image) => {
		const src = normalizeImageSrc(image.src);
		if (PLACEHOLDER_ALT_SOURCE.test(src)) {
			return { src, alt: '' };
		}
		return { src, alt: image.alt };
	});
};

const checkPages = async (rootDir: string, lang: Lang, pages: readonly PageFact[]): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	for (const expected of pages) {
		const html = await readOutput(rootDir, expected.outputFile);
		if (html === null) {
			missingOutput(problems, expected.outputFile);
			continue;
		}
		try {
			const actual = extractAstroPage(lang, expected.outputFile, html, expected.orphan);
			for (const field of PAGE_FIELDS) {
				if (field === 'headings') {
					// Sphinx rendered a heading for a `##` line with no text; the
					// pipeline drops it, so the expected list is filtered first and
					// the arrays stay aligned position by position.
					const expectedHeadings = expected.headings.filter((heading) => heading.text !== '');
					compareField(
						problems,
						expected.outputFile,
						field,
						resolveHeadingIds(expectedHeadings, actual.headings, expected.pageToc),
						actual.headings,
					);
					continue;
				}
				if (field === 'pageToc') {
					let expectedToc = expected.pageToc;
					if (expectedToc !== null) {
						expectedToc = removeEmptyTocEntries(expectedToc);
					}
					compareField(problems, expected.outputFile, field, expectedToc, actual.pageToc);
					continue;
				}
				if (field === 'images') {
					compareField(
						problems,
						expected.outputFile,
						field,
						normalizeImages(expected.images),
						normalizeImages(actual.images),
					);
					continue;
				}
				if (field === 'title' || field === 'description') {
					compareField(
						problems,
						expected.outputFile,
						field,
						normalizeTitleSeparator(expected[field]),
						normalizeTitleSeparator(actual[field]),
					);
					continue;
				}
				compareField(problems, expected.outputFile, field, expected[field], actual[field]);
			}
			compareField(
				problems,
				expected.outputFile,
				'footer',
				normalizeFooterText(expected.footer),
				normalizeFooterText(actual.footer),
			);
		} catch (error) {
			extractionProblem(problems, expected.outputFile, error);
		}
	}
	return problems;
};

const toNavEntries = (nodes: readonly SidebarNode[]): NavEntry[] => {
	return nodes.map((node) => {
		const entry: NavEntry = { text: node[0], href: node[1], external: node.length === 3, children: [] };
		return entry;
	});
};

interface NavSectionsFact {
	file: string;
	sections: Record<string, NavEntry[]>;
}

/** Read the shared nav payload the home page links. */
const readNavAsset = async (
	rootDir: string,
	homeFile: string,
	homeHtml: string,
	problems: ParityProblem[],
): Promise<NavSectionsFact | null> => {
	const tag = /<script[^>]+src="([^"]*sidebar-nav-[^"]+\.js)"/.exec(homeHtml);
	if (tag === null) {
		problems.push({ where: homeFile, field: 'nav.asset', expected: 'a shared sidebar nav script', actual: null });
		return null;
	}
	const file = tag[1].startsWith('/') ? tag[1].slice(1) : tag[1];
	const source = await readOutput(rootDir, file);
	if (source === null) {
		missingOutput(problems, file);
		return null;
	}
	try {
		const sections: Record<string, NavEntry[]> = {};
		for (const [key, nodes] of Object.entries(parseSidebarNavSource(source))) {
			sections[key] = toNavEntries(nodes);
		}
		return { file, sections };
	} catch (error) {
		extractionProblem(problems, file, error);
		return null;
	}
};

const sidebarAttribute = (html: string, name: string): string | null => {
	const sidebar = parse(html, { comment: false }).querySelector('#sidebar');
	if (sidebar === null) {
		return null;
	}
	return (sidebar.getAttribute(name) ?? '').trim();
};

const checkNav = async (rootDir: string, lang: Lang, data: BaselineData): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	const homeFile = `${lang}/index.html`;
	const homeHtml = await readOutput(rootDir, homeFile);
	if (homeHtml === null) {
		missingOutput(problems, homeFile);
	} else {
		try {
			const sample = readSidebar(parse(homeHtml, { comment: false }), homeFile, `/${lang}/`);
			compareField(problems, homeFile, 'nav.topLevel', data.nav[lang].topLevel, sample.topLevel);
		} catch (error) {
			extractionProblem(problems, homeFile, error);
		}
	}

	const expectedSections = data.nav[lang].sections;
	const asset = homeHtml === null ? null : await readNavAsset(rootDir, homeFile, homeHtml, problems);
	if (asset !== null) {
		for (const [sectionKey, branch] of Object.entries(asset.sections)) {
			const expected = expectedSections[sectionKey] ?? null;
			compareField(problems, asset.file, `nav.sections[${sectionKey}]`, expected, branch);
		}
		for (const [sectionKey, branch] of Object.entries(expectedSections)) {
			// Branches without children are left out of the payload on purpose.
			if (branch.length === 0 || Object.hasOwn(asset.sections, sectionKey)) {
				continue;
			}
			problems.push({ where: asset.file, field: `nav.sections[${sectionKey}]`, expected: branch, actual: null });
		}
	}

	const pageByUrl = new Map(data.pages[lang].map((page) => [page.url, page]));
	for (const sectionKey of Object.keys(expectedSections)) {
		const page = pageByUrl.get(sectionKey);
		if (page === undefined) {
			problems.push({ where: sectionKey, field: 'nav.sections', expected: 'a section page', actual: null });
			continue;
		}
		const html = await readOutput(rootDir, page.outputFile);
		if (html === null) {
			missingOutput(problems, page.outputFile);
			continue;
		}
		try {
			compareField(
				problems,
				page.outputFile,
				'data-nav-section',
				sectionKey,
				sidebarAttribute(html, 'data-nav-section'),
			);
			compareField(problems, page.outputFile, 'data-nav-current', '', sidebarAttribute(html, 'data-nav-current'));
		} catch (error) {
			extractionProblem(problems, page.outputFile, error);
		}
	}
	return problems;
};

const docnameSets = (data: BaselineData): Record<Lang, Set<string>> => {
	const sets = {} as Record<Lang, Set<string>>;
	for (const lang of LANGS) {
		sets[lang] = new Set(data.pages[lang].map((page) => page.docname));
	}
	return sets;
};

const checkSitemap = async (rootDir: string, lang: Lang, data: BaselineData): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	const file = `${lang}/sitemap.xml`;
	const xml = await readOutput(rootDir, file);
	if (xml === null) {
		missingOutput(problems, file);
		return problems;
	}
	const expectedUrls = data.sitemaps[lang].urls.filter((entry) => !isReservedLoc(entry.loc));
	const actual = extractSitemap(xml, docnameSets(data), new Set(RESERVED_DOCNAMES));
	compareField(problems, file, 'urls.length', expectedUrls.length, actual.urls.length);
	const actualByLoc = new Map(actual.urls.map((entry) => [entry.loc, entry]));
	for (const entry of expectedUrls) {
		const found = actualByLoc.get(entry.loc);
		if (found === undefined) {
			problems.push({ where: file, field: `urls[${entry.loc}]`, expected: entry.loc, actual: null });
			continue;
		}
		compareField(
			problems,
			file,
			`urls[${entry.loc}].existingAlternates`,
			entry.existingAlternates,
			found.existingAlternates,
		);
	}
	for (const entry of actual.urls) {
		const field = `urls[${entry.loc}].lastmod`;
		if (isReservedLoc(entry.loc)) {
			problems.push({ where: file, field: `urls[${entry.loc}]`, expected: 'a content page', actual: entry.loc });
			continue;
		}
		if (entry.lastmod === null || !ISO_TIMESTAMP.test(entry.lastmod)) {
			problems.push({ where: file, field, expected: 'an ISO timestamp', actual: entry.lastmod });
		}
	}
	return problems;
};

const isReservedLoc = (loc: string): boolean => {
	return RESERVED_DOCNAMES.some((docname) => loc.endsWith(`/${docname}`));
};

const checkGenerated = async (rootDir: string, lang: Lang, data: BaselineData): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	const search = await readOutput(rootDir, `${lang}/search.html`);
	const genindex = await readOutput(rootDir, `${lang}/genindex.html`);
	if (search === null || genindex === null) {
		missingOutput(problems, search === null ? `${lang}/search.html` : `${lang}/genindex.html`);
		return problems;
	}
	const actual = extractGenerated(search, genindex);
	for (const name of ['search', 'genindex'] as const) {
		for (const field of GENERATED_FIELDS) {
			if (isExcluded(`${name} page`, field)) {
				continue;
			}
			if (field === 'title') {
				compareField(
					problems,
					`${lang}/${name}.html`,
					field,
					normalizeTitleSeparator(data.generated[lang][name][field]),
					normalizeTitleSeparator(actual[name][field]),
				);
				continue;
			}
			compareField(problems, `${lang}/${name}.html`, field, data.generated[lang][name][field], actual[name][field]);
		}
	}
	return problems;
};

const findTutorial = (pages: readonly PageFact[]): PageFact | null => {
	return pages.find((page) => page.docname.startsWith('macro/tutorial/') && page.prevNext !== null) ?? null;
};

const checkLocalized = async (rootDir: string, lang: Lang, data: BaselineData): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	const home = await readOutput(rootDir, `${lang}/index.html`);
	const search = await readOutput(rootDir, `${lang}/search.html`);
	const genindex = await readOutput(rootDir, `${lang}/genindex.html`);
	const tutorial = findTutorial(data.pages[lang]);
	if (home === null || search === null || genindex === null) {
		missingOutput(problems, `${lang}/index.html`);
		return problems;
	}
	if (tutorial === null) {
		problems.push({
			where: lang,
			field: 'localized',
			expected: 'a tutorial page with previous/next links',
			actual: null,
		});
		return problems;
	}
	const tutorialHtml = await readOutput(rootDir, tutorial.outputFile);
	if (tutorialHtml === null) {
		missingOutput(problems, tutorial.outputFile);
		return problems;
	}
	try {
		const actual = extractLocalized(home, tutorialHtml, search, genindex);
		for (const field of LOCALIZED_FIELDS) {
			if (field === 'homeFooterText') {
				compareField(
					problems,
					`${lang}/index.html`,
					field,
					normalizeFooterText(data.localized[lang][field]),
					normalizeFooterText(actual[field]),
				);
			} else if (field === 'searchTitle' || field === 'indexTitle') {
				compareField(
					problems,
					`${lang}/index.html`,
					field,
					normalizeTitleSeparator(data.localized[lang][field]),
					normalizeTitleSeparator(actual[field]),
				);
			} else {
				compareField(problems, `${lang}/index.html`, field, data.localized[lang][field], actual[field]);
			}
		}
	} catch (error) {
		extractionProblem(problems, `${lang}/index.html`, error);
	}
	return problems;
};

const toPath = (value: string): string => {
	return new URL(value, 'https://help.emeditor.com').pathname;
};

const linesOf = (text: string): string[] => {
	return text.replaceAll('\r\n', '\n').split('\n');
};

const checkRoot = async (rootDir: string, data: BaselineData): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	const indexHtml = await readOutput(rootDir, 'index.html');
	const notFoundHtml = await readOutput(rootDir, '404.html');
	const robots = await readOutput(rootDir, 'robots.txt');
	const sitemapIndex = await readOutput(rootDir, 'sitemap_index.xml');
	if (indexHtml === null || notFoundHtml === null || robots === null || sitemapIndex === null) {
		missingOutput(problems, 'root files');
		return problems;
	}
	try {
		const actual = extractAstroRoot(indexHtml, notFoundHtml);
		const expectedMap: Record<string, string> = {};
		for (const [key, value] of Object.entries(data.root.rootRedirect.languageMap)) {
			expectedMap[key] = toPath(value);
		}
		compareField(problems, 'index.html', 'rootRedirect.languageMap', expectedMap, actual.languageMap);
		compareField(
			problems,
			'index.html',
			'rootRedirect.noscriptRefresh',
			toPath(data.root.rootRedirect.noscriptRefresh),
			actual.noscriptRefresh,
		);
		compareField(
			problems,
			'index.html',
			'rootRedirect.defaultLanguage',
			data.root.rootRedirect.defaultLanguage,
			actual.defaultLanguage,
		);
		compareField(
			problems,
			'404.html',
			'title',
			normalizeTitleSeparator(data.root.root404.title),
			normalizeTitleSeparator(actual.root404.title),
		);
		compareField(problems, '404.html', 'canonical', data.root.root404.canonical, actual.root404.canonical);
		compareField(problems, '404.html', 'htmlLang', data.root.root404.htmlLang, actual.root404.htmlLang);
	} catch (error) {
		extractionProblem(problems, 'index.html', error);
	}
	compareField(problems, 'robots.txt', 'lines', linesOf(data.root.files['robots.txt'].content), linesOf(robots));
	compareField(
		problems,
		'sitemap_index.xml',
		'lines',
		linesOf(data.root.files['sitemap_index.xml'].content),
		linesOf(sitemapIndex),
	);
	return problems;
};

const checkLanguage = async (rootDir: string, lang: Lang, data: BaselineData): Promise<ParityProblem[]> => {
	const problems: ParityProblem[] = [];
	problems.push(...(await checkPages(rootDir, lang, data.pages[lang])));
	problems.push(...(await checkNav(rootDir, lang, data)));
	problems.push(...(await checkSitemap(rootDir, lang, data)));
	problems.push(...(await checkGenerated(rootDir, lang, data)));
	problems.push(...(await checkLocalized(rootDir, lang, data)));
	return problems;
};

const parseArgs = (argv: string[]): { rootDir: string; lang: Lang | null } | null => {
	let rootArg = DEFAULT_ROOT;
	let lang: Lang | null = null;
	for (let index = 0; index < argv.length; index++) {
		const arg = argv[index];
		if (arg === '--lang') {
			const value = argv[index + 1];
			const found = LANGS.find((candidate) => candidate === value);
			if (found === undefined) {
				console.error(`check-parity: unknown language: ${value}`);
				return null;
			}
			lang = found;
			index++;
			continue;
		}
		rootArg = arg;
	}
	return { rootDir: resolve(process.cwd(), rootArg), lang };
};

const main = async (): Promise<void> => {
	const args = parseArgs(process.argv.slice(2));
	if (args === null) {
		process.exitCode = 2;
		return;
	}
	if (!existsSync(args.rootDir)) {
		console.error(`check-parity: ${args.rootDir} does not exist`);
		process.exitCode = 1;
		return;
	}
	const data = await loadBaseline(FIXTURE);
	const langs = args.lang === null ? LANGS : [args.lang];
	let total = 0;
	for (const lang of langs) {
		const problems = await checkLanguage(args.rootDir, lang, data);
		for (const problem of problems.slice(0, MAX_REPORTED)) {
			console.error(formatProblem(problem));
		}
		if (problems.length > MAX_REPORTED) {
			console.error(`check-parity: ${lang}: ... ${problems.length - MAX_REPORTED} more mismatches`);
		}
		total += problems.length;
	}
	const rootProblems = await checkRoot(args.rootDir, data);
	for (const problem of rootProblems.slice(0, MAX_REPORTED)) {
		console.error(formatProblem(problem));
	}
	if (rootProblems.length > MAX_REPORTED) {
		console.error(`check-parity: root: ... ${rootProblems.length - MAX_REPORTED} more mismatches`);
	}
	total += rootProblems.length;
	if (total > 0) {
		console.error(`check-parity: ${total} mismatches against the baseline`);
		process.exitCode = 1;
		return;
	}
	console.log(`check-parity: ${langs.join(', ')} match the baseline.`);
};

void main();
