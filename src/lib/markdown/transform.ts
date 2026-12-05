import { hastToHtml, type HastNode } from 'satteri';
import { assignHeadingIds, type PageHeading } from '../headings';
import { resolveHelpLink } from '../links';
import { buildChildren, nodeForEntry, type NavNode } from '../nav';
import { isBoilerplateSearchHeading } from '../search-headings';
import { parseToctreeBody } from '../toctree';
import type { HelpTransformContext } from './context';
import { classNames, escapeHtml } from './hast';
import { highlightCodeBlocks } from './highlight';
import { rewriteImageUrl, imageAssetUrl, servedImageBasename } from './images';

export interface HelpHastNode {
	type: string;
	tagName?: string;
	properties?: Record<string, unknown>;
	children?: HelpHastNode[];
	value?: string;
	position?: {
		start: { line: number };
		end: { line: number };
	};
}

export interface HelpHastTree {
	type: 'root';
	children: HelpHastNode[];
}

const SUBSTITUTION = /\{\{([A-Za-z0-9_-]+)\}\}/g;
const DIRECTIVE_CLASS = /^language-\{(.+)\}$/;
const HEADING_TAG = /^h[1-6]$/;
const IMG_TAG = /<img\b([^>]*)>/gi;
const ALT_ATTRIBUTE = /(?:^|\s)alt\s*=/i;
const LOADING_ATTRIBUTE = /(?:^|\s)loading\s*=/i;
const WIDTH_ATTRIBUTE = /(?:^|\s)width\s*=/i;
const HEIGHT_ATTRIBUTE = /(?:^|\s)height\s*=/i;
const SRC_ATTRIBUTE = /(?:^|\s)src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i;

export interface HelpTransformResult {
	html: string;
	headings: PageHeading[];
}

/**
 * Turn a cloned hast tree into the final page HTML: substitutions, links,
 * images, directives and toctrees, then heading IDs, honoring any ID written
 * as a heading attribute.
 */
export const transformHelpTree = (tree: HelpHastTree, context: HelpTransformContext): HelpTransformResult => {
	applySubstitutions(tree, context);
	resolveLinks(tree, context);
	rewriteImages(tree, context);
	fillRawImageAttributes(tree, context);
	renderDirectives(tree, context);
	highlightCodeBlocks(tree, context.page.sourcePath);
	const headings = applyHeadingIds(tree);
	return { html: hastToHtml(tree as unknown as HastNode), headings };
};

const applySubstitutions = (parent: HelpHastNode, context: HelpTransformContext): void => {
	const children = parent.children ?? [];
	const out: HelpHastNode[] = [];
	for (const child of children) {
		if (child.type === 'text') {
			out.push(...substituteText(child, context));
			continue;
		}
		if (child.type === 'element' && (child.tagName === 'pre' || child.tagName === 'code')) {
			out.push(child);
			continue;
		}
		if (child.children !== undefined) {
			applySubstitutions(child, context);
		}
		out.push(child);
	}
	parent.children = out;
};

const substituteText = (node: HelpHastNode, context: HelpTransformContext): HelpHastNode[] => {
	const value = node.value ?? '';
	const out: HelpHastNode[] = [];
	let last = 0;
	for (const match of value.matchAll(SUBSTITUTION)) {
		const index = match.index;
		if (index > last) {
			out.push({ type: 'text', value: value.slice(last, index) });
		}
		out.push(substitutionNode(match[1], context));
		last = index + match[0].length;
	}
	if (out.length === 0) {
		return [node];
	}
	if (last < value.length) {
		out.push({ type: 'text', value: value.slice(last) });
	}
	return out;
};

const substitutionNode = (name: string, context: HelpTransformContext): HelpHastNode => {
	if (name === 'version') {
		return { type: 'text', value: context.version };
	}
	if (name === 'pro') {
		return supElement(context.labels.pro.title, context.labels.pro.label);
	}
	if (name === 'profree') {
		return supElement(context.labels.profree.title, context.labels.profree.label);
	}
	throw new Error(`Unknown substitution "{{${name}}}" in ${context.page.sourcePath}`);
};

const supElement = (title: string, label: string): HelpHastNode => {
	return {
		type: 'element',
		tagName: 'sup',
		properties: { title, className: 'cursor-help' },
		children: [{ type: 'text', value: label }],
	};
};

