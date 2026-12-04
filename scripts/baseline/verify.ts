import {
	ORIGIN,
	EXPECTED_ORPHANS,
	EXPECTED_PAGES,
	EXPECTED_REDIRECTS,
	EXPECTED_SITEMAPS,
	LANGS,
	type Lang,
	type PageFact,
} from './types';
import { servedPath } from './served-url';

const PAGE_KEYS = [
	'docname',
	'sourcePath',
	'outputFile',
	'url',
	'title',
	'h1',
	'description',
	'canonical',
	'htmlLang',
	'orphan',
	'headings',
	'pageToc',
	'breadcrumbs',
	'prevNext',
	'images',
	'visibleToctrees',
	'sidebar',
	'footer',
];

const GENERATED_KEYS = ['title', 'canonical', 'htmlLang', 'noindex'];
const LOCALIZED_KEYS = [
	'titleSuffix',
	'htmlLang',
	'homeFooterText',
	'previousTopicLabel',
	'nextTopicLabel',
	'searchTitle',
	'indexTitle',
	'searchPlaceholder',
];
const ROOT_FILES = ['index.html', '404.html', 'robots.txt', 'sitemap_index.xml', '_headers'];

// The fixture JSON is read field by field below. Typing the whole document is
// not worth it here; the per-field assertions are what validate the shape.
// oxlint-disable-next-line typescript/no-explicit-any
type JsonValue = any;

const readText = async (path: string): Promise<string> => {
	const file = Bun.file(path);
	if (!(await file.exists())) {
		throw new Error(`missing file: ${path}`);
	}
	return file.text();
};

const readJson = async <T>(path: string): Promise<T> => {
	const text = await readText(path);
	try {
		return JSON.parse(text) as T;
	} catch (error) {
		throw new Error(`${path}: invalid JSON: ${(error as Error).message}`, { cause: error });
	}
};

const assert: (condition: unknown, message: string) => asserts condition = (
	condition: unknown,
	message: string,
): asserts condition => {
	if (!condition) {
		throw new Error(message);
	}
};

const assertKeys = (record: Record<string, unknown>, keys: string[], where: string): void => {
	const actual = Object.keys(record).toSorted();
	const expected = keys.toSorted();
	assert(
		JSON.stringify(actual) === JSON.stringify(expected),
		`${where}: expected keys ${expected.join(', ')}, found ${actual.join(', ')}`,
	);
};

const docnameFromLoc = (loc: string, lang: Lang): string | null => {
	const prefix = `${ORIGIN}/${lang}/`;
	if (!loc.startsWith(prefix)) {
		return null;
	}
	let rest = loc.slice(prefix.length);
	if (rest === '' || rest.endsWith('/')) {
		rest += 'index';
	}
	return rest;
};

export const verifyFixture = async (root: string): Promise<void> => {
	const freeze = await readJson<JsonValue>(`${root}/freeze.json`);
	verifyFreeze(freeze);

	const { pages, docnames, totalPages, totalOrphans } = await readPages(root);
	const expectedTotalPages = LANGS.reduce((sum, lang) => sum + EXPECTED_PAGES[lang], 0);
	assert(totalPages === expectedTotalPages, `pages: found ${totalPages}, expected ${expectedTotalPages}`);
	assert(totalOrphans === EXPECTED_ORPHANS, `orphans: found ${totalOrphans}, expected ${EXPECTED_ORPHANS}`);

	for (const lang of LANGS) {
		await verifyNav(root, lang, pages);
		await verifySitemap(root, lang, pages, docnames);
		await verifyGenerated(root, lang);
		await verifyLocalized(root, lang);
	}

	await verifyRedirects(root);
	await verifyRoot(root);
};

const verifyFreeze = (freeze: JsonValue): void => {
	assert(
		typeof freeze.commit === 'string' && /^[0-9a-f]{40}$/.test(freeze.commit),
		'freeze.json: commit is not a full commit hash',
	);
	assert(typeof freeze.tag === 'string' && freeze.tag.length > 0, 'freeze.json: no tag');
	for (const lang of LANGS) {
		assert(
			freeze.expectedPages?.[lang] === EXPECTED_PAGES[lang],
			`freeze.json: expectedPages.${lang} is not ${EXPECTED_PAGES[lang]}`,
		);
		assert(
			freeze.expectedRedirects?.[lang] === EXPECTED_REDIRECTS[lang],
			`freeze.json: expectedRedirects.${lang} is not ${EXPECTED_REDIRECTS[lang]}`,
		);
		assert(
			freeze.expectedSitemaps?.[lang] === EXPECTED_SITEMAPS[lang],
			`freeze.json: expectedSitemaps.${lang} is not ${EXPECTED_SITEMAPS[lang]}`,
		);
	}
	assert(freeze.expectedOrphans === EXPECTED_ORPHANS, `freeze.json: expectedOrphans is not ${EXPECTED_ORPHANS}`);
};

