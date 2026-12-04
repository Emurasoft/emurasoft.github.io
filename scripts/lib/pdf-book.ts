import type { ContentIndexItem } from '../../src/lib/content-index';
import { buildChildren } from '../../src/lib/nav';
import { getSiteDataSync } from '../../src/lib/site';

export interface PdfBookOptions {
	lang: 'en';
	limit: number | null;
}

export interface PdfBookPage {
	docname: string;
	title: string;
	depth: number;
	chapter: boolean;
	anchor: string;
}

export interface BookStructure {
	pages: PdfBookPage[];
	chapters: PdfBookPage[];
}

/** Pages that never belong in the printed book. */
const EXCLUDED_DOCNAMES = new Set(['index', 'about/thirdPartyLicenses']);

/** The section id for a 1-based position in the book. */
export function pageAnchor(position: number): string {
	return `page-${String(position).padStart(4, '0')}`;
}

/**
 * A top-level sidebar entry is a chapter unless another top-level page reaches
 * it through a regular (non-leading) toctree. Leading-block entries are hoisted
 * by `buildNav` and do not appear in `buildChildren`, so they stay chapters.
 */
export function deriveChapterDocnames(
	topLevel: readonly (string | null)[],
	childrenOf: (docname: string) => readonly (string | null)[],
): string[] {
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
}

/** The heading level of a page: 1 for a chapter, otherwise its toctree nesting. */
export function pageDepth(parents: ReadonlyMap<string, string | null>, docname: string, chapter: boolean): number {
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
}

/** Select the book's pages in toctree order, with chapters and depth. */
export function buildBookStructure(options: PdfBookOptions): BookStructure {
	const site = getSiteDataSync(options.lang);
	const { index, nav, pages } = site;
	const chapterDocnames = new Set(
		deriveChapterDocnames(
			nav.topLevel.map((node) => node.docname),
			(docname) => buildChildren(options.lang, index, pages, docname).map((node) => node.docname),
		),
	);
	const ordered = nav.order.filter((docname) => !EXCLUDED_DOCNAMES.has(docname));
	const selected = options.limit === null ? ordered : ordered.slice(0, options.limit);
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
	return { pages: bookPages, chapters: chapterPages };
}

function pageTitle(index: ReadonlyMap<string, ContentIndexItem>, docname: string): string {
	const item = index.get(docname);
	if (item === undefined) {
		throw new Error(`Help page ${docname} is missing from the content index`);
	}
	return item.title;
}
