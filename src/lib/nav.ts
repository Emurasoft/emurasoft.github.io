import type { ContentIndexItem } from './content-index';
import { servedHref } from './help-url';
import type { Lang } from './langs';
import type { ParsedToctrees, ToctreeEntry } from './toctree';
import { resolveToctreeTarget } from './toctree';

export interface NavNode {
	text: string;
	href: string;
	external: boolean;
	docname: string | null;
}

export interface Nav {
	topLevel: NavNode[];
	sections: Record<string, NavNode[]>;
	parents: Map<string, string | null>;
	order: string[];
}

export interface SidebarState {
	section: NavNode | null;
	current: NavNode | null;
}

export interface BreadcrumbTrail {
	parents: NavNode[];
	current: string;
}

export interface PreviousNext {
	prev: NavNode | null;
	next: NavNode | null;
}

type HelpIndex = Map<string, ContentIndexItem>;
type PageMap = Map<string, ParsedToctrees>;

export const buildNav = (lang: Lang, index: HelpIndex, pages: PageMap): Nav => {
	const topLevel = buildTopLevel(lang, index, pages);
	const sections: Record<string, NavNode[]> = {};
	for (const node of topLevel) {
		if (node.docname === null) {
			continue;
		}
		sections[node.href] = buildChildren(lang, index, pages, node.docname);
	}
	const graph = buildGraph(lang, index, pages);
	return { topLevel, sections, parents: graph.parents, order: graph.order };
};

export const sidebarState = (nav: Nav, docname: string): SidebarState => {
	const topLevel = topLevelMap(nav);
	const self = topLevel.get(docname);
	if (self !== undefined) {
		return { section: self, current: null };
	}
	let currentDocname = docname;
	let parent = nav.parents.get(docname);
	while (parent !== undefined && parent !== null) {
		const section = topLevel.get(parent);
		if (section !== undefined) {
			const current = findNode(nav.sections[section.href], currentDocname);
			if (current === null) {
				throw new Error(`Sidebar item ${currentDocname} is missing from ${section.href}`);
			}
			return { section, current };
		}
		currentDocname = parent;
		parent = nav.parents.get(parent);
	}
	return { section: null, current: null };
};

export const breadcrumbTrail = (nav: Nav, index: HelpIndex, docname: string): BreadcrumbTrail | null => {
	const parent = nav.parents.get(docname);
	if (parent === undefined) {
		return null;
	}
	const chain: string[] = [];
	let current = parent;
	while (current !== null) {
		if (current !== 'index') {
			chain.push(current);
		}
		current = nav.parents.get(current) ?? null;
	}
	if (chain.length === 0) {
		return null;
	}
	chain.reverse();
	const item = index.get(docname);
	if (item === undefined) {
		throw new Error(`Help page ${docname} is missing from the content index`);
	}
	return { parents: chain.map((name) => nodeForDocname(index, name)), current: item.title };
};

export const showsPrevNext = (docname: string): boolean => {
	if (docname === 'macro/features/index' || docname === 'macro/tutorial/index') {
		return false;
	}
	return docname.startsWith('macro/features/') || docname.startsWith('macro/tutorial/');
};

export const previousNext = (nav: Nav, index: HelpIndex, docname: string): PreviousNext | null => {
	if (!showsPrevNext(docname)) {
		return null;
	}
	const position = nav.order.indexOf(docname);
	if (position < 0) {
		throw new Error(`Help page ${docname} is not reachable from the home page`);
	}
	let prev: NavNode | null = null;
	if (position > 0) {
		prev = nodeForDocname(index, nav.order[position - 1]);
	}
	let next: NavNode | null = null;
	if (position < nav.order.length - 1) {
		next = nodeForDocname(index, nav.order[position + 1]);
	}
	return { prev, next };
};

const buildTopLevel = (lang: Lang, index: HelpIndex, pages: PageMap): NavNode[] => {
	if (!pages.has('index')) {
		throw new Error(`Help language ${lang} has no home page`);
	}
	const nodes: NavNode[] = [];
	const emitted = new Set<string>();
	const visiting = new Set<string>();
	for (const block of requirePage(pages, 'index').blocks) {
		for (const entry of block.entries) {
			appendTopLevel(lang, index, pages, 'index', entry, nodes, emitted, visiting);
		}
	}
	return nodes;
};

const appendTopLevel = (
	lang: Lang,
	index: HelpIndex,
	pages: PageMap,
	fromDocname: string,
	entry: ToctreeEntry,
	nodes: NavNode[],
	emitted: Set<string>,
	visiting: Set<string>,
): void => {
	if (entry.external) {
		nodes.push(externalNode(fromDocname, entry));
		return;
	}
	const docname = resolveToctreeTarget(fromDocname, entry.target);
	if (visiting.has(docname)) {
		return;
	}
	visiting.add(docname);
	const page = pages.get(docname);
	if (page !== undefined && page.hasLeadingBlock) {
		for (const block of page.blocks) {
			if (!block.beforeFirstHeading) {
				continue;
			}
			for (const child of block.entries) {
				appendTopLevel(lang, index, pages, docname, child, nodes, emitted, visiting);
			}
		}
	}
	visiting.delete(docname);
	if (emitted.has(docname)) {
		return;
	}
	emitted.add(docname);
	nodes.push(internalNode(lang, index, fromDocname, entry, docname));
};

