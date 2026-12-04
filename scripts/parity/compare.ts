import { TITLE_SEPARATOR } from '../../src/i18n/ui';
import { normalizeText } from '../baseline/nav';

/** The differences the baseline README declares deliberate, so parity skips them. */
export const DELIBERATE_EXCLUSIONS = [
	{ record: 'search page', fields: ['body'], reason: 'the interim message replaces the Sphinx search results' },
	{
		record: 'root page',
		fields: ['noindex', 'hasVisibleFallback'],
		reason: 'the root 404 adds noindex and the root adds a visible fallback link',
	},
	{ record: 'sitemap', fields: ['alternates'], reason: 'the raw hreflang map mixes in missing translations' },
	{ record: 'genindex page', fields: ['noindex'], reason: 'the empty index page is noindex until it has content' },
	{
		record: 'redirect',
		fields: ['targetRaw'],
		reason: 'the legacy target keeps a .html hop that the normal target removes',
	},
	{
		record: 'home page',
		fields: ['images'],
		reason: 'the logo image now has descriptive alt text where Sphinx repeated the file path',
	},
] as const;

export const isExcluded = (record: string, field: string): boolean => {
	return DELIBERATE_EXCLUSIONS.some((entry) => entry.record === record && entry.fields.some((name) => name === field));
};

const LAST_UPDATED_DATE_PATTERNS = [
	/\b[A-Z][a-z]{2} \d{1,2}, \d{4}\b/g,
	/\d{4}年\d{2}月\d{2}日/g,
	/\d{4}년 \d{2}월 \d{2}일/g,
	/\d{4} 年 \d{2} 月 \d{2} 日/g,
];

/**
 * Collapse whitespace, then stamp the copyright year and the last-updated date
 * so parity survives a rollover and the build's Git dates. The label and
 * punctuation stay comparable in every language.
 */
export const normalizeFooterText = (text: string): string => {
	let normalized = normalizeText(text).replaceAll(/\b\d{4}(?= Emurasoft)/g, 'YEAR');
	for (const pattern of LAST_UPDATED_DATE_PATTERNS) {
		normalized = normalized.replaceAll(pattern, 'DATE');
	}
	return normalized;
};

/** Map the frozen baseline's em dash to the en dash the site now uses in titles and descriptions. */
export const normalizeTitleSeparator = (text: string): string => {
	return text.replaceAll(' — ', TITLE_SEPARATOR);
};

/**
 * The baseline records the raster URLs the Sphinx build served. The site now
 * serves WebP under the same names, so an `_images` source is compared with
 * its raster extension replaced by `.webp`; any query or fragment is kept.
 * Sources without `/_images/` are left alone.
 */
const SERVED_RASTER_IMAGE = /(\/_images\/[^?#]*?)\.(?:png|jpe?g)(?=([?#]|$))/i;

export const normalizeImageSrc = (src: string): string => {
	return src.replace(SERVED_RASTER_IMAGE, '$1.webp');
};

export interface HeadingFact {
	level: number;
	text: string;
	id: string | null;
}

export interface TocFact {
	level: number;
	text: string;
	href: string;
}

/**
 * The baseline capture takes a heading's id from the `<section>` that encloses
 * it in the Sphinx HTML. Raw HTML in the content can confuse the capture's
 * parser, so the id may be missing (the section was lost) or may belong to an
 * earlier heading (the heading sits inside that heading's section). The page
 * TOC in the same record lists the real sections, so a listed heading's id is
 * read from its TOC anchor, while a heading the TOC does not list has no id of
 * its own and its id is not compared. Without a page TOC, only a missing id is
 * accepted from the built page.
 */
export const resolveHeadingIds = (
	expected: readonly HeadingFact[],
	actual: readonly HeadingFact[],
	pageToc: readonly TocFact[] | null,
): HeadingFact[] => {
	const resolved = expected.map((heading) => ({ ...heading }));
	if (pageToc === null) {
		for (let index = 0; index < resolved.length; index++) {
			const heading = resolved[index];
			if (heading.id === null) {
				heading.id = actual[index]?.id ?? null;
			}
		}
		return resolved;
	}
	let cursor = 0;
	for (let index = 0; index < resolved.length; index++) {
		const heading = resolved[index];
		const found = findTocEntry(pageToc, cursor, heading);
		if (found === -1) {
			if (heading.id === null || heading.level > 1) {
				heading.id = actual[index]?.id ?? null;
			}
			continue;
		}
		cursor = found + 1;
		if (heading.id !== null) {
			continue;
		}
		const href = pageToc[found].href;
		if (href.startsWith('#') && href.length > 1) {
			heading.id = href.slice(1);
			continue;
		}
		heading.id = actual[index]?.id ?? null;
	}
	return resolved;
};

const findTocEntry = (pageToc: readonly TocFact[], start: number, heading: HeadingFact): number => {
	for (let index = start; index < pageToc.length; index++) {
		const entry = pageToc[index];
		if (entry.level === heading.level && entry.text === heading.text) {
			return index;
		}
	}
	return -1;
};

export interface ParityProblem {
	where: string;
	field: string;
	expected: unknown;
	actual: unknown;
}

export const compareField = (
	problems: ParityProblem[],
	where: string,
	field: string,
	expected: unknown,
	actual: unknown,
): void => {
	if (JSON.stringify(expected) !== JSON.stringify(actual)) {
		problems.push({ where, field, expected, actual });
	}
};

export const formatProblem = (problem: ParityProblem): string => {
	return `check-parity: ${problem.where} ${problem.field}: expected ${JSON.stringify(problem.expected)}, got ${JSON.stringify(problem.actual)}`;
};