const resolveLinks = (parent: HelpHastNode, context: HelpTransformContext): void => {
	for (const child of parent.children ?? []) {
		if (child.type !== 'element') {
			continue;
		}
		if (child.tagName === 'a') {
			const href = child.properties?.href;
			if (typeof href === 'string') {
				// A Markdown link to a local image file (for example
				// `../images/plugin_commit_list.png`) points at an asset, not a page.
				const asset = imageAssetUrl(href, context.page.lang, context.imageExists);
				const resolved =
					asset ?? resolveHelpLink(context.page.docname, href, context.page.lang, context.index, context.allowlist);
				if (resolved !== href) {
					child.properties = { ...child.properties, href: resolved };
				}
			}
		}
		resolveLinks(child, context);
	}
};

const rewriteImages = (parent: HelpHastNode, context: HelpTransformContext): void => {
	for (const child of parent.children ?? []) {
		if (child.type !== 'element') {
			continue;
		}
		if (child.tagName === 'img') {
			const src = child.properties?.src;
			if (typeof src === 'string') {
				const properties: Record<string, unknown> = { ...child.properties };
				// Docutils gives an image without an alt attribute the source URI
				// as its alt text; Markdown images always carry an alt value.
				if (properties.alt === undefined) {
					properties.alt = src;
				}
				const rewritten = rewriteImageUrl(
					src,
					context.page.lang,
					context.page.docname,
					context.allowlist,
					context.imageExists,
				);
				properties.src = rewritten;
				properties.loading = 'lazy';
				const basename = servedImageBasename(rewritten, context.page.lang);
				if (basename !== null) {
					const size = context.imageSize(basename);
					properties.width = size.width;
					properties.height = size.height;
				}
				child.properties = properties;
			}
		}
		rewriteImages(child, context);
	}
};

/** Add lazy loading, missing alt text, and required dimensions to raw HTML images. */
const fillRawImageAttributes = (node: HelpHastNode, context: HelpTransformContext): void => {
	if (node.type === 'raw' && typeof node.value === 'string' && node.value.includes('<img')) {
		node.value = addMissingImageAttributes(node.value, context);
	}
	for (const child of node.children ?? []) {
		fillRawImageAttributes(child, context);
	}
};

const addMissingImageAttributes = (html: string, context: HelpTransformContext): string => {
	return html.replaceAll(IMG_TAG, (tag, attributes: string) => {
		// A raw source cannot be resolved to an `_images` file for measurement,
		// so the author must declare both dimensions to reserve the space.
		if (!WIDTH_ATTRIBUTE.test(attributes) || !HEIGHT_ATTRIBUTE.test(attributes)) {
			throw new Error(`Raw HTML image in ${context.page.sourcePath} must declare width and height`);
		}
		const additions: string[] = [];
		if (!LOADING_ATTRIBUTE.test(attributes)) {
			additions.push('loading="lazy"');
		}
		if (!ALT_ATTRIBUTE.test(attributes)) {
			const src = SRC_ATTRIBUTE.exec(attributes);
			const value = src?.[1] ?? src?.[2] ?? src?.[3];
			if (value !== undefined) {
				additions.push(`alt="${escapeHtml(value)}"`);
			}
		}
		if (additions.length === 0) {
			return tag;
		}
		return `<img ${additions.join(' ')}${attributes}>`;
	});
};

const renderDirectives = (parent: HelpHastNode, context: HelpTransformContext): void => {
	const children = parent.children ?? [];
	for (let index = 0; index < children.length; index++) {
		const child = children[index];
		if (child.type === 'element' && child.tagName === 'pre') {
			const name = directiveName(child);
			if (name === 'toctree') {
				children[index] = { type: 'raw', value: renderToctree(nodeText(child), context) };
				continue;
			}
			if (name === 'include') {
				throw new Error(`Unsupported nested {include} directive in ${context.page.sourcePath}`);
			}
			if (name !== null) {
				throw new Error(`Unsupported directive "{${name}}" in ${context.page.sourcePath}`);
			}
		}
		if (child.type === 'element') {
			renderDirectives(child, context);
		}
	}
};

const directiveName = (pre: HelpHastNode): string | null => {
	const code = (pre.children ?? []).find((child) => child.type === 'element' && child.tagName === 'code');
	if (code === undefined) {
		return null;
	}
	const className = code.properties?.className;
	const names = classNames(className);
	for (const name of names) {
		const match = DIRECTIVE_CLASS.exec(name);
		if (match !== null) {
			return match[1];
		}
	}
	return null;
};

const renderToctree = (body: string, context: HelpTransformContext): string => {
	const parsed = parseToctreeBody(body, context.page.sourcePath);
	if (parsed.hidden) {
		return '';
	}
	const nodes = parsed.entries.map((entry) =>
		nodeForEntry(context.page.lang, context.index, context.page.docname, entry),
	);
	const visiting = new Set<string>([context.page.docname]);
	// The generated list repeats child page titles, so a section page would
	// compete with the pages it links to; those pages stay indexed themselves.
	return `<div class="toctree-wrapper compound" data-pagefind-ignore>\n${renderNodes(nodes, 1, parsed.maxDepth, context, visiting)}\n</div>`;
};

