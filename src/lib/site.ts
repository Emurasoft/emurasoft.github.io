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
// across route modules. Step 5 reads the files directly instead of through
// `astro:content`: the collection's deferred-render entries import their local
// images, and the Markdown pipeline rewrites those paths in step 6.
const cache = new Map<Lang, Promise<LanguageSite>>();

export function getSiteData(lang: Lang): Promise<LanguageSite> {
	const cached = cache.get(lang);
	if (cached !== undefined) {
		return cached;
	}
	const loading = Promise.resolve(loadLanguage(lang));
	cache.set(lang, loading);
	return loading;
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