export const buildChildren = (lang: Lang, index: HelpIndex, pages: PageMap, docname: string): NavNode[] => {
	const nodes: NavNode[] = [];
	for (const block of requirePage(pages, docname).blocks) {
		if (block.beforeFirstHeading) {
			continue;
		}
		for (const entry of block.entries) {
			nodes.push(nodeForEntry(lang, index, docname, entry));
		}
	}
	return nodes;
};

/** A toctree entry together with the children it expands to. */
export interface ToctreeItem {
	node: NavNode;
	children: ToctreeItem[];
}

/** Expand toctree entries into a tree, honoring `:maxdepth:` and stopping at cycles. */
export const buildToctreeTree = (
	lang: Lang,
	index: HelpIndex,
	pages: PageMap,
	fromDocname: string,
	entries: readonly ToctreeEntry[],
	maxDepth: number | null,
): ToctreeItem[] => {
	const nodes = entries.map((entry) => nodeForEntry(lang, index, fromDocname, entry));
	const visiting = new Set<string>([fromDocname]);
	return expandNodes(nodes, 1, maxDepth, lang, index, pages, visiting);
};

const expandNodes = (
	nodes: readonly NavNode[],
	depth: number,
	maxDepth: number | null,
	lang: Lang,
	index: HelpIndex,
	pages: PageMap,
	visiting: Set<string>,
): ToctreeItem[] => {
	return nodes.map((node) => {
		if (node.external || node.docname === null || !allowsChildren(depth, maxDepth) || visiting.has(node.docname)) {
			return { node, children: [] };
		}
		visiting.add(node.docname);
		const children = expandNodes(
			buildChildren(lang, index, pages, node.docname),
			depth + 1,
			maxDepth,
			lang,
			index,
			pages,
			visiting,
		);
		visiting.delete(node.docname);
		return { node, children };
	});
};

const allowsChildren = (depth: number, maxDepth: number | null): boolean => {
	if (maxDepth === null || maxDepth === 0) {
		return true;
	}
	return depth < maxDepth;
};

const buildGraph = (
	lang: Lang,
	index: HelpIndex,
	pages: PageMap,
): { parents: Map<string, string | null>; order: string[] } => {
	const parents = new Map<string, string | null>();
	const order: string[] = [];
	visit(lang, index, pages, parents, order, 'index', null);
	return { parents, order };
};

const visit = (
	lang: Lang,
	index: HelpIndex,
	pages: PageMap,
	parents: Map<string, string | null>,
	order: string[],
	docname: string,
	parent: string | null,
): void => {
	if (parents.has(docname)) {
		return;
	}
	parents.set(docname, parent);
	order.push(docname);
	const page = pages.get(docname);
	if (page === undefined) {
		return;
	}
	for (const block of page.blocks) {
		for (const entry of block.entries) {
			if (entry.external) {
				continue;
			}
			const target = resolveToctreeTarget(docname, entry.target);
			if (!index.has(target)) {
				throw new Error(`Missing toctree target "${entry.target}" in ${lang}/${docname}.md`);
			}
			visit(lang, index, pages, parents, order, target, docname);
		}
	}
};

export const nodeForEntry = (lang: Lang, index: HelpIndex, fromDocname: string, entry: ToctreeEntry): NavNode => {
	if (entry.external) {
		return externalNode(fromDocname, entry);
	}
	const docname = resolveToctreeTarget(fromDocname, entry.target);
	return internalNode(lang, index, fromDocname, entry, docname);
};

const internalNode = (
	lang: Lang,
	index: HelpIndex,
	fromDocname: string,
	entry: ToctreeEntry,
	docname: string,
): NavNode => {
	const item = index.get(docname);
	if (item === undefined) {
		throw new Error(`Missing toctree target "${entry.target}" in ${lang}/${fromDocname}.md`);
	}
	const text = entry.text ?? item.title;
	return { text, href: servedHref(lang, docname), external: false, docname };
};

const externalNode = (fromDocname: string, entry: ToctreeEntry): NavNode => {
	if (entry.text === null) {
		throw new Error(`Missing toctree title for external entry "${entry.target}" in ${fromDocname}.md`);
	}
	return { text: entry.text, href: entry.target, external: true, docname: null };
};

const nodeForDocname = (index: HelpIndex, docname: string): NavNode => {
	const item = index.get(docname);
	if (item === undefined) {
		throw new Error(`Help page ${docname} is missing from the content index`);
	}
	return { text: item.title, href: servedHref(item.lang, docname), external: false, docname };
};

const requirePage = (pages: PageMap, docname: string): ParsedToctrees => {
	const page = pages.get(docname);
	if (page === undefined) {
		throw new Error(`Help page ${docname} has no parsed toctrees`);
	}
	return page;
};

const topLevelMap = (nav: Nav): Map<string, NavNode> => {
	const map = new Map<string, NavNode>();
	for (const node of nav.topLevel) {
		if (node.docname !== null) {
			map.set(node.docname, node);
		}
	}
	return map;
};

const findNode = (nodes: readonly NavNode[] | undefined, docname: string): NavNode | null => {
	if (nodes === undefined) {
		return null;
	}
	for (const node of nodes) {
		if (node.docname === docname) {
			return node;
		}
	}
	return null;
};
