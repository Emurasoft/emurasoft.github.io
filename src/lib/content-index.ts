import type { Lang } from './langs';
import { isLang } from './langs';

export interface ContentIndexSource {
	id: string;
	markdown: string;
	orphan: boolean;
}

export interface ContentIndexItem {
	lang: Lang;
	docname: string;
	title: string;
	orphan: boolean;
	sourcePath: string;
}

export interface ParsedEntryId {
	lang: Lang;
	docname: string;
}

const NON_BREAKING_SPACE = ' ';

export const parseEntryId = (id: string): ParsedEntryId => {
	const separator = id.indexOf('/');
	if (separator <= 0 || separator === id.length - 1) {
		throw new Error(`Invalid Help entry id: ${id}`);
	}
	const lang = id.slice(0, separator);
	const docname = id.slice(separator + 1);
	if (!isLang(lang)) {
		throw new Error(`Unknown Help language in entry id: ${id}`);
	}
	return { lang, docname };
};

export const extractTitle = (markdown: string, sourcePath?: string): string => {
	const heading = findFirstHeading(markdown);
	if (heading === null) {
		const location = sourcePath ?? 'Help page';
		throw new Error(`${location} has no level-1 heading`);
	}
	return normalizeHeading(heading);
};

export const buildContentIndex = (
	lang: Lang,
	sources: readonly ContentIndexSource[],
): Map<string, ContentIndexItem> => {
	const index = new Map<string, ContentIndexItem>();
	for (const source of sources) {
		const parsed = parseEntryId(source.id);
		if (parsed.lang !== lang) {
			throw new Error(`Entry ${source.id} is not in language ${lang}`);
		}
		if (index.has(parsed.docname)) {
			throw new Error(`Duplicate Help docname in ${lang}: ${parsed.docname}`);
		}
		const sourcePath = `${parsed.lang}/${parsed.docname}.md`;
		index.set(parsed.docname, {
			lang: parsed.lang,
			docname: parsed.docname,
			title: extractTitle(source.markdown, sourcePath),
			orphan: source.orphan,
			sourcePath,
		});
	}
	return index;
};

const findFirstHeading = (markdown: string): string | null => {
	const lines = markdown.split(/\r?\n/);
	let index = consumeFrontmatter(lines);
	let fenceMarker: string | null = null;
	for (; index < lines.length; index++) {
		const line = lines[index];
		const fence = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
		if (fence !== null) {
			const marker = fence[1][0];
			if (fenceMarker === null) {
				fenceMarker = marker;
			} else if (fenceMarker === marker) {
				fenceMarker = null;
			}
			continue;
		}
		if (fenceMarker !== null) {
			continue;
		}
		const heading = /^#\s+(.+)$/.exec(line);
		if (heading !== null) {
			return heading[1];
		}
	}
	return null;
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

const normalizeHeading = (text: string): string => {
	return unescapeMarkdown(decodeEntities(text))
		.replaceAll(NON_BREAKING_SPACE, ' ')
		.replaceAll('\t', ' ')
		.replaceAll(/ +/g, ' ')
		.trim();
};

const decodeEntities = (text: string): string => {
	return text
		.replaceAll(/&#x([0-9a-fA-F]+);/g, (_match: string, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
		.replaceAll(/&#([0-9]+);/g, (_match: string, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
		.replaceAll('&nbsp;', ' ')
		.replaceAll('&amp;', '&')
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&quot;', '"')
		.replaceAll('&#39;', "'");
};

const unescapeMarkdown = (text: string): string => {
	return text.replaceAll(/\\(.)/g, (match: string, character: string) =>
		isAsciiPunctuation(character) ? character : match,
	);
};

const isAsciiPunctuation = (character: string): boolean => {
	const code = character.charCodeAt(0);
	if (code < 33 || code > 126) {
		return false;
	}
	const isDigit = code >= 48 && code <= 57;
	const isUpper = code >= 65 && code <= 90;
	const isLower = code >= 97 && code <= 122;
	return !isDigit && !isUpper && !isLower;
};
