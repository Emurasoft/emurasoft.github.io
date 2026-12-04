import type {
	GeneratedFact,
	Lang,
	LocalizedFact,
	NavFact,
	PageFact,
	RedirectFact,
	RootFact,
	SitemapFact,
} from '../baseline/types';
import { LANGS } from '../baseline/types';

export interface BaselineData {
	pages: Record<Lang, PageFact[]>;
	nav: Record<Lang, NavFact>;
	sitemaps: Record<Lang, SitemapFact>;
	generated: Record<Lang, GeneratedFact>;
	redirects: RedirectFact[];
	localized: Record<Lang, LocalizedFact>;
	root: RootFact;
}

const readText = async (path: string): Promise<string> => {
	const file = Bun.file(path);
	if (!(await file.exists())) {
		throw new Error(`missing baseline file: ${path}`);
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

const readPages = async (lang: Lang, path: string): Promise<PageFact[]> => {
	const text = await readText(path);
	const pages: PageFact[] = [];
	for (const line of text.split(/\r?\n/)) {
		if (line.length === 0) {
			continue;
		}
		pages.push(JSON.parse(line) as PageFact);
	}
	return pages;
};

/** Load every file in the baseline fixture. */
export const loadBaseline = async (directory: string): Promise<BaselineData> => {
	const pages = {} as Record<Lang, PageFact[]>;
	const nav = {} as Record<Lang, NavFact>;
	const sitemaps = {} as Record<Lang, SitemapFact>;
	const generated = {} as Record<Lang, GeneratedFact>;
	const localized = await readJson<Record<Lang, LocalizedFact>>(`${directory}/localized.json`);
	for (const lang of LANGS) {
		pages[lang] = await readPages(lang, `${directory}/pages/${lang}.jsonl`);
		nav[lang] = await readJson<NavFact>(`${directory}/nav/${lang}.json`);
		sitemaps[lang] = await readJson<SitemapFact>(`${directory}/sitemaps/${lang}.json`);
		generated[lang] = await readJson<GeneratedFact>(`${directory}/generated/${lang}.json`);
	}
	return {
		pages,
		nav,
		sitemaps,
		generated,
		redirects: await readJson<RedirectFact[]>(`${directory}/redirects.json`),
		localized,
		root: await readJson<RootFact>(`${directory}/root.json`),
	};
};
