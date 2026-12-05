import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Code } from 'mdast';
import { defineMdastPlugin } from 'satteri';
import { helpPageInfo } from './context';
import { closesFence, openingFence, type Fence } from './mask';

export interface IncludedText {
	text: string;
	lastDepth: number;
}

const INCLUDE_OPEN = /^ {0,3}(`{3,}|~{3,})\{include\}(?:[ \t]+(.*?))?[ \t]*$/;
const HEADING = /^( {0,3})(#{1,6})(?=\s|$)/;
const OPTION = /^\s*:[A-Za-z0-9_-]+:/;

export interface IncludeLine {
	fence: Fence;
	target: string;
}

/** The fence and target of a `{include}` opening line, or null for any other line. */
export const includeLine = (line: string): IncludeLine | null => {
	const match = INCLUDE_OPEN.exec(line);
	if (match === null) {
		return null;
	}
	return { fence: { marker: match[1][0], length: match[1].length }, target: (match.at(2) ?? '').trim() };
};

/** The ATX heading level of a line, or 0 when the line is not a heading. */
export const headingDepth = (line: string): number => {
	const match = HEADING.exec(line);
	if (match === null) {
		return 0;
	}
	return match[2].length;
};

/**
 * Absolute paths of the top-level `{include}` targets in a page's Markdown.
 * This follows the fence rule the mdast plugin applies to root-level code
 * nodes, so directives shown inside another fence are skipped.
 */
export const includeTargets = (markdown: string, pageDirectory: string): string[] => {
	const targets: string[] = [];
	let fence: Fence | null = null;
	for (const line of markdown.split(/\r?\n/)) {
		if (fence !== null) {
			if (closesFence(fence, line)) {
				fence = null;
			}
			continue;
		}
		const include = includeLine(line);
		if (include !== null) {
			if (include.target !== '') {
				targets.push(resolve(pageDirectory, include.target));
			}
			fence = include.fence;
			continue;
		}
		fence = openingFence(line);
	}
	return targets;
};

/**
 * Shift included ATX headings so the first one nests under the last page
 * heading. The included file keeps its own relative structure.
 */
export const normalizeIncludedHeadings = (text: string, currentDepth: number): IncludedText => {
	const lines = text.split(/\r?\n/);
	const stack: number[] = [];
	let lastDepth = currentDepth;
	let fence: Fence | null = null;
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		if (fence !== null) {
			if (closesFence(fence, line)) {
				fence = null;
			}
			continue;
		}
		const opening = openingFence(line);
		if (opening !== null) {
			fence = opening;
			continue;
		}
		const heading = HEADING.exec(line);
		if (heading === null) {
			continue;
		}
		const literal = heading[2].length;
		while (stack.length > 0 && stack[stack.length - 1] >= literal) {
			stack.pop();
		}
		stack.push(literal);
		const depth = Math.min(6, currentDepth + stack.length);
		lines[index] = `${heading[1]}${'#'.repeat(depth)}${line.slice(heading[0].length)}`;
		lastDepth = depth;
	}
	return { text: lines.join('\n'), lastDepth };
};

/**
 * Splice top-level `{include}` fences into the mdast tree as raw Markdown.
 * The included file is resolved relative to the page.
 */
export const helpIncludesPlugin = defineMdastPlugin({
	name: 'help-includes',
	options: { position: true },
	before(root, ctx) {
		if (ctx.fileURL === undefined) {
			return;
		}
		const page = helpPageInfo(ctx.fileURL);
		const pagePath = fileURLToPath(ctx.fileURL);
		let sourcePath = pagePath;
		if (page !== null) {
			sourcePath = page.sourcePath;
		}
		const pageDirectory = dirname(pagePath);
		const replacements: { node: Code; text: string }[] = [];
		let currentDepth = 0;
		for (const node of root.children) {
			if (node.type === 'heading') {
				currentDepth = node.depth;
				continue;
			}
			if (node.type !== 'code' || node.lang !== '{include}') {
				continue;
			}
			const { text, lastDepth } = expandInclude(node, pageDirectory, sourcePath, currentDepth);
			replacements.push({ node, text });
			currentDepth = lastDepth;
		}
		for (const replacement of replacements) {
			ctx.replaceNode(replacement.node, { raw: replacement.text, mdxExpressions: false });
		}
	},
});

/** Read an included file and shift its headings under the current page heading. */
export const readInclude = (
	target: string,
	body: string,
	pageDirectory: string,
	sourcePath: string,
	currentDepth: number,
): IncludedText => {
	if (target === '') {
		throw new Error(`Include directive is missing a file path in ${sourcePath}`);
	}
	const option = body.split(/\r?\n/).find((line) => OPTION.test(line));
	if (option !== undefined) {
		throw new Error(`Unsupported {include} option "${option.trim()}" in ${sourcePath}`);
	}
	let contents: string;
	try {
		contents = readFileSync(resolve(pageDirectory, target), 'utf8');
	} catch {
		throw new Error(`Missing include file "${target}" in ${sourcePath}`);
	}
	return normalizeIncludedHeadings(contents, currentDepth);
};

export const expandInclude = (
	node: Code,
	pageDirectory: string,
	sourcePath: string,
	currentDepth: number,
): IncludedText => {
	return readInclude(node.meta?.trim() ?? '', node.value, pageDirectory, sourcePath, currentDepth);
};
