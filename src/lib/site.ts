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

// The build reads every Markdown file once per language and shares the result
// across route modules. The loader reads the files directly instead of through
// `astro:content` so pages render their Markdown once, at route time.
const cache = new Map<Lang, LanguageSite>();

export function getSiteData(lang: Lang): Promise<LanguageSite> {
	return Promise.resolve(getSiteDataSync(lang));
}

/** Synchronous access for Markdown plugins, which cannot await site loading. */
export function getSiteDataSync(lang: Lang): LanguageSite {
	const cached = cache.get(lang);
	if (cached !== undefined) {
		return cached;
	}
	const site = loadLanguage(lang);
	cache.set(lang, site);
	return site;
}

function loadLanguage(lang: Lang): LanguageSite {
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
}

/** Absolute path of a Help page's Markdown source. */
export function helpPageFilePath(lang: Lang, docname: string): string {
	return resolve(process.cwd(), CONTENT_ROOT, lang, `${docname}.md`);
}

/** Section docnames such as `cmd/index`, excluding the language home. */
export function listSectionDocnames(lang: Lang): string[] {
	const languageRoot = resolve(process.cwd(), CONTENT_ROOT, lang);
	const docnames: string[] = [];
	for (const file of listMarkdownFiles(languageRoot)) {
		const docname = toDocname(languageRoot, file);
		if (docname.endsWith('/index')) {
			docnames.push(docname);
		}
	}
	return docnames;
}

function listMarkdownFiles(directory: string): string[] {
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
}

function toDocname(languageRoot: string, file: string): string {
	const relativePath = relative(languageRoot, file);
	return relativePath.split(sep).join('/').replace(/\.md$/, '');
}

function hasOrphanFlag(markdown: string): boolean {
	const block = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(markdown.replace(/^﻿/, ''));
	if (block === null) {
		return false;
	}
	return /^\s*orphan:\s*true\s*$/m.test(block[1]);
}
