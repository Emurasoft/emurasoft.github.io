// Content negotiation for a page's Markdown representation. A page URL serves
// HTML to a browser and Markdown to an agent that asks for it, so the Worker
// has to rank the ranges in the `Accept` header. The grammar needed here is a
// comma list of media ranges, each with an optional `q` parameter, and a
// range's position in that list breaks a quality tie.

const HTML = 'text/html';
const MARKDOWN = 'text/markdown';
const DEFAULT_QUALITY = 1;

export type PageRepresentation = 'html' | 'markdown';

interface MediaRange {
	range: string;
	quality: number;
	/** Index in the comma list; a tie goes to the earlier range. */
	position: number;
}

/** A missing or malformed `q` counts as the default, because the client still asked for the range. */
const qualityOf = (element: string): number => {
	const match = /;\s*q\s*=\s*([^;,\s]+)/i.exec(element);
	if (match === null) {
		return DEFAULT_QUALITY;
	}
	const quality = Number.parseFloat(match[1]);
	if (Number.isNaN(quality)) {
		return DEFAULT_QUALITY;
	}
	// The header allows only 0..1, so a larger value is clamped.
	return Math.min(1, Math.max(0, quality));
};

const parseRanges = (accept: string): MediaRange[] => {
	const ranges: MediaRange[] = [];
	for (const [position, element] of accept.split(',').entries()) {
		const range = element.split(';')[0].trim().toLowerCase();
		if (range !== '') {
			ranges.push({ range, quality: qualityOf(element), position });
		}
	}
	return ranges;
};

/**
 * The range that decides a type's quality: an exact range beats a subtype
 * wildcard, which beats the any-type wildcard, and each takes the first
 * matching range so the header's order breaks a tie within one specificity.
 */
const matchFor = (ranges: MediaRange[], type: string): MediaRange | undefined => {
	const subtypeWildcard = `${type.slice(0, type.indexOf('/'))}/*`;
	return (
		ranges.find((range) => range.range === type) ??
		ranges.find((range) => range.range === subtypeWildcard) ??
		ranges.find((range) => range.range === '*/*')
	);
};

/**
 * Chooses the representation a page request should receive.
 *
 * Each representation takes the quality of the most specific media range that
 * matches it, so `q=0` on `text/html` refuses the page even when a wildcard
 * also matches. The higher quality wins; an equal quality goes to the range the
 * client listed first, and an equal position keeps HTML, so a header that names
 * neither type, such as a browser's or a wildcard-only request, still gets the
 * page. When neither representation is acceptable, HTML answers, because the
 * site never replies with 406.
 */
export const preferredRepresentation = (accept: string | null): PageRepresentation => {
	const ranges = parseRanges(accept ?? '');
	const html = matchFor(ranges, HTML);
	const markdown = matchFor(ranges, MARKDOWN);

	if (markdown === undefined || markdown.quality === 0) {
		return 'html';
	}
	if (html === undefined || html.quality === 0) {
		return 'markdown';
	}

	if (markdown.quality > html.quality) {
		return 'markdown';
	}
	if (markdown.quality === html.quality && markdown.position < html.position) {
		return 'markdown';
	}
	return 'html';
};