const readPages = async (
	root: string,
): Promise<{
	pages: Record<Lang, PageFact[]>;
	docnames: Record<Lang, Set<string>>;
	totalPages: number;
	totalOrphans: number;
}> => {
	let totalPages = 0;
	let totalOrphans = 0;
	const pages: Record<Lang, PageFact[]> = {} as Record<Lang, PageFact[]>;
	const docnames: Record<Lang, Set<string>> = {} as Record<Lang, Set<string>>;

	for (const lang of LANGS) {
		const text = await readText(`${root}/pages/${lang}.jsonl`);
		const lines = text.split('\n').filter((line) => line.length > 0);
		const records: PageFact[] = [];
		const urls = new Set<string>();
		const names = new Set<string>();
		for (const line of lines) {
			let page: PageFact;
			try {
				page = JSON.parse(line) as PageFact;
			} catch (error) {
				throw new Error(`pages/${lang}.jsonl: invalid JSON: ${(error as Error).message}`, { cause: error });
			}
			assertKeys(page as unknown as Record<string, unknown>, PAGE_KEYS, `${lang}/${page.docname}`);
			assert(page.title.length > 0, `${lang}/${page.docname}: empty title`);
			assert(page.h1.length > 0, `${lang}/${page.docname}: empty H1`);
			assert(page.canonical.length > 0, `${lang}/${page.docname}: empty canonical`);
			assert(page.htmlLang.length > 0, `${lang}/${page.docname}: empty htmlLang`);
			assert(page.footer.length > 0, `${lang}/${page.docname}: empty footer`);
			const expectedUrl = `/${lang}/${servedPath(page.docname)}`;
			assert(page.url === expectedUrl, `${lang}/${page.docname}: url is ${page.url}, expected ${expectedUrl}`);
			assert(!urls.has(page.url), `${lang}: duplicate url ${page.url}`);
			urls.add(page.url);
			names.add(page.docname);
			records.push(page);
		}
		assert(
			records.length === EXPECTED_PAGES[lang],
			`${lang}: found ${records.length} pages, expected ${EXPECTED_PAGES[lang]}`,
		);
		totalPages += records.length;
		totalOrphans += records.filter((page) => page.orphan).length;
		pages[lang] = records;
		docnames[lang] = names;
	}
	return { pages, docnames, totalPages, totalOrphans };
};

const verifyNav = async (root: string, lang: Lang, pages: Record<Lang, PageFact[]>): Promise<void> => {
	const nav = await readJson<JsonValue>(`${root}/nav/${lang}.json`);
	assert(Array.isArray(nav.topLevel) && nav.topLevel.length > 0, `${lang}: empty nav top level`);
	assert(nav.sections && typeof nav.sections === 'object', `${lang}: nav has no sections`);
	const sectionKeys = new Set(Object.keys(nav.sections));
	for (const page of pages[lang]) {
		if (page.sidebar.section === null) {
			continue;
		}
		assert(
			sectionKeys.has(page.sidebar.section),
			`${lang}/${page.docname}: sidebar section ${page.sidebar.section} is not in nav sections`,
		);
	}
};

const verifySitemap = async (
	root: string,
	lang: Lang,
	pages: Record<Lang, PageFact[]>,
	docnames: Record<Lang, Set<string>>,
): Promise<void> => {
	const sitemap = await readJson<JsonValue>(`${root}/sitemaps/${lang}.json`);
	assert(Array.isArray(sitemap.urls), `${lang}: sitemap urls is not an array`);
	assert(
		sitemap.urls.length === EXPECTED_SITEMAPS[lang],
		`sitemap ${lang}: ${sitemap.urls.length} URLs, expected ${EXPECTED_SITEMAPS[lang]}`,
	);
	const lastmodByLoc = new Map<string, string | null>();
	for (const entry of sitemap.urls) {
		assert(
			typeof entry.loc === 'string' && entry.loc.startsWith(`${ORIGIN}/${lang}/`),
			`sitemap ${lang}: bad loc ${entry.loc}`,
		);
		const docname = docnameFromLoc(entry.loc, lang);
		assert(docname !== null, `sitemap ${lang}: cannot map ${entry.loc}`);
		const generated = docname === 'search' || docname === 'genindex';
		const contentPage = docnames[lang].has(docname) && docname !== '404';
		assert(generated || contentPage, `sitemap ${lang}: ${entry.loc} does not match a page`);
		assert(
			entry.alternates && Object.keys(entry.alternates).length === 5,
			`sitemap ${lang}: ${entry.loc} has ${Object.keys(entry.alternates ?? {}).length} alternates, expected 5`,
		);
		for (const [hreflang, href] of Object.entries(entry.alternates)) {
			assert(
				(entry.existingAlternates ?? {})[hreflang] === undefined || entry.existingAlternates[hreflang] === href,
				`sitemap ${lang}: ${entry.loc} existingAlternates.${hreflang} is not a subset entry`,
			);
		}
		lastmodByLoc.set(entry.loc, entry.lastmod ?? null);
	}
	for (const page of pages[lang]) {
		if (page.docname === '404') {
			continue;
		}
		const loc = `${ORIGIN}${page.url}`;
		assert(lastmodByLoc.has(loc), `sitemap ${lang}: no entry for ${loc}`);
		assert(lastmodByLoc.get(loc) !== null, `sitemap ${lang}: no lastmod for ${loc}`);
	}
};

