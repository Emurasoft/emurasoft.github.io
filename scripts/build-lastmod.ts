import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { canonicalUrl, HELP_ORIGIN, RESERVED_ROUTES } from '../src/lib/help-url';
import { LANGS, type Lang } from '../src/lib/langs';

interface PageRecord {
	docname: string;
	url: string;
	footer: string;
}

interface Sitemap {
	urls: { loc: string; lastmod?: string }[];
}

const ROOT = resolve(import.meta.dir, '..');
const OUTPUT_PATH = resolve(ROOT, 'src/data/lastmod.json');
const MONTHS: Record<string, string | undefined> = {
	Jan: '01',
	Feb: '02',
	Mar: '03',
	Apr: '04',
	May: '05',
	Jun: '06',
	Jul: '07',
	Aug: '08',
	Sep: '09',
	Oct: '10',
	Nov: '11',
	Dec: '12',
};

const readPages = (lang: Lang): PageRecord[] => {
	const path = resolve(ROOT, `tests/fixtures/baseline/pages/${lang}.jsonl`);
	return readFileSync(path, 'utf8')
		.split(/\r?\n/)
		.filter((line) => line.length > 0)
		.map((line) => JSON.parse(line) as PageRecord);
};

const readSitemap = (lang: Lang): Sitemap => {
	const path = resolve(ROOT, `tests/fixtures/baseline/sitemaps/${lang}.json`);
	return JSON.parse(readFileSync(path, 'utf8')) as Sitemap;
};

const isReserved = (lang: Lang, loc: string): boolean => {
	return RESERVED_ROUTES.some((route) => loc === canonicalUrl(lang, route));
};

const TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

/** Keep the baseline timestamp so the sitemap can reproduce it verbatim. */
const readTimestamp = (lastmod: string | undefined, loc: string): string => {
	if (lastmod === undefined || !TIMESTAMP.test(lastmod)) {
		throw new Error(`Invalid sitemap lastmod for ${loc}: ${String(lastmod)}`);
	}
	return lastmod;
};

const dateFromEnglishFooter = (footer: string): string => {
	const match = /Last updated on ([A-Z][a-z]{2}) (\d{1,2}), (\d{4})\./.exec(footer);
	if (match === null) {
		throw new Error(`Cannot read the 404 lastmod date from its footer: ${footer}`);
	}
	const month = MONTHS[match[1]];
	if (month === undefined) {
		throw new Error(`Unknown month in the 404 footer: ${footer}`);
	}
	return `${match[3]}-${month}-${match[2].padStart(2, '0')}`;
};

const buildLanguageDates = (lang: Lang): Record<string, string> => {
	const pages = readPages(lang);
	const urlToDocname = new Map<string, string>();
	for (const page of pages) {
		urlToDocname.set(HELP_ORIGIN + page.url, page.docname);
	}
	const dates: Record<string, string> = {};
	for (const url of readSitemap(lang).urls) {
		if (isReserved(lang, url.loc)) {
			continue;
		}
		const docname = urlToDocname.get(url.loc);
		if (docname === undefined) {
			throw new Error(`Unmatched sitemap URL: ${url.loc}`);
		}
		dates[docname] = readTimestamp(url.lastmod, url.loc);
	}
	for (const page of pages) {
		if (Object.hasOwn(dates, page.docname)) {
			continue;
		}
		if (lang === 'en' && page.docname === '404') {
			dates[page.docname] = dateFromEnglishFooter(page.footer);
			continue;
		}
		throw new Error(`Missing lastmod date for ${lang}/${page.docname}`);
	}
	return dates;
};

const sortKeys = (values: Record<string, string>): Record<string, string> => {
	const sorted: Record<string, string> = {};
	for (const key of Object.keys(values).toSorted()) {
		sorted[key] = values[key];
	}
	return sorted;
};

const lastmod = {} as Record<Lang, Record<string, string>>;
for (const lang of LANGS) {
	lastmod[lang] = sortKeys(buildLanguageDates(lang));
}

writeFileSync(OUTPUT_PATH, `${JSON.stringify(lastmod, null, '\t')}\n`);
console.log(`lastmod: ${LANGS.map((lang) => `${lang} ${Object.keys(lastmod[lang]).length}`).join(', ')}`);
