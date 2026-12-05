import { readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { consumeFrontmatter } from '../frontmatter';
import { resolveHelpLink } from '../links';
import { buildChildren, nodeForEntry, type NavNode } from '../nav';
import { parseToctreeBody } from '../toctree';
import { requireHelpContext, type HelpTransformContext } from './context';
import { imageAssetUrl, rewriteImageUrl } from './images';
import { headingDepth, includeLine, readInclude } from './includes';
import { closingIndex, createMask, findInlineLinks, isEscaped, normalizeLineEndings, openingFence } from './mask';
import { resolveSubstitution, SUBSTITUTION } from './substitution';

// The Help sources are authored for the HTML pipeline: links are relative and
// extensionless, images live in `_images`, and section pages hold `{toctree}`
// blocks. The Markdown copy rewrites those pieces so an agent that reads the
// page gets links and child pages that resolve.

const TOCTREE_OPEN = /^ {0,3}(`{3,}|~{3,})\{toctree\}\s*$/;

interface Edit {
	start: number;
	end: number;
	text: string;
}

export interface MarkdownRenderInput {
	source: string;
	context: HelpTransformContext;
	/** Absolute path of the page source, for `{include}` resolution. */
	filePath: string;
}

/**
 * Render the Markdown representation of a Help page: the source with includes
 * inlined, toctrees expanded, and links, images, and substitutions resolved the
 * same way the HTML pipeline resolves them.
 */
export const renderHelpMarkdown = ({ source, context, filePath }: MarkdownRenderInput): string => {
	let body = normalizeSource(source);
	body = expandIncludeFences(body, dirname(filePath), context.page.sourcePath);
	body = replaceToctreeFences(body, context);
	body = rewriteInline(body, context);
	body = applySubstitutionValues(body, context);
	const trimmed = body.replace(/\n+$/, '');
	if (trimmed === '') {
		return '';
	}
	return `${trimmed}\n`;
};

export const renderHelpMarkdownFile = (filePath: string): string => {
	const source = readFileSync(filePath, 'utf8');
	const context = requireHelpContext(pathToFileURL(filePath));
	return renderHelpMarkdown({ source, context, filePath });
};

const normalizeSource = (source: string): string => {
	const normalized = normalizeLineEndings(source.replace(/^﻿/, ''));
	const lines = normalized.split('\n');
	const start = consumeFrontmatter(lines);
	if (start === 0) {
		return normalized;
	}
	return lines.slice(start).join('\n').replace(/^\n+/, '');
};

const expandIncludeFences = (source: string, pageDirectory: string, sourcePath: string): string => {
	const lines = source.split('\n');
	const out: string[] = [];
	let currentDepth = 0;
	let index = 0;
	while (index < lines.length) {
		const line = lines[index];
		const include = includeLine(line);
		if (include !== null) {
			const close = closingIndex(lines, index + 1, include.fence);
			if (close === -1) {
				throw new Error(`Unterminated {include} block in ${sourcePath}`);
			}
			const expanded = readInclude(
				include.target,
				lines.slice(index + 1, close).join('\n'),
				pageDirectory,
				sourcePath,
				currentDepth,
			);
			out.push(expanded.text);
			currentDepth = expanded.lastDepth;
			index = close + 1;
			continue;
		}
		const fence = openingFence(line);
		if (fence !== null) {
			const close = closingIndex(lines, index + 1, fence);
			if (close === -1) {
				out.push(...lines.slice(index));
				break;
			}
			out.push(...lines.slice(index, close + 1));
			index = close + 1;
			continue;
		}
		const depth = headingDepth(line);
		if (depth > 0) {
			currentDepth = depth;
		}
		out.push(line);
		index++;
	}
	return out.join('\n');
};

const replaceToctreeFences = (source: string, context: HelpTransformContext): string => {
	const lines = source.split('\n');
	const out: string[] = [];
	let index = 0;
	while (index < lines.length) {
		const line = lines[index];
		const toctree = TOCTREE_OPEN.exec(line);
		if (toctree === null) {
			out.push(line);
			index++;
			continue;
		}
		const fence = { marker: toctree[1][0], length: toctree[1].length };
		const close = closingIndex(lines, index + 1, fence);
		if (close === -1) {
			throw new Error(`Unterminated {toctree} block in ${context.page.sourcePath}`);
		}
		const replacement = renderToctree(lines.slice(index + 1, close).join('\n'), context);
		if (replacement !== '') {
			out.push(replacement);
		}
		index = close + 1;
	}
	return out.join('\n');
};

const renderToctree = (body: string, context: HelpTransformContext): string => {
	const parsed = parseToctreeBody(body, context.page.sourcePath);
	if (parsed.hidden) {
		return '';
	}
	const nodes = parsed.entries.map((entry) =>
		nodeForEntry(context.page.lang, context.index, context.page.docname, entry),
	);
	const lines: string[] = [];
	const visiting = new Set<string>([context.page.docname]);
	appendToctreeNodes(lines, nodes, 1, parsed.maxDepth, context, visiting);
	return lines.join('\n');
};

const appendToctreeNodes = (
	lines: string[],
	nodes: readonly NavNode[],
	depth: number,
	maxDepth: number | null,
	context: HelpTransformContext,
	visiting: Set<string>,
): void => {
	const indent = '  '.repeat(depth - 1);
	for (const node of nodes) {
		lines.push(`${indent}- [${escapeLinkText(node.text)}](${node.href})`);
		if (node.external || node.docname === null) {
			continue;
		}
		if (!allowsChildren(depth, maxDepth) || visiting.has(node.docname)) {
			continue;
		}
		visiting.add(node.docname);
		const children = buildChildren(context.page.lang, context.index, context.pages, node.docname);
		appendToctreeNodes(lines, children, depth + 1, maxDepth, context, visiting);
		visiting.delete(node.docname);
	}
};

const allowsChildren = (depth: number, maxDepth: number | null): boolean => {
	if (maxDepth === null || maxDepth === 0) {
		return true;
	}
	return depth < maxDepth;
};

const escapeLinkText = (text: string): string => {
	return text.replaceAll('[', '\\[').replaceAll(']', '\\]');
};

/** Apply non-overlapping edits in one pass, in source order. */
const applyEdits = (source: string, edits: readonly Edit[]): string => {
	const sorted = edits.toSorted((left, right) => left.start - right.start);
	const parts: string[] = [];
	let cursor = 0;
	for (const edit of sorted) {
		parts.push(source.slice(cursor, edit.start), edit.text);
		cursor = edit.end;
	}
	parts.push(source.slice(cursor));
	return parts.join('');
};

const rewriteInline = (source: string, context: HelpTransformContext): string => {
	const mask = createMask(source);
	const edits: Edit[] = [];
	for (const link of findInlineLinks(source, mask)) {
		const target = link.destination;
		const destination = source.slice(target.start, target.end);
		const openBracket = openingBracketAt(source, link.closeBracket);
		const isImage = openBracket !== null && source[openBracket - 1] === '!';
		let rewritten: string;
		if (isImage) {
			rewritten = rewriteImageUrl(
				destination,
				context.page.lang,
				context.page.docname,
				context.allowlist,
				context.imageExists,
			);
		} else {
			rewritten = rewriteLink(destination, context);
		}
		if (rewritten !== destination) {
			edits.push({ start: target.start, end: target.end, text: rewritten });
		}
	}
	return applyEdits(source, edits);
};

/**
 * The `[` that opens the construct whose `]` is at `closeBracket`, balancing
 * nested brackets in the link text. Null when the bracket has no opener.
 */
const openingBracketAt = (source: string, closeBracket: number): number | null => {
	let depth = 0;
	for (let index = closeBracket; index >= 0; index--) {
		const character = source[index];
		if (isEscaped(source, index)) {
			continue;
		}
		if (character === ']') {
			depth++;
			continue;
		}
		if (character === '[') {
			depth--;
			if (depth === 0) {
				return index;
			}
		}
	}
	return null;
};

const rewriteLink = (destination: string, context: HelpTransformContext): string => {
	const asset = imageAssetUrl(destination, context.page.lang, context.imageExists);
	if (asset !== null) {
		return asset;
	}
	return resolveHelpLink(context.page.docname, destination, context.page.lang, context.index, context.allowlist);
};

const applySubstitutionValues = (source: string, context: HelpTransformContext): string => {
	if (!source.includes('{{')) {
		return source;
	}
	const mask = createMask(source);
	const edits: Edit[] = [];
	for (const match of source.matchAll(SUBSTITUTION)) {
		const start = match.index;
		if (mask[start] === 1) {
			continue;
		}
		const value = resolveSubstitution(match[1], context).text;
		if (value !== match[0]) {
			edits.push({ start, end: start + match[0].length, text: value });
		}
	}
	return applyEdits(source, edits);
};
