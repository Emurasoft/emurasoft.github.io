import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { buildContentIndex, type ContentIndexItem, type ContentIndexSource } from './content-index';
import type { Lang } from './langs';
import { buildNav, type Nav } from './nav';
import { parseToctrees, type ParsedToctrees } from './toctree';

export interface LanguageSite {
	lang: Lang;
	index: Map<string, ContentIndexItem>;
	pages: Map<string, ParsedToctrees>;
	nav: Nav;
}

const CONTENT_ROOT = 'src/content/help';

interface SiteCaches {
	sites: Map<Lang, LanguageSite>;
	docnames: Map<Lang, DocnameIndex>;
}

// The build reads every Markdown file once per language and shares the result
// across route modules. The loader reads the files directly instead of through
// `astro:content` so pages render their Markdown once, at route time. The caches
// live on `globalThis` because the dev integrations and page modules are
// separate module instances; the dev watcher clears them through this key.
const CACHE_KEY = Symbol.for('emeditor.help.siteCaches');

const caches = (): SiteCaches => {
	const store = globalThis as Record<symbol, SiteCaches | undefined>;
	const existing = store[CACHE_KEY];
	if (existing !== undefined) {
		return existing;
	}
	const created: SiteCaches = { sites: new Map(), docnames: new Map() };
	store[CACHE_KEY] = created;
	return created;
};

/** Drop every cached language. Used by the dev watcher after content changes. */
export const clearSiteCache = (): void => {
	const cache = caches();
	cache.sites.clear();
	cache.docnames.clear();
};

export const getSiteData = (lang: Lang): Promise<LanguageSite> => {
	return Promise.resolve(getSiteDataSync(lang));
};

/** Synchronous access for Markdown plugins, which cannot await site loading. */
export const getSiteDataSync = (lang: Lang): LanguageSite => {
	const cache = caches().sites;
	const cached = cache.get(lang);
	if (cached !== undefined) {
		return cached;
	}
	const site = loadLanguage(lang);
	cache.set(lang, site);
	return site;
};

export interface DocnameIndex {
	list: readonly string[];
	set: ReadonlySet<string>;
}

/**
 * Every docname a language contains, without reading the Markdown files. Route
 * enumeration and cross-language checks only need file names, so this avoids
 * loading the full content index for every language.
 */
export const getDocnames = (lang: Lang): DocnameIndex => {
	const cache = caches().docnames;
	const cached = cache.get(lang);
	if (cached !== undefined) {
		return cached;
	}
	const languageRoot = resolve(process.cwd(), CONTENT_ROOT, lang);
	const list = listMarkdownFiles(languageRoot).map((file) => toDocname(languageRoot, file));
	const index: DocnameIndex = { list, set: new Set(list) };
	cache.set(lang, index);
	return index;
};

export const hasDocname = (lang: Lang, docname: string): boolean => {
	return getDocnames(lang).set.has(docname);
};

const loadLanguage = (lang: Lang): LanguageSite => {
	const languageRoot = resolve(process.cwd(), CONTENT_ROOT, lang);
	const sources: ContentIndexSource[] = [];
	const pages = new Map<string, ParsedToctrees>();
	for (const file of listMarkdownFiles(languageRoot)) {
		const docname = toDocname(languageRoot, file);
		const markdown = readFileSync(file, 'utf8');
		sources.push({ id: `${lang}/${docname}`, markdown, orphan: hasOrphanFlag(markdown) });
		pages.set(docname, parseToctrees(markdown, `${lang}/${docname}.md`));
	}
	const index = buildContentIndex(lang, sources);
	if (!index.has('index')) {
		throw new Error(`Help language ${lang} has no home page`);
	}
	const nav = buildNav(lang, index, pages);
	return { lang, index, pages, nav };
};

/** Absolute path of a Help page's Markdown source. */
export const helpPageFilePath = (lang: Lang, docname: string): string => {
	return resolve(process.cwd(), CONTENT_ROOT, lang, `${docname}.md`);
};

/** Section docnames such as `cmd/index`, excluding the language home. */
export const listSectionDocnames = (lang: Lang): string[] => {
	return getDocnames(lang).list.filter((docname) => docname.endsWith('/index'));
};

const listMarkdownFiles = (directory: string): string[] => {
	const files: string[] = [];
	for (const item of readdirSync(directory, { withFileTypes: true })) {
		const path = join(directory, item.name);
		if (item.isDirectory()) {
			files.push(...listMarkdownFiles(path));
		} else if (item.name.endsWith('.md')) {
			files.push(path);
		}
	}
	return files.toSorted();
};

const toDocname = (languageRoot: string, file: string): string => {
	const relativePath = relative(languageRoot, file);
	return relativePath.split(sep).join('/').replace(/\.md$/, '');
};

const hasOrphanFlag = (markdown: string): boolean => {
	const block = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(markdown.replace(/^﻿/, ''));
	if (block === null) {
		return false;
	}
	return /^\s*orphan:\s*true\s*$/m.test(block[1]);
};
