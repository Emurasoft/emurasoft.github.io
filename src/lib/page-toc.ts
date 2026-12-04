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
 * would have if the empty headings had never been in the outline. A dropped
 * entry still opens one structural level, so each of its descendants moves up
 * exactly one level per removed ancestor.
 */
export const removeEmptyTocEntries = (items: readonly PageTocItem[]): PageTocItem[] => {
	const out: PageTocItem[] = [];
	const open: { level: number; kept: boolean }[] = [];
	for (const item of items) {
		while (open.length > 0 && open[open.length - 1].level >= item.level) {
			open.pop();
		}
		if (normalizeHeadingText(item.text) === '') {
			open.push({ level: item.level, kept: false });
			continue;
		}
		const level = open.filter((entry) => entry.kept).length + 1;
		out.push({ level, text: item.text, href: item.href });
		open.push({ level: item.level, kept: true });
	}
	return out;
};

const normalizeHeadingText = (text: string): string => {
	return text.replaceAll(/\s+/g, ' ').trim();
};
