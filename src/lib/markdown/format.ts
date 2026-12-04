import {
	buildLineStarts,
	findFencedBlocks,
	isEscaped,
	locate,
	markFencedBlocks,
	markHtmlComments,
	markInlineCode,
} from './mask';

export type MarkdownRule =
	| 'final-newline'
	| 'lone-cr'
	| 'trailing-space'
	| 'blank-lines'
	| 'leading-tab'
	| 'invisible-space'
	| 'link-extension'
	| 'table-pipes';

export interface MarkdownProblem {
	/** 1-based line number. */
	line: number;
	/** 1-based column of the first offending character. */
	column: number;
	rule: MarkdownRule;
	/** Stable, human-readable wording used by the CLI output. */
	detail: string;
}

const TRAILING_WHITESPACE = /[ \t 　]+$/;
const DELIMITER_ROW = /^[ \t]*\|?[ \t]*:?-+:?[ \t]*(\|[ \t]*:?-+:?[ \t]*)+\|?[ \t]*$/;

/** Line endings are normalized before scanning so offsets and line numbers are simple. */
const normalizeLineEndings = (source: string): string => {
	return source.replaceAll('\r\n', '\n').replaceAll('\r', '\n');
};

const invisibleSpaceDetail = (character: string): string | undefined => {
	if (character === ' ') {
		return 'U+00A0';
	}
	if (character === '　') {
		return 'U+3000';
	}
	if (character === '​') {
		return 'U+200B';
	}
	return undefined;
};

/** Report a carriage return that does not begin a CRLF pair. */
const scanLoneCr = (source: string): MarkdownProblem[] => {
	const problems: MarkdownProblem[] = [];
	let line = 1;
	let column = 1;
	for (let index = 0; index < source.length; index++) {
		const character = source[index];
		if (character === '\r') {
			if (source[index + 1] === '\n') {
				index++;
			} else {
				problems.push({ line, column, rule: 'lone-cr', detail: 'lone carriage return' });
			}
			line++;
			column = 1;
			continue;
		}
		if (character === '\n') {
			line++;
			column = 1;
			continue;
		}
		column++;
	}
	return problems;
};

/** Report a missing final newline or blank lines at the end of the file. */
const scanFinalNewline = (source: string): MarkdownProblem[] => {
	if (source === '') {
		return [];
	}
	const lines = normalizeLineEndings(source).split('\n');
	if (!source.endsWith('\n') && !source.endsWith('\r')) {
		const lastLine = lines[lines.length - 1];
		return [
			{
				line: lines.length,
				column: lastLine.length + 1,
				rule: 'final-newline',
				detail: 'missing final newline',
			},
		];
	}
	// The last element is the empty line after the final newline. Count the
	// blank lines before it; one is normal, more than one is not.
	let content = lines.length - 2;
	while (content >= 0 && lines[content].trim() === '') {
		content--;
	}
	const trailingBlanks = lines.length - 2 - content;
	if (content >= 0 && trailingBlanks > 0) {
		return [{ line: content + 2, column: 1, rule: 'final-newline', detail: 'trailing blank lines' }];
	}
	return [];
};

/** The masks and line lookups every per-line rule shares. */
interface ScanContext {
	mask: Uint8Array;
	starts: number[];
	lines: string[];
	inFence: (lineIndex: number) => boolean;
}

const createContext = (source: string): ScanContext => {
	const mask = new Uint8Array(source.length);
	markFencedBlocks(source, mask);
	markHtmlComments(source, mask);
	markInlineCode(source, mask);
	const fences = findFencedBlocks(source);
	const starts = buildLineStarts(source);
	const lines = source.split('\n');
	const inFence = (lineIndex: number): boolean => {
		const offset = starts[lineIndex];
		return fences.some((fence) => offset >= fence.start && offset < fence.end);
	};
	return { mask, starts, lines, inFence };
};

/** Whitespace, blank lines, indentation, and invisible characters. */
const scanLines = (context: ScanContext): MarkdownProblem[] => {
	const problems: MarkdownProblem[] = [];
	let blankRun = 0;
	for (const [index, line] of context.lines.entries()) {
		const fenced = context.inFence(index);
		const content = line.replace(TRAILING_WHITESPACE, '');
		if (content.length !== line.length) {
			const trailing = line.slice(content.length);
			const hardBreak = !fenced && trailing === '  ' && content !== '';
			if (!hardBreak) {
				problems.push({
					line: index + 1,
					column: content.length + 1,
					rule: 'trailing-space',
					detail: 'trailing space',
				});
			}
		}
		if (!fenced && line.startsWith('\t')) {
			problems.push({ line: index + 1, column: 1, rule: 'leading-tab', detail: 'leading tab' });
		}
		for (let column = 0; column < line.length; column++) {
			const detail = invisibleSpaceDetail(line[column]);
			if (detail !== undefined) {
				problems.push({ line: index + 1, column: column + 1, rule: 'invisible-space', detail });
			}
		}
		if (line.trim() === '' && !fenced) {
			blankRun++;
			if (blankRun === 2) {
				problems.push({ line: index + 1, column: 1, rule: 'blank-lines', detail: 'blank lines' });
			}
		} else {
			blankRun = 0;
		}
	}
	return problems;
};

