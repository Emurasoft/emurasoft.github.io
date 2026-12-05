/** The destination of an inline link or image, between its parentheses. */
export interface InlineDestination {
	/** Offset of the destination's first character. */
	start: number;
	/** Offset just past the destination's last character. */
	end: number;
}

const SPACE = /[ \t]/;

const skipSpaces = (source: string, start: number): number => {
	let index = start;
	while (index < source.length && SPACE.test(source[index])) {
		index++;
	}
	return index;
};

/**
 * Find the destination of the inline link or image whose closing `]` is at
 * `closeBracket`. Handles an angle-bracketed destination and an optional title.
 * Returns null when the parentheses do not form a complete inline link.
 */
export const findInlineDestination = (source: string, closeBracket: number): InlineDestination | null => {
	if (source[closeBracket] !== ']' || source[closeBracket + 1] !== '(') {
		return null;
	}
	let cursor = skipSpaces(source, closeBracket + 2);
	let start: number;
	let end: number;
	if (source[cursor] === '<') {
		const close = source.indexOf('>', cursor + 1);
		if (close === -1) {
			return null;
		}
		start = cursor + 1;
		end = close;
		cursor = close + 1;
	} else {
		start = cursor;
		while (cursor < source.length && !/[\s)]/.test(source[cursor])) {
			cursor++;
		}
		end = cursor;
	}
	cursor = skipSpaces(source, cursor);
	const title = source[cursor];
	if (title === '"' || title === "'" || title === '(') {
		let closer = title;
		if (title === '(') {
			closer = ')';
		}
		const close = source.indexOf(closer, cursor + 1);
		if (close === -1) {
			return null;
		}
		cursor = skipSpaces(source, close + 1);
	}
	if (source[cursor] !== ')') {
		return null;
	}
	return { start, end };
};
