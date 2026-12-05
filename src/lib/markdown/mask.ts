const markRange = (mask: Uint8Array, start: number, end: number): void => {
	mask.fill(1, start, end);
};

/** A fenced code block: the opening fence line through the closing fence line. */
export interface FencedBlock {
	/** Offset of the first character of the opening fence line. */
	start: number;
	/** Offset just past the closing fence line, or the source length when unclosed. */
	end: number;
}

const FENCE = /^ {0,3}(`{3,}|~{3,})/;

/** Find every fenced code block, including the opening and closing fences. */
export const findFencedBlocks = (source: string): FencedBlock[] => {
	const blocks: FencedBlock[] = [];
	let lineStart = 0;
	let open: { char: string; length: number; start: number } | null = null;
	for (const line of source.split('\n')) {
		const match = FENCE.exec(line);
		if (open === null) {
			if (match !== null) {
				open = { char: match[1][0], length: match[1].length, start: lineStart };
			}
		} else if (match !== null && match[1][0] === open.char && match[1].length >= open.length) {
			if (line.slice(match[0].length).trim() === '') {
				blocks.push({ start: open.start, end: lineStart + line.length });
				open = null;
			}
		}
		lineStart += line.length + 1;
	}
	if (open !== null) {
		blocks.push({ start: open.start, end: source.length });
	}
	return blocks;
};

/** Ignore everything inside a fenced code block, including the opening and closing fences. */
export const markFencedBlocks = (source: string, mask: Uint8Array): FencedBlock[] => {
	const blocks = findFencedBlocks(source);
	for (const block of blocks) {
		markRange(mask, block.start, block.end);
	}
	return blocks;
};

/** Ignore HTML comments, which may span lines. */
export const markHtmlComments = (source: string, mask: Uint8Array): void => {
	let index = 0;
	for (;;) {
		const start = source.indexOf('<!--', index);
		if (start === -1) {
			return;
		}
		const close = source.indexOf('-->', start + 4);
		let end = close + 3;
		if (close === -1) {
			end = source.length;
		}
		markRange(mask, start, end);
		index = end;
	}
};

/** Ignore inline code spans, pairing backtick runs of the same length on one line. */
export const markInlineCode = (source: string, mask: Uint8Array): void => {
	const pattern = /`+/g;
	let lineStart = 0;
	for (const line of source.split('\n')) {
		const runs: { start: number; length: number }[] = [];
		pattern.lastIndex = 0;
		let match: RegExpExecArray | null = pattern.exec(line);
		while (match !== null) {
			runs.push({ start: lineStart + match.index, length: match[0].length });
			match = pattern.exec(line);
		}
		let index = 0;
		while (index < runs.length) {
			const opener = runs[index];
			let closer = -1;
			for (let candidate = index + 1; candidate < runs.length; candidate++) {
				if (runs[candidate].length === opener.length) {
					closer = candidate;
					break;
				}
			}
			if (closer === -1) {
				index++;
				continue;
			}
			markRange(mask, opener.start, runs[closer].start + runs[closer].length);
			index = closer + 1;
		}
		lineStart += line.length + 1;
	}
};

export const buildLineStarts = (source: string): number[] => {
	const starts = [0];
	for (let index = 0; index < source.length; index++) {
		if (source[index] === '\n') {
			starts.push(index + 1);
		}
	}
	return starts;
};

export const locate = (starts: readonly number[], offset: number): { line: number; column: number } => {
	let low = 0;
	let high = starts.length - 1;
	while (low < high) {
		const middle = Math.ceil((low + high) / 2);
		if (starts[middle] <= offset) {
			low = middle;
		} else {
			high = middle - 1;
		}
	}
	return { line: low + 1, column: offset - starts[low] + 1 };
};

export const isEscaped = (source: string, index: number): boolean => {
	let backslashes = 0;
	for (let cursor = index - 1; cursor >= 0 && source[cursor] === '\\'; cursor--) {
		backslashes++;
	}
	return backslashes % 2 === 1;
};