/** Report a relative inline link destination whose path ends in lowercase `.md`. */
const scanLinkExtension = (source: string, context: ScanContext, closeBracket: number): MarkdownProblem | undefined => {
	if (context.mask[closeBracket] === 1 || isEscaped(source, closeBracket)) {
		return undefined;
	}
	let cursor = closeBracket + 2;
	while (cursor < source.length && (source[cursor] === ' ' || source[cursor] === '\t')) {
		cursor++;
	}
	let destinationStart: number;
	let destinationEnd: number;
	if (source[cursor] === '<') {
		const close = source.indexOf('>', cursor + 1);
		if (close === -1) {
			return undefined;
		}
		destinationStart = cursor + 1;
		destinationEnd = close;
		cursor = close + 1;
	} else {
		destinationStart = cursor;
		while (cursor < source.length && !/[\s)]/.test(source[cursor])) {
			cursor++;
		}
		destinationEnd = cursor;
	}
	while (cursor < source.length && (source[cursor] === ' ' || source[cursor] === '\t')) {
		cursor++;
	}
	if (source[cursor] !== ')') {
		return undefined;
	}
	const destination = source.slice(destinationStart, destinationEnd);
	if (destination.startsWith('#') || destination.startsWith('/') || destination.includes('://')) {
		return undefined;
	}
	if (destination.startsWith('mailto:') || destination.startsWith('tel:')) {
		return undefined;
	}
	const cut = destination.search(/[?#]/);
	const path = cut === -1 ? destination : destination.slice(0, cut);
	if (!path.endsWith('.md')) {
		return undefined;
	}
	const position = locate(context.starts, destinationStart);
	return { ...position, rule: 'link-extension', detail: 'markdown link extension' };
};

const scanLinks = (source: string, context: ScanContext): MarkdownProblem[] => {
	const problems: MarkdownProblem[] = [];
	const pattern = /\]\(/g;
	let match = pattern.exec(source);
	while (match !== null) {
		const problem = scanLinkExtension(source, context, match.index);
		if (problem !== undefined) {
			problems.push(problem);
		}
		match = pattern.exec(source);
	}
	return problems;
};

/**
 * Count the cells in a table row: one optional leading and trailing pipe are
 * ignored. Only an escaped pipe stays inside a cell; GFM splits cells at a pipe
 * inside an inline code span, so those pipes are separators too.
 */
const countCells = (line: string): number => {
	const text = line.replace(/[ \t]+$/, '');
	let start = text.length - text.trimStart().length;
	let end = text.length;
	if (text[start] === '|') {
		start++;
	}
	if (end > start && text[end - 1] === '|' && !isEscaped(text, end - 1)) {
		end--;
	}
	let cells = 1;
	for (let index = start; index < end; index++) {
		if (text[index] === '|' && !isEscaped(text, index)) {
			cells++;
		}
	}
	return cells;
};

/** Report table rows whose cell count differs from the header row. */
const scanTables = (context: ScanContext): MarkdownProblem[] => {
	const problems: MarkdownProblem[] = [];
	for (let index = 1; index < context.lines.length; index++) {
		if (context.inFence(index) || context.inFence(index - 1) || !DELIMITER_ROW.test(context.lines[index])) {
			continue;
		}
		if (!context.lines[index - 1].includes('|')) {
			continue;
		}
		const columns = countCells(context.lines[index - 1]);
		for (let row = index + 1; row < context.lines.length; row++) {
			if (context.inFence(row)) {
				break;
			}
			const line = context.lines[row];
			if (line.trim() === '' || !line.includes('|')) {
				break;
			}
			if (countCells(line) !== columns) {
				problems.push({
					line: row + 1,
					column: 1,
					rule: 'table-pipes',
					detail: 'inconsistent table columns',
				});
			}
		}
	}
	return problems;
};

/** Scan one Markdown source for every formatting rule. */
export const scanMarkdownFormat = (source: string): MarkdownProblem[] => {
	const normalized = normalizeLineEndings(source);
	const context = createContext(normalized);
	const problems = [
		...scanLoneCr(source),
		...scanFinalNewline(source),
		...scanLines(context),
		...scanLinks(normalized, context),
		...scanTables(context),
	];
	return problems.toSorted((left, right) => left.line - right.line || left.column - right.column);
};
