export interface EmptyAltImage {
	/** Index of the `!` in the source. */
	start: number;
	/** Index just past the image, after the closing `)` or `]`. */
	end: number;
	/** 1-based line number. */
	line: number;
	/** 1-based column of the `!`. */
	column: number;
	/** The image destination, or the reference label for reference-style images. */
	src: string;
	/** True when the image is immediately followed by a link: `![](x)[label](url)`. */
	decorative: boolean;
}

const markRange = (mask: Uint8Array, start: number, end: number): void => {
	const stop = Math.min(end, mask.length);
	for (let index = start; index < stop; index++) {
		mask[index] = 1;
	}
};

/** Ignore everything inside a fenced code block, including the opening and closing fences. */
const markFencedBlocks = (source: string, mask: Uint8Array): void => {
	const fence = /^ {0,3}(`{3,}|~{3,})/;
	let lineStart = 0;
	let open: { char: string; length: number; start: number } | null = null;
	for (const line of source.split('\n')) {
		const match = fence.exec(line);
		if (open === null) {
			if (match !== null) {
				open = { char: match[1][0], length: match[1].length, start: lineStart };
			}
		} else if (match !== null && match[1][0] === open.char && match[1].length >= open.length) {
			if (line.slice(match[0].length).trim() === '') {
				markRange(mask, open.start, lineStart + line.length);
				open = null;
			}
		}
		lineStart += line.length + 1;
	}
	if (open !== null) {
		markRange(mask, open.start, source.length);
	}
};

/** Ignore HTML comments, which may span lines. */
const markHtmlComments = (source: string, mask: Uint8Array): void => {
	let index = 0;
	for (;;) {
		const start = source.indexOf('<!--', index);
		if (start === -1) {
			return;
		}
		const close = source.indexOf('-->', start + 4);
		const end = close === -1 ? source.length : close + 3;
		markRange(mask, start, end);
		index = end;
	}
};

/** Ignore inline code spans, pairing backtick runs of the same length on one line. */
const markInlineCode = (source: string, mask: Uint8Array): void => {
	let lineStart = 0;
	for (const line of source.split('\n')) {
		const runs: { start: number; length: number }[] = [];
		const pattern = /`+/g;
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

const buildLineStarts = (source: string): number[] => {
	const starts = [0];
	for (let index = 0; index < source.length; index++) {
		if (source[index] === '\n') {
			starts.push(index + 1);
		}
	}
	return starts;
};

const locate = (starts: readonly number[], offset: number): { line: number; column: number } => {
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

const isEscaped = (source: string, index: number): boolean => {
	let backslashes = 0;
	for (let cursor = index - 1; cursor >= 0 && source[cursor] === '\\'; cursor--) {
		backslashes++;
	}
	return backslashes % 2 === 1;
};

/**
 * Find Markdown images whose alt is empty or whitespace-only. Images inside
 * fenced code blocks, inline code spans, and HTML comments are ignored.
 */
export const scanEmptyAltImages = (source: string): EmptyAltImage[] => {
	const mask = new Uint8Array(source.length);
	markFencedBlocks(source, mask);
	markHtmlComments(source, mask);
	markInlineCode(source, mask);
	const starts = buildLineStarts(source);
	const images: EmptyAltImage[] = [];
	const pattern = /!\[[ \t]*\]/g;
	let match: RegExpExecArray | null = pattern.exec(source);
	while (match !== null) {
		const start = match.index;
		if (mask[start] !== 1 && !isEscaped(source, start)) {
			const afterAlt = start + match[0].length;
			const next = source[afterAlt];
			if (next === '(') {
				const close = source.indexOf(')', afterAlt + 1);
				if (close !== -1) {
					const end = close + 1;
					const position = locate(starts, start);
					images.push({
						start,
						end,
						...position,
						src: source.slice(afterAlt + 1, close).trim(),
						decorative: source[end] === '[',
					});
				}
			} else if (next === '[') {
				const close = source.indexOf(']', afterAlt + 1);
				if (close !== -1) {
					const position = locate(starts, start);
					images.push({
						start,
						end: close + 1,
						...position,
						src: source.slice(afterAlt + 1, close).trim(),
						decorative: false,
					});
				}
			}
		}
		match = pattern.exec(source);
	}
	return images;
};