const verifyGenerated = async (root: string, lang: Lang): Promise<void> => {
	const generated = await readJson<JsonValue>(`${root}/generated/${lang}.json`);
	for (const name of ['search', 'genindex']) {
		assert(generated[name], `generated ${lang}: missing ${name}`);
		assertKeys(generated[name], GENERATED_KEYS, `generated ${lang}/${name}`);
	}
};

const verifyLocalized = async (root: string, lang: Lang): Promise<void> => {
	const localized = await readJson<JsonValue>(`${root}/localized.json`);
	assertKeys(localized[lang], LOCALIZED_KEYS, `localized/${lang}`);
	assert(localized[lang].titleSuffix.length > 0, `localized/${lang}: empty titleSuffix`);
	assert(localized[lang].homeFooterText.length > 0, `localized/${lang}: empty homeFooterText`);
};

const verifyRedirects = async (root: string): Promise<void> => {
	const redirects = await readJson<JsonValue[]>(`${root}/redirects.json`);
	assert(Array.isArray(redirects), 'redirects.json is not an array');
	const redirectCounts = new Map<string, number>();
	const sourceUrls = new Set<string>();
	let external = 0;
	for (const redirect of redirects) {
		assertKeys(
			redirect,
			['lang', 'sourceFile', 'sourceUrl', 'sourceUrlWithHtml', 'targetRaw', 'target', 'external', 'targetExists'],
			`redirect ${redirect.sourceFile}`,
		);
		redirectCounts.set(redirect.lang, (redirectCounts.get(redirect.lang) ?? 0) + 1);
		assert(!sourceUrls.has(redirect.sourceUrl), `redirects: duplicate sourceUrl ${redirect.sourceUrl}`);
		sourceUrls.add(redirect.sourceUrl);
		if (redirect.external) {
			external += 1;
		} else {
			assert(
				!redirect.target.endsWith('.html'),
				`redirects: normalized target still ends in .html: ${redirect.target}`,
			);
		}
	}
	for (const lang of LANGS) {
		const found = redirectCounts.get(lang) ?? 0;
		assert(found === EXPECTED_REDIRECTS[lang], `redirects ${lang}: ${found}, expected ${EXPECTED_REDIRECTS[lang]}`);
	}
	assert(external === 5, `redirects: ${external} external targets, expected 5`);
};

const verifyRoot = async (root: string): Promise<void> => {
	const rootFact = await readJson<JsonValue>(`${root}/root.json`);
	assert(rootFact.files && typeof rootFact.files === 'object', 'root.json: no files');
	assertKeys(rootFact.files, ROOT_FILES, 'root.json files');
	for (const name of ROOT_FILES) {
		assert(typeof rootFact.files[name].content === 'string', `root.json: ${name} has no content`);
		assert(/^[0-9a-f]{64}$/.test(rootFact.files[name].sha256), `root.json: ${name} has no sha256`);
	}
	const map = rootFact.rootRedirect?.languageMap;
	assert(map && typeof map === 'object', 'root.json: no language map');
	for (const key of ['ja', 'ja-JP', 'ko', 'zh', 'zh-cn', 'zh-hans', 'zh-tw', 'zh-hant']) {
		assert(map[key], `root.json: language map is missing ${key}`);
	}
	assert(rootFact.rootRedirect.defaultLanguage === 'en', 'root.json: default language is not en');
	assert(
		typeof rootFact.rootRedirect.hasVisibleFallback === 'boolean',
		'root.json: hasVisibleFallback is not a boolean',
	);
	assert(
		typeof rootFact.rootRedirect.noscriptRefresh === 'string' && rootFact.rootRedirect.noscriptRefresh.length > 0,
		'root.json: no noscript refresh',
	);
	assertKeys(rootFact.root404, ['title', 'canonical', 'htmlLang', 'noindex'], 'root.json root404');
};
