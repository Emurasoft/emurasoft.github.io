import type { PageHeading } from './headings';

export interface PageTocItem {
	level: number;
	text: string;
	href: string;
}

export interface PageTocNode extends PageTocItem {
	children: PageTocNode[];
}

/**
 * Page contents entries up to level 4. Sphinx renders sections by their depth
 * in the document outline rather than by the Markdown heading level, so a
 * skipped level (an h3 directly after the h1) becomes the first section level.
 */
export const buildPageToc = (headings: readonly PageHeading[]): PageTocItem[] => {
	const items: PageTocItem[] = [];
	const openLevels: number[] = [];
	for (const heading of headings) {
		while (openLevels.length > 0 && openLevels[openLevels.length - 1] >= heading.level) {
			openLevels.pop();
		}
		const level = openLevels.length + 1;
		openLevels.push(heading.level);
		if (level > 4) {
			continue;
		}
		let href = `#${heading.id}`;
		if (level === 1) {
			href = '#';
		}
		items.push({ level, text: normalizeHeadingText(heading.text), href });
	}
	return items;
};

/** Nest a flat page contents list by section level, matching Sphinx's tree. */
export const buildPageTocTree = (items: readonly PageTocItem[]): PageTocNode[] => {
	const roots: PageTocNode[] = [];
	const stack: PageTocNode[] = [];
	for (const item of items) {
		const node: PageTocNode = { level: item.level, text: item.text, href: item.href, children: [] };
		while (stack.length > 0 && stack[stack.length - 1].level >= node.level) {
			stack.pop();
		}
		if (stack.length === 0) {
			roots.push(node);
		} else {
			stack[stack.length - 1].children.push(node);
		}
		stack.push(node);
	}
	return roots;
};

/**
 * Drop entries with no text and give the surviving entries the levels they
 * would have if the empty headings had never been in the document. The
 * surviving entries keep their relative order, so the outline stack runs over
 * their original levels just as it did when the list was built.
 */
export const removeEmptyTocEntries = (items: readonly PageTocItem[]): PageTocItem[] => {
	const out: PageTocItem[] = [];
	const openLevels: number[] = [];
	for (const item of items) {
		if (normalizeHeadingText(item.text) === '') {
			continue;
		}
		while (openLevels.length > 0 && openLevels[openLevels.length - 1] >= item.level) {
			openLevels.pop();
		}
		const level = openLevels.length + 1;
		openLevels.push(item.level);
		out.push({ level, text: item.text, href: item.href });
	}
	return out;
};

const normalizeHeadingText = (text: string): string => {
	return text.replaceAll(/\s+/g, ' ').trim();
};