const renderNodes = (
	nodes: readonly NavNode[],
	depth: number,
	maxDepth: number | null,
	context: HelpTransformContext,
	visiting: Set<string>,
): string => {
	const lines = ['<ul>'];
	for (const node of nodes) {
		let reference = 'internal';
		if (node.external) {
			reference = 'external';
		}
		let line = `<li class="toctree-l${depth}"><a class="reference ${reference}" href="${escapeHtml(node.href)}">${escapeHtml(node.text)}</a>`;
		if (!node.external && node.docname !== null && allowsChildren(depth, maxDepth) && !visiting.has(node.docname)) {
			visiting.add(node.docname);
			const children = buildChildren(context.page.lang, context.index, context.pages, node.docname);
			if (children.length > 0) {
				line += `\n${renderNodes(children, depth + 1, maxDepth, context, visiting)}`;
			}
			visiting.delete(node.docname);
		}
		line += '</li>';
		lines.push(line);
	}
	lines.push('</ul>');
	return lines.join('\n');
};

const allowsChildren = (depth: number, maxDepth: number | null): boolean => {
	if (maxDepth === null || maxDepth === 0) {
		return true;
	}
	return depth < maxDepth;
};

const applyHeadingIds = (tree: HelpHastTree): PageHeading[] => {
	const records: HeadingRecord[] = [];
	walkHeadings(tree, records);
	const dropped = new Set(records.filter((record) => record.dropped).map((record) => record.node));
	removeDroppedHeadings(tree, dropped);
	const ids = assignHeadingIds(records.map((record) => ({ text: record.text, explicitId: record.explicitId })));
	const headings: PageHeading[] = [];
	for (let index = 0; index < records.length; index++) {
		const record = records[index];
		if (record.dropped) {
			continue;
		}
		const id = ids[index];
		const level = headingLevel(record.node);
		const properties: Record<string, unknown> = { ...record.node.properties, id };
		if (isBoilerplateSearchHeading(record.text, level)) {
			properties['data-pagefind-ignore'] = '';
		}
		record.node.properties = properties;
		headings.push({ level, text: record.text, id });
	}
	return headings;
};

const headingLevel = (node: HelpHastNode): number => {
	return Number((node.tagName ?? '').slice(1));
};

interface HeadingRecord {
	node: HelpHastNode;
	text: string;
	/** The ID written as `{#id}` on the heading, or null when absent. */
	explicitId: string | null;
	/** An empty heading is kept in the record list for ID numbering but not rendered. */
	dropped: boolean;
}

const walkHeadings = (parent: HelpHastNode, records: HeadingRecord[]): void => {
	for (const child of parent.children ?? []) {
		if (isHeading(child)) {
			const text = nodeText(child);
			records.push({
				node: child,
				text,
				explicitId: attributeId(child),
				dropped: text.trim() === '' && !containsImage(child),
			});
			continue;
		}
		if (child.type === 'element' && child.tagName !== 'pre' && child.tagName !== 'code') {
			walkHeadings(child, records);
		}
	}
};

const removeDroppedHeadings = (parent: HelpHastNode, dropped: ReadonlySet<HelpHastNode>): void => {
	parent.children = (parent.children ?? []).filter((child) => !dropped.has(child));
	for (const child of parent.children) {
		if (child.type === 'element') {
			removeDroppedHeadings(child, dropped);
		}
	}
};

const attributeId = (node: HelpHastNode): string | null => {
	const id = node.properties?.id;
	if (typeof id === 'string' && id !== '') {
		return id;
	}
	return null;
};

const containsImage = (node: HelpHastNode): boolean => {
	if (node.type === 'element' && node.tagName === 'img') {
		return true;
	}
	return (node.children ?? []).some(containsImage);
};

const isHeading = (node: HelpHastNode): boolean => {
	return node.type === 'element' && HEADING_TAG.test(node.tagName ?? '');
};

const nodeText = (node: HelpHastNode): string => {
	if (node.type === 'text') {
		return node.value ?? '';
	}
	if (node.type === 'raw') {
		return (node.value ?? '').replaceAll(/<[^>]*>/g, '');
	}
	if (node.type !== 'element') {
		return '';
	}
	if (node.tagName === 'img') {
		const alt = node.properties?.alt;
		if (typeof alt === 'string') {
			return alt;
		}
		return '';
	}
	return (node.children ?? []).map(nodeText).join('');
};
