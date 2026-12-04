import { HELP_ORIGIN } from './help-url';
import type { BreadcrumbTrail } from './nav';

export interface BreadcrumbListItem {
	'@type': 'ListItem';
	position: number;
	name: string;
	item: string;
}

export interface BreadcrumbListJsonLd {
	'@context': 'https://schema.org';
	'@type': 'BreadcrumbList';
	itemListElement: BreadcrumbListItem[];
}

/** The characters that cannot appear literally in a JSON-LD script element. */
const LINE_SEPARATOR = String.fromCharCode(0x2028);
const PARAGRAPH_SEPARATOR = String.fromCharCode(0x2029);

/**
 * The BreadcrumbList for the same trail that `Breadcrumbs.astro` renders, so
 * the structured data always agrees with the visible breadcrumb. `pageUrl` is
 * the page's canonical URL, keeping the last item in step with the canonical
 * link.
 */
export const breadcrumbListJsonLd = (trail: BreadcrumbTrail, pageUrl: string): BreadcrumbListJsonLd => {
	const items: BreadcrumbListItem[] = trail.parents.map((node, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: node.text,
		item: `${HELP_ORIGIN}${node.href}`,
	}));
	items.push({
		'@type': 'ListItem',
		position: items.length + 1,
		name: trail.current,
		item: pageUrl,
	});
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items,
	};
};

/**
 * Serialize a JSON-LD value for a `<script type="application/ld+json">` tag.
 * Escaping the characters that can end the script element or break an HTML
 * parser keeps a page title from injecting markup.
 */
export const serializeJsonLd = (value: unknown): string => {
	return JSON.stringify(value)
		.replaceAll('<', '\\u003c')
		.replaceAll('>', '\\u003e')
		.replaceAll('&', '\\u0026')
		.replaceAll(LINE_SEPARATOR, '\\u2028')
		.replaceAll(PARAGRAPH_SEPARATOR, '\\u2029');
};
