import { posix } from 'node:path';
import { isExternalHref } from './help-url';

export interface ToctreeEntry {
	text: string | null;
	target: string;
	external: boolean;
}

export interface ToctreeBlock {
	hidden: boolean;
	maxDepth: number | null;
	beforeFirstHeading: boolean;
	entries: ToctreeEntry[];
}

export interface ParsedToctrees {
	blocks: ToctreeBlock[];
	hasLeadingBlock: boolean;
}

export interface ToctreeBody {
	hidden: boolean;
	maxDepth: number | null;
	entries: ToctreeEntry[];
}

interface ToctreeRead {
	block: ToctreeBody;
	next: number;
}

const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const CLOSING_FENCE = /^ {0,3}(`{3,}|~{3,})\s*$/;
const HEADING = /^ {0,3}#{1,6}\s/;
const EXPLICIT_TARGET = /^(.*?)\s*<([^<>]+)>$/;
const OPTION = /^:[A-Za-z0-9_-]+:/;
const MAX_DEPTH = /^:maxdepth:\s*(\d+)$/;

export const parseToctrees = (markdown: string, sourcePath = 'Help page'): ParsedToctrees => {
	const lines = markdown.split(/\r?\n/);
	const blocks: ToctreeBlock[] = [];
	let seenHeading = false;
	let index = consumeFrontmatter(lines);
	while (index < lines.length) {
		const line = lines[index];
		const fence = FENCE.exec(line);
		if (fence === null) {
			if (HEADING.test(line)) {
				seenHeading = true;
			}
			index += 1;
			continue;
		}
		const marker = fence[1][0];
		const info = line.slice(fence[0].length).trim();
		if (info !== '{toctree}') {
			index = skipFence(lines, index + 1, marker);
			continue;
		}
		const beforeFirstHeading = !seenHeading;
		const body = readToctree(lines, index + 1, marker, sourcePath);
		blocks.push({ beforeFirstHeading, ...body.block });
		index = body.next;
	}
	return { blocks, hasLeadingBlock: blocks.some((block) => block.beforeFirstHeading) };
};

export const resolveToctreeTarget = (fromDocname: string, target: string): string => {
	let path = target;
	if (path.endsWith('.md')) {
		path = path.slice(0, -'.md'.length);
	}
	const directory = path === '' || path === '.' || path === './' || path.endsWith('/');
	let resolved = posix.normalize(posix.join(posix.dirname(fromDocname), path));
	if (!directory) {
		return resolved;
	}
	resolved = resolved.replace(/\/+$/, '');
	if (resolved === '' || resolved === '.') {
		return 'index';
	}
	return `${resolved}/index`;
};

/** Parse the body of a `{toctree}` directive found outside a Markdown fence. */
export const parseToctreeBody = (value: string, sourcePath = 'Help page'): ToctreeBody => {
	const lines = value.split(/\r?\n/);
	lines.push('```');
	return readToctree(lines, 0, '`', sourcePath).block;
};

const readToctree = (lines: readonly string[], start: number, marker: string, sourcePath: string): ToctreeRead => {
	let hidden = false;
	let maxDepth: number | null = null;
	const entries: ToctreeEntry[] = [];
	for (let index = start; index < lines.length; index++) {
		const line = lines[index];
		if (isClosingFence(line, marker)) {
			return { block: { hidden, maxDepth, entries }, next: index + 1 };
		}
		const trimmed = line.trim();
		if (trimmed === '' || trimmed.startsWith('#')) {
			continue;
		}
		if (trimmed === ':hidden:') {
			hidden = true;
			continue;
		}
		const depth = MAX_DEPTH.exec(trimmed);
		if (depth !== null) {
			maxDepth = Number(depth[1]);
			continue;
		}
		if (OPTION.test(trimmed)) {
			throw new Error(`Unsupported toctree option "${trimmed}" in ${sourcePath}`);
		}
		entries.push(parseEntry(trimmed));
	}
	throw new Error(`Unterminated {toctree} block in ${sourcePath}`);
};

const parseEntry = (line: string): ToctreeEntry => {
	const explicit = EXPLICIT_TARGET.exec(line);
	if (explicit === null) {
		return { text: null, target: line, external: isExternalHref(line) };
	}
	const target = explicit[2].trim();
	let text: string | null = explicit[1].trim();
	if (text === '') {
		text = null;
	}
	return { text, target, external: isExternalHref(target) };
};

const skipFence = (lines: readonly string[], start: number, marker: string): number => {
	for (let index = start; index < lines.length; index++) {
		if (isClosingFence(lines[index], marker)) {
			return index + 1;
		}
	}
	return lines.length;
};

const isClosingFence = (line: string, marker: string): boolean => {
	const match = CLOSING_FENCE.exec(line);
	if (match === null) {
		return false;
	}
	return match[1][0] === marker;
};

const consumeFrontmatter = (lines: readonly string[]): number => {
	if (lines[0].replace(/^﻿/, '').trim() !== '---') {
		return 0;
	}
	for (let index = 1; index < lines.length; index++) {
		const line = lines[index].trim();
		if (line === '---' || line === '...') {
			return index + 1;
		}
	}
	return 0;
};
