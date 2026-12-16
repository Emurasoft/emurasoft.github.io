import { copyFileSync, existsSync, mkdirSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { parse } from 'node-html-parser';
import { readVersion } from '../../src/i18n/substitutions';
import { CONTENTS_LABEL, HTML_LANG, TITLE_SUFFIX } from '../../src/i18n/ui';
import type { ContentIndexItem } from '../../src/lib/content-index';
import { describeError } from '../../src/lib/errors';
import { HELP_ORIGIN, servedHref } from '../../src/lib/help-url';
import type { Lang } from '../../src/lib/langs';
import { escapeHtml } from '../../src/lib/markdown/hast';
import { renderHelpPageFile } from '../../src/lib/markdown/render';
import { buildChildren } from '../../src/lib/nav';
import { getSiteDataSync, helpPageFilePath, type LanguageSite } from '../../src/lib/site';
import { resolveToctreeTarget, type ToctreeEntry } from '../../src/lib/toctree';

interface PdfBookOptions {
	lang: Lang;
	limit: number | null;
}

interface PdfBookPage {
	docname: string;
	title: string;
	depth: number;
	chapter: boolean;
	anchor: string;
}

interface BookStructure {
	lang: Lang;
	pages: PdfBookPage[];
	chapters: PdfBookPage[];
}

/** Pages that never belong in the printed book. */
const EXCLUDED_DOCNAMES = new Set(['index', 'about/thirdPartyLicenses']);

/** Paths in `book.html` for the copied assets. */
const IMAGE_PREFIX = 'images/';
const STATIC_PREFIX = '_static/';

/** The section id for a 1-based position in the book. */
const pageAnchor = (position: number): string => {
	return `page-${String(position).padStart(4, '0')}`;
};

/**
 * A top-level sidebar entry is a chapter unless another top-level page reaches
 * it through a regular (non-leading) toctree. Leading-block entries are hoisted
 * by `buildNav` and do not appear in `buildChildren`, so they stay chapters.
 */
export const deriveChapterDocnames = (
	topLevel: readonly (string | null)[],
	childrenOf: (docname: string) => readonly (string | null)[],
): string[] => {
	const regular = new Set<string>();
	for (const docname of topLevel) {
		if (docname === null) {
			continue;
		}
		const stack: string[] = [];
		for (const child of childrenOf(docname)) {
			if (child !== null) {
				stack.push(child);
			}
		}
		while (stack.length > 0) {
			const child = stack.pop() as string;
			if (regular.has(child)) {
				continue;
			}
			regular.add(child);
			for (const grandchild of childrenOf(child)) {
				if (grandchild !== null && !regular.has(grandchild)) {
					stack.push(grandchild);
				}
			}
		}
	}
	const chapters: string[] = [];
	for (const docname of topLevel) {
		if (docname !== null && !regular.has(docname)) {
			chapters.push(docname);
		}
	}
	return chapters;
};

/** The heading level of a page: 1 for a chapter, otherwise its toctree nesting. */
export const pageDepth = (parents: ReadonlyMap<string, string | null>, docname: string, chapter: boolean): number => {
	if (chapter) {
		return 1;
	}
	let depth = 1;
	let current = parents.get(docname) ?? null;
	while (current !== null && current !== 'index') {
		depth++;
		current = parents.get(current) ?? null;
	}
	if (depth > 4) {
		throw new Error(`Help page ${docname} is ${depth} levels deep; the PDF layout supports 1 to 4`);
	}
	return depth;
};

/**
 * The page order used for the PDF: toctree order, except that a toctree before
 * the page's first heading is inlined before that page. The sidebar hoists
 * such entries too, so the chapter order in the TOC matches the page order
 * and the printed chapter numbers.
 */
const buildBookOrder = (site: LanguageSite): string[] => {
	const order: string[] = [];
	const visited = new Set<string>();

	const visitEntries = (fromDocname: string, entries: readonly ToctreeEntry[]): void => {
		for (const entry of entries) {
			if (!entry.external) {
				visitPage(resolveToctreeTarget(fromDocname, entry.target));
			}
		}
	};

	const visitPage = (docname: string): void => {
		if (visited.has(docname)) {
			return;
		}
		visited.add(docname);
		const page = site.pages.get(docname);
		if (page !== undefined) {
			for (const block of page.blocks) {
				if (block.beforeFirstHeading) {
					visitEntries(docname, block.entries);
				}
			}
		}
		order.push(docname);
		if (page !== undefined) {
			for (const block of page.blocks) {
				if (!block.beforeFirstHeading) {
					visitEntries(docname, block.entries);
				}
			}
		}
	};

	visitPage('index');
	return order;
};

/** Select the book's pages in toctree order, with chapters and depth. */
export const buildBookStructure = (options: PdfBookOptions): BookStructure => {
	const site = getSiteDataSync(options.lang);
	const { index, nav, pages } = site;
	const chapterDocnames = new Set(
		deriveChapterDocnames(
			nav.topLevel.map((node) => node.docname),
			(docname) => buildChildren(options.lang, index, pages, docname).map((node) => node.docname),
		),
	);
	const ordered = buildBookOrder(site).filter((docname) => !EXCLUDED_DOCNAMES.has(docname));
	let selected = ordered;
	if (options.limit !== null) {
		selected = ordered.slice(0, options.limit);
	}
	const bookPages = selected.map((docname, position) => {
		const chapter = chapterDocnames.has(docname);
		return {
			docname,
			title: pageTitle(index, docname),
			depth: pageDepth(nav.parents, docname, chapter),
			chapter,
			anchor: pageAnchor(position + 1),
		};
	});
	const chapterPages: PdfBookPage[] = [];
	for (const node of nav.topLevel) {
		if (node.docname === null || !chapterDocnames.has(node.docname)) {
			continue;
		}
		const page = bookPages.find((candidate) => candidate.docname === node.docname);
		if (page !== undefined) {
			chapterPages.push(page);
		}
	}
	return { lang: options.lang, pages: bookPages, chapters: chapterPages };
};

const pageTitle = (index: ReadonlyMap<string, ContentIndexItem>, docname: string): string => {
	const item = index.get(docname);
	if (item === undefined) {
		throw new Error(`Help page ${docname} is missing from the content index`);
	}
	return item.title;
};

export interface PageTarget {
	anchor: string;
	ids: ReadonlySet<string>;
}

interface RewrittenPage {
	html: string;
	ids: Set<string>;
	images: string[];
	staticFiles: string[];
}

/**
 * Make a rendered page safe to concatenate with every other page: prefix its
 * ids, point in-page fragments at the prefixed ids, and make asset URLs
 * relative to the book.
 */
export const rewritePageHtml = (html: string, page: PdfBookPage, lang: Lang): RewrittenPage => {
	const root = parse(html);
	const prefix = `${page.anchor}-`;
	const ids = new Set<string>();
	for (const element of root.querySelectorAll('[id], a[name]')) {
		const id = element.getAttribute('id');
		if (id !== undefined && id !== '') {
			element.setAttribute('id', `${prefix}${id}`);
			ids.add(id);
		}
		if (element.tagName === 'A') {
			const name = element.getAttribute('name');
			if (name !== undefined && name !== '') {
				element.removeAttribute('name');
				if (element.getAttribute('id') === undefined) {
					element.setAttribute('id', `${prefix}${name}`);
					ids.add(name);
				}
			}
		}
	}
	const images = new Set<string>();
	const staticFiles = new Set<string>();
	for (const element of root.querySelectorAll('a[href], img[src]')) {
		if (element.tagName === 'A') {
			const href = element.getAttribute('href');
			if (href !== undefined) {
				const next = rewriteFragment(href, page.anchor, ids) ?? rewriteAssetUrl(href, lang, staticFiles);
				if (next !== null) {
					element.setAttribute('href', next);
				}
			}
		}
		if (element.tagName === 'IMG') {
			const src = element.getAttribute('src');
			if (src !== undefined) {
				const next = rewriteAssetUrl(src, lang, staticFiles);
				if (next !== null) {
					element.setAttribute('src', next);
					if (next.startsWith(IMAGE_PREFIX)) {
						images.add(next.slice(IMAGE_PREFIX.length));
					}
				}
			}
		}
	}
	return { html: root.innerHTML, ids, images: [...images], staticFiles: [...staticFiles] };
};

const rewriteFragment = (href: string, anchor: string, ids: ReadonlySet<string>): string | null => {
	if (!href.startsWith('#') || href.length === 1) {
		return null;
	}
	const fragment = decodeFragment(href.slice(1));
	if (ids.has(fragment)) {
		return `#${anchor}-${fragment}`;
	}
	return `#${anchor}`;
};

/**
 * Whether an asset path is relative and stays inside its asset directory:
 * no empty, `.`, or `..` segments, separators, drive/stream colons, or NULs,
 * including percent-encoded forms.
 */
export const isSafeAssetPath = (path: string): boolean => {
	if (path === '') {
		return false;
	}
	for (const segment of path.split('/')) {
		if (segment === '' || hasUnsafeSegment(segment)) {
			return false;
		}
		let decoded: string;
		try {
			decoded = decodeURIComponent(segment);
		} catch {
			return false;
		}
		if (hasUnsafeSegment(decoded)) {
			return false;
		}
	}
	return true;
};

const hasUnsafeSegment = (segment: string): boolean => {
	if (segment === '.' || segment === '..') {
		return true;
	}
	return segment.includes('/') || segment.includes('\\') || segment.includes(':') || segment.includes('\0');
};

/** Rewrite a served `_images` or `_static` URL to the book's local copy. */
const rewriteAssetUrl = (value: string, lang: Lang, staticFiles: Set<string>): string | null => {
	const imagesPrefix = `/${lang}/_images/`;
	const staticPrefix = `/${lang}/_static/`;
	if (value.startsWith(imagesPrefix)) {
		const file = value.slice(imagesPrefix.length);
		if (!isSafeAssetPath(file)) {
			return null;
		}
		return `${IMAGE_PREFIX}${file}`;
	}
	if (value.startsWith(staticPrefix)) {
		const file = value.slice(staticPrefix.length);
		if (!isSafeAssetPath(file)) {
			return null;
		}
		staticFiles.add(file);
		return `${STATIC_PREFIX}${file}`;
	}
	if (value.startsWith(STATIC_PREFIX)) {
		const file = value.slice(STATIC_PREFIX.length);
		if (!isSafeAssetPath(file)) {
			return null;
		}
		staticFiles.add(file);
		return value;
	}
	return null;
};

/**
 * Point root-absolute Help links at the book's page anchors. Links to pages
 * outside the book (dropped by `--limit` or not in the book at all) become
 * absolute site URLs so they still work.
 */
export const rewriteCrossPageLinks = (html: string, targets: ReadonlyMap<string, PageTarget>, lang: Lang): string => {
	const root = parse(html);
	for (const element of root.querySelectorAll('a')) {
		const href = element.getAttribute('href');
		if (href === undefined) {
			continue;
		}
		const next = resolveBookLink(href, targets, lang);
		if (next !== null) {
			element.setAttribute('href', next);
		}
	}
	return root.innerHTML;
};

const resolveBookLink = (href: string, targets: ReadonlyMap<string, PageTarget>, lang: Lang): string | null => {
	const home = `/${lang}/`;
	if (!href.startsWith(home)) {
		return null;
	}
	const hash = href.indexOf('#');
	let fragment: string | null = null;
	let withoutHash = href;
	if (hash >= 0) {
		fragment = href.slice(hash + 1);
		withoutHash = href.slice(0, hash);
	}
	const query = withoutHash.indexOf('?');
	let path = withoutHash;
	if (query >= 0) {
		path = withoutHash.slice(0, query);
	}
	if (path === home) {
		return '#toc';
	}
	if (path === `${home}search` || path === `${home}genindex`) {
		return `${HELP_ORIGIN}${href}`;
	}
	const target = targets.get(path);
	if (target === undefined) {
		return `${HELP_ORIGIN}${href}`;
	}
	if (fragment === null || fragment === '') {
		return `#${target.anchor}`;
	}
	const decoded = decodeFragment(fragment);
	if (target.ids.has(decoded)) {
		return `#${target.anchor}-${decoded}`;
	}
	return `#${target.anchor}`;
};

const decodeFragment = (value: string): string => {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
};

interface RenderedBook {
	html: string;
	images: string[];
	staticFiles: string[];
}

/** Render every page, rewrite its links, and assemble the print document. */
const renderBookHtml = (structure: BookStructure): RenderedBook => {
	const pages = structure.pages.map((page) => ({
		page,
		rewritten: rewritePageHtml(renderPageBody(page, structure.lang), page, structure.lang),
	}));
	const targets = new Map<string, PageTarget>();
	for (const item of pages) {
		targets.set(servedHref(structure.lang, item.page.docname), {
			anchor: item.page.anchor,
			ids: item.rewritten.ids,
		});
	}
	const images = new Set<string>();
	const staticFiles = new Set<string>();
	const sections: string[] = [];
	for (const item of pages) {
		for (const image of item.rewritten.images) {
			images.add(image);
		}
		for (const file of item.rewritten.staticFiles) {
			staticFiles.add(file);
		}
		const body = rewriteCrossPageLinks(item.rewritten.html, targets, structure.lang);
		sections.push(
			`<section class="page level-${item.page.depth}" id="${item.page.anchor}" data-docname="${escapeHtml(item.page.docname)}">\n${body}</section>`,
		);
	}
	const version = readVersion();
	const lang = structure.lang;
	const cover = [
		'<section class="cover">',
		'<p class="cover-title">EmEditor</p>',
		'<p class="cover-publisher">Emurasoft</p>',
		`<p class="cover-date">${formatCoverDate(new Date(), lang)}</p>`,
		'</section>',
	].join('\n');
	const toc = [
		'<section class="toc" id="toc">',
		`<h1 class="toc-title">${CONTENTS_LABEL[lang]}</h1>`,
		'<ol class="toc-list">',
		...structure.chapters.map(
			(chapter, index) =>
				`<li><span class="toc-ordinal">${index + 1}.</span> <a href="#${chapter.anchor}">${escapeHtml(chapter.title)}</a></li>`,
		),
		'</ol>',
		'</section>',
	].join('\n');
	const html = [
		'<!doctype html>',
		`<html lang="${HTML_LANG[lang]}">`,
		'<head>',
		'<meta charset="utf-8">',
		`<title>${TITLE_SUFFIX[lang]}</title>`,
		'<meta name="author" content="Emurasoft">',
		`<meta name="description" content="${TITLE_SUFFIX[lang]} ${escapeHtml(version)}">`,
		'<meta name="generator" content="EmEditor Help PDF">',
		'</head>',
		'<body>',
		cover,
		toc,
		'<main class="book">',
		...sections,
		'</main>',
		'</body>',
		'</html>',
		'',
	].join('\n');
	return { html, images: [...images].toSorted(), staticFiles: [...staticFiles].toSorted() };
};

/** The cover date, formatted the way the current PDF shows it. */
export const formatCoverDate = (date: Date, lang: Lang): string => {
	return new Intl.DateTimeFormat(HTML_LANG[lang], { dateStyle: 'medium' }).format(date);
};

const renderPageBody = (page: PdfBookPage, lang: Lang): string => {
	try {
		return renderHelpPageFile(helpPageFilePath(lang, page.docname)).html;
	} catch (error) {
		throw new Error(`Failed to render ${page.docname}.md for the PDF: ${describeError(error)}`, { cause: error });
	}
};

interface WrittenBook {
	htmlPath: string;
	imagesDirectory: string;
	staticDirectory: string;
}

/**
 * Write `book.html` and the images it references. Every `_images` file is
 * copied, so a page that references an image only from raw HTML still finds it.
 */
export const writeBookHtml = (structure: BookStructure, outputDirectory: string): WrittenBook => {
	const book = renderBookHtml(structure);
	const imagesDirectory = join(outputDirectory, 'images');
	const staticDirectory = join(outputDirectory, '_static');
	mkdirSync(imagesDirectory, { recursive: true });
	const sourceRoot = resolve(import.meta.dir, '..', '..');
	const imageSource = join(sourceRoot, 'public', structure.lang, '_images');
	if (existsSync(imageSource)) {
		for (const item of readdirSync(imageSource, { withFileTypes: true })) {
			if (item.isFile()) {
				copyFileSync(join(imageSource, item.name), join(imagesDirectory, item.name));
			}
		}
	}
	const staticSource = join(sourceRoot, 'public', structure.lang, '_static');
	copyStaticFiles(staticSource, staticDirectory, book.staticFiles);
	const htmlPath = join(outputDirectory, 'book.html');
	writeFileSync(htmlPath, book.html, 'utf8');
	return { htmlPath, imagesDirectory, staticDirectory };
};

const isInside = (directory: string, candidate: string): boolean => {
	const relativePath = relative(resolve(directory), resolve(candidate));
	if (relativePath === '' || isAbsolute(relativePath)) {
		return false;
	}
	return relativePath !== '..' && !relativePath.startsWith(`..${sep}`);
};

/** Copy recorded static assets that stay inside the source and destination roots. */
export const copyStaticFiles = (
	staticSource: string,
	staticDirectory: string,
	files: readonly string[],
): void => {
	const sourceRoot = resolve(staticSource);
	if (!existsSync(sourceRoot)) {
		return;
	}
	const realSourceRoot = realpathSync(sourceRoot);
	const destinationRoot = resolve(staticDirectory);
	for (const file of files) {
		if (!isSafeAssetPath(file)) {
			continue;
		}
		const source = resolve(sourceRoot, file);
		if (!isInside(sourceRoot, source) || !existsSync(source)) {
			continue;
		}
		let realSource: string;
		try {
			realSource = realpathSync(source);
		} catch {
			continue;
		}
		if (!isInside(realSourceRoot, realSource)) {
			continue;
		}
		const destination = resolve(destinationRoot, file);
		if (!isInside(destinationRoot, destination)) {
			continue;
		}
		mkdirSync(dirname(destination), { recursive: true });
		copyFileSync(realSource, destination);
	}
};
