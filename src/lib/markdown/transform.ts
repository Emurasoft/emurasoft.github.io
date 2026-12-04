import { hastToHtml, type HastNode } from 'satteri';
import { assignHeadingIdsWithTargets, makeHeadingId, type PageHeading } from '../headings';
import { resolveHelpLink } from '../links';
import { buildChildren, nodeForEntry, type NavNode } from '../nav';
import { isBoilerplateSearchHeading } from '../search-headings';
import { parseToctreeBody } from '../toctree';
import type { HelpTransformContext } from './context';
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
const TARGET = /^\(([^()]+)\)=$/;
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
 * images, directives and toctrees, then heading IDs and explicit targets.
 */
export const transformHelpTree = (tree: HelpHastTree, context: HelpTransformContext): HelpTransformResult => {
	applySubstitutions(tree, context);
	resolveLinks(tree, context);
	rewriteImages(tree, context);
	fillRawImageAttributes(tree, context);
	renderDirectives(tree, context);
	highlightCodeBlocks(tree, context.page.sourcePath);
	const headings = assignHeadingIds(tree);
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
	const out: HelpHastNode[] = [];
	for (const child of parent.children ?? []) {
		if (child.type === 'element' && child.tagName === 'pre') {
			const name = directiveName(child);
			if (name !== null) {
				if (name === 'toctree') {
					out.push({ type: 'raw', value: renderToctree(nodeText(child), context) });
					continue;
				}
				if (name === 'include') {
					throw new Error(`Unsupported nested {include} directive in ${context.page.sourcePath}`);
				}
				throw new Error(`Unsupported directive "{${name}}" in ${context.page.sourcePath}`);
			}
		}
		if (child.type === 'element') {
			renderDirectives(child, context);
		}
		out.push(child);
	}
	parent.children = out;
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

const classNames = (value: unknown): string[] => {
	if (Array.isArray(value)) {
		return value.filter((item): item is string => typeof item === 'string');
	}
	if (typeof value === 'string') {
		return value.split(/\s+/);
	}
	return [];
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
		const reference = node.external ? 'external' : 'internal';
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

const assignHeadingIds = (tree: HelpHastTree): PageHeading[] => {
	const records: HeadingRecord[] = [];
	const attached = new Map<HelpHastNode, string>();
	walkHeadings(tree, records, attached);
	const assignments = assignHeadingIdsWithTargets(
		records.map((record) => ({ text: record.text, target: record.target })),
	);
	const headings: PageHeading[] = [];
	for (let index = 0; index < records.length; index++) {
		const record = records[index];
		if (record.dropped) {
			continue;
		}
		const assignment = assignments[index];
		const level = headingLevel(record.node);
		const properties: Record<string, unknown> = { ...record.node.properties, id: assignment.id };
		if (isBoilerplateSearchHeading(record.text, level)) {
			properties['data-pagefind-ignore'] = '';
		}
		record.node.properties = properties;
		headings.push({ level, text: record.text, id: assignment.id });
		const spanIds: string[] = [];
		if (assignment.spanId !== null) {
			spanIds.push(assignment.spanId);
		}
		if (assignment.targetId !== null) {
			spanIds.push(assignment.targetId);
		}
		if (spanIds.length === 0) {
			continue;
		}
		const children = record.parent.children ?? [];
		const position = children.indexOf(record.node);
		if (position >= 0) {
			children.splice(position, 0, ...spanIds.map((id) => spanElement(id)));
		}
	}
	return headings;
};

const headingLevel = (node: HelpHastNode): number => {
	return Number((node.tagName ?? '').slice(1));
};

interface HeadingRecord {
	node: HelpHastNode;
	parent: HelpHastNode;
	text: string;
	target: string | null;
	/** An empty heading is kept in the record list for ID numbering but not rendered. */
	dropped: boolean;
}

const walkHeadings = (parent: HelpHastNode, records: HeadingRecord[], attached: Map<HelpHastNode, string>): void => {
	const children = parent.children ?? [];
	const out: HelpHastNode[] = [];
	for (let index = 0; index < children.length; index++) {
		const child = children[index];
		const target = targetName(child);
		if (target !== null) {
			const heading = nextHeading(children, index);
			if (heading !== null) {
				attached.set(heading, target);
				continue;
			}
			out.push(spanElement(target));
			continue;
		}
		if (isHeading(child)) {
			const text = nodeText(child);
			const headingTarget = attached.get(child) ?? null;
			const dropped = text.trim() === '' && !containsImage(child);
			records.push({
				node: child,
				parent,
				text,
				target: headingTarget,
				dropped,
			});
			if (dropped) {
				if (headingTarget !== null) {
					const id = makeHeadingId(headingTarget);
					if (id !== '') {
						out.push(spanElement(id));
					}
				}
			} else {
				out.push(child);
			}
			continue;
		}
		if (child.type === 'element' && child.tagName !== 'pre' && child.tagName !== 'code') {
			walkHeadings(child, records, attached);
		}
		out.push(child);
	}
	parent.children = out;
};

const containsImage = (node: HelpHastNode): boolean => {
	if (node.type === 'element' && node.tagName === 'img') {
		return true;
	}
	return (node.children ?? []).some(containsImage);
};

const targetName = (node: HelpHastNode): string | null => {
	if (node.type !== 'element' || node.tagName !== 'p') {
		return null;
	}
	const match = TARGET.exec(nodeText(node).trim());
	if (match === null) {
		return null;
	}
	const name = match[1].trim();
	if (name === '') {
		return null;
	}
	return name;
};

const nextHeading = (children: readonly HelpHastNode[], start: number): HelpHastNode | null => {
	for (let index = start + 1; index < children.length; index++) {
		const child = children[index];
		if (isHeading(child)) {
			return child;
		}
		if (child.type === 'text' && (child.value ?? '').trim() === '') {
			continue;
		}
		if (child.type === 'comment') {
			continue;
		}
		if (child.type === 'raw' && (child.value ?? '').trim() === '') {
			continue;
		}
		return null;
	}
	return null;
};

const isHeading = (node: HelpHastNode): boolean => {
	return node.type === 'element' && HEADING_TAG.test(node.tagName ?? '');
};

const spanElement = (id: string): HelpHastNode => {
	return { type: 'element', tagName: 'span', properties: { id }, children: [] };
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
		return typeof alt === 'string' ? alt : '';
	}
	return (node.children ?? []).map(nodeText).join('');
};

const escapeHtml = (value: string): string => {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
};
