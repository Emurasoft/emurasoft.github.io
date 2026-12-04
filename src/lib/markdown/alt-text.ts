import { buildLineStarts, isEscaped, locate, markFencedBlocks, markHtmlComments, markInlineCode } from './mask';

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
