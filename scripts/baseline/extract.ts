import { XMLParser } from 'fast-xml-parser';
import { NodeType, parse, type HTMLElement } from 'node-html-parser';
import {
	ORIGIN,
	type GeneratedFact,
	type GeneratedPageFact,
	type Heading,
	type Lang,
	type LocalizedFact,
	type NavEntry,
	type PageFact,
	type SidebarSample,
	type SitemapFact,
	type SitemapUrl,
	type TocEntry,
} from './types';
import { docnameFromOutput, isExternalHref, resolveToServedUrl, servedPath } from './served-url';
import { directChildren, firstChild, normalizeText, readSidebar, tagOf } from './nav';

export const parseHtml = (html: string): HTMLElement => {
	return parse(html, { comment: false });
};

/**
 * Return the outermost element that starts at `marker`, scanning by tag
 * balance. node-html-parser can mis-nest a whole page when an element inside
 * a table is unbalanced, so each content region is parsed on its own.
 */
export const sliceElement = (html: string, marker: string, tag = 'div'): string | null => {
	const start = html.indexOf(marker);
	if (start === -1) {
		return null;
	}
	const token = new RegExp(`<${tag}\\b[^>]*>|</${tag}>`, 'gi');
	token.lastIndex = start;
	let depth = 0;
	let match: RegExpExecArray | null;
	while ((match = token.exec(html)) !== null) {
		if (match[0].startsWith('</')) {
			depth -= 1;
			if (depth === 0) {
				return html.slice(start, token.lastIndex);
			}
		} else if (!match[0].endsWith('/>')) {
			depth += 1;
		}
	}
	return null;
};

export const parseElement = (html: string, marker: string, tag = 'div'): HTMLElement | null => {
	const fragment = sliceElement(html, marker, tag);
	if (fragment === null) {
		return null;
	}
	return parseHtml(fragment);
};

const nearestSectionId = (element: HTMLElement | null): string | null => {
	let node = element;
	while (node !== null) {
		if (tagOf(node) === 'SECTION') {
			const id = node.getAttribute('id');
			if (id !== undefined && id !== '') {
				return id;
			}
		}
		node = node.parentNode as HTMLElement | null;
	}
	return null;
};

const ownHeadingId = (heading: HTMLElement): string | null => {
	const id = heading.getAttribute('id');
	if (id === undefined || id === '') {
		return null;
	}
	return id;
};

export interface PageExtractOptions {
	/** Use the heading's own id when no enclosing section carries one. */
	headingIdFallback?: boolean;
	/** The opening tag of the content region. Defaults to the Sphinx markup. */
	contentMarker?: string;
	/** The tag that encloses the content region. Defaults to `div`. */
	contentTag?: string;
	/**
	 * Read the current link from this attribute on the sidebar element instead
	 * of from `li.current` inside the branch, whose markup the Astro layout
	 * draws at runtime instead of server-rendering.
	 */
	sidebarCurrentAttribute?: string;
}

const walkHeadings = (node: HTMLElement, out: HTMLElement[]): void => {
	for (const child of node.childNodes) {
		if (!('tagName' in child) || typeof child.tagName !== 'string') {
			continue;
		}
		const element = child as HTMLElement;
		const tag = element.tagName.toUpperCase();
		if (tag === 'H1' || tag === 'H2' || tag === 'H3') {
			out.push(element);
		}
		walkHeadings(element, out);
	}
};

const collectHeadings = (element: HTMLElement): HTMLElement[] => {
	const out: HTMLElement[] = [];
	walkHeadings(element, out);
	return out;
};

const headingText = (heading: HTMLElement): string => {
	return normalizeText(heading.text);
};

const flattenToc = (ul: HTMLElement, level: number, out: TocEntry[]): void => {
	for (const li of directChildren(ul, 'LI')) {
		const anchor = firstChild(li, 'A') ?? li.querySelector('a');
		if (anchor) {
			out.push({
				level,
				text: normalizeText(anchor.text),
				href: (anchor.getAttribute('href') ?? '').trim(),
			});
		}
		const childUl = firstChild(li, 'UL');
		if (childUl) {
			flattenToc(childUl, level + 1, out);
		}
	}
};

const plainTextNodes = (element: HTMLElement): string => {
	return element.childNodes
		.filter((node) => node.nodeType === NodeType.TEXT_NODE)
		.map((node) => node.text)
		.join(' ');
};

const readBreadcrumbs = (container: HTMLElement | null, outputFile: string): PageFact['breadcrumbs'] => {
	if (!container) {
		return null;
	}
	const paragraph = container.querySelector('p') ?? container;
	const anchors = paragraph.querySelectorAll('a');
	if (anchors.length === 0) {
		return null;
	}
	const parents = anchors.map((anchor) => {
		const href = (anchor.getAttribute('href') ?? '').trim();
		const served = resolveToServedUrl(outputFile, href);
		if (served === null) {
			throw new Error(`${outputFile}: breadcrumb link is not internal: ${href}`);
		}
		return { text: normalizeText(anchor.text), href: served };
	});
	const currentElement = paragraph.querySelector('[aria-current="page"]');
	let current = '';
	if (currentElement === null) {
		const rest = plainTextNodes(paragraph)
			.split('—')
			.map((part) => normalizeText(part))
			.filter((part) => part.length > 0);
		current = rest[rest.length - 1] ?? '';
	} else {
		current = normalizeText(currentElement.text);
	}
	return { parents, current };
};

const splitLabelAndTitle = (text: string): { label: string; title: string } => {
	const separator = text.indexOf(': ');
	if (separator === -1) {
		return { label: '', title: text };
	}
	return {
		label: text.slice(0, separator),
		title: text.slice(separator + 2),
	};
};

const readPrevNext = (container: HTMLElement | null, outputFile: string): PageFact['prevNext'] => {
	if (!container) {
		return null;
	}
	const paragraphs = container.querySelectorAll('p');
	if (paragraphs.length < 2) {
		throw new Error(`${outputFile}: incomplete next/previous block`);
	}
	const read = (index: number): { label: string; title: string; href: string } => {
		const anchor = paragraphs[index].querySelector('a');
		if (!anchor) {
			throw new Error(`${outputFile}: next/previous link without an anchor`);
		}
		const href = (anchor.getAttribute('href') ?? '').trim();
		const served = resolveToServedUrl(outputFile, href);
		if (served === null) {
			throw new Error(`${outputFile}: next/previous link is not internal: ${href}`);
		}
		const { label, title } = splitLabelAndTitle(normalizeText(anchor.text));
		return { label, title, href: served };
	};
	return { prev: read(0), next: read(1) };
};

const readImages = (body: HTMLElement, outputFile: string): PageFact['images'] => {
	return body.querySelectorAll('img').map((img) => {
		const raw = (img.getAttribute('src') ?? '').trim();
		const served = resolveToServedUrl(outputFile, raw);
		return { src: served ?? raw, alt: img.getAttribute('alt') ?? '' };
	});
};

const toctreeEntries = (ul: HTMLElement, outputFile: string): NavEntry[] => {
	return directChildren(ul, 'LI').map((li) => {
		const anchor = firstChild(li, 'A') ?? li.querySelector('a');
		const childUl = firstChild(li, 'UL');
		const children = childUl ? toctreeEntries(childUl, outputFile) : [];
		if (!anchor) {
			return {
				text: normalizeText(li.text),
				href: '',
				external: false,
				children,
			};
		}
		const href = (anchor.getAttribute('href') ?? '').trim();
		const entry: NavEntry = {
			text: normalizeText(anchor.text),
			href,
			external: false,
			children,
		};
		if (isExternalHref(href)) {
			entry.external = true;
			return entry;
		}
		const served = resolveToServedUrl(outputFile, href);
		if (served === null) {
			entry.external = true;
			return entry;
		}
		entry.href = served;
		return entry;
	});
};

const readVisibleToctrees = (body: HTMLElement, outputFile: string): NavEntry[] => {
	const entries: NavEntry[] = [];
	for (const wrapper of body.querySelectorAll('.toctree-wrapper')) {
		const ul = wrapper.querySelector('ul');
		if (!ul) {
			// A hidden toctree still renders an empty wrapper.
			continue;
		}
		entries.push(...toctreeEntries(ul, outputFile));
	}
	return entries;
};

const readSidebarSample = (
	sidebarElement: HTMLElement,
	outputFile: string,
	url: string,
	currentAttribute: string | undefined,
): SidebarSample => {
	const sample = readSidebar(sidebarElement, outputFile, url);
	if (currentAttribute === undefined) {
		return sample;
	}
	const sidebarRoot = sidebarElement.querySelector('.sphinxsidebar');
	if (sidebarRoot === null) {
		throw new Error(`${outputFile}: no sidebar element`);
	}
	const value = (sidebarRoot.getAttribute(currentAttribute) ?? '').trim();
	let current: string | null = value;
	if (value === '') {
		current = null;
	}
	return { ...sample, current };
};

export interface PageExtraction {
	fact: PageFact;
	sample: SidebarSample;
}

export const extractPage = (
	lang: Lang,
	outputFile: string,
	html: string,
	orphan: boolean,
	options: PageExtractOptions = {},
): PageExtraction => {
	const root = parseHtml(html);
	const docname = docnameFromOutput(outputFile);
	const url = `/${lang}/${servedPath(docname)}`;

	const htmlElement = root.querySelector('html');
	const htmlLang = htmlElement?.getAttribute('lang') ?? '';

	// The marker stops before `>`, so extra attributes (such as the search
	// index marker) do not hide the body element.
	const bodyMarker = options.contentMarker ?? '<div class="body" role="main"';
	const bodyTag = options.contentTag ?? 'div';
	const body = parseElement(html, bodyMarker, bodyTag);
	if (!body) {
		throw new Error(`${outputFile}: no content body`);
	}

	const headings: Heading[] = collectHeadings(body).map((heading) => {
		const level = Number(heading.tagName.toUpperCase().slice(1));
		const sectionId = nearestSectionId(heading);
		return {
			level: level as Heading['level'],
			text: headingText(heading),
			id: sectionId ?? (options.headingIdFallback === true ? ownHeadingId(heading) : null),
		};
	});

	const h1 = headings.find((heading) => heading.level === 1);
	if (!h1) {
		throw new Error(`${outputFile}: no H1`);
	}

	const titleElement = root.querySelector('title');
	const title = titleElement ? normalizeText(titleElement.text) : '';

	const descriptionElement = root.querySelector('meta[name="description"]');
	const description = descriptionElement ? normalizeText(descriptionElement.getAttribute('content') ?? '') : '';

	const canonicalElement = root.querySelector('link[rel="canonical"]');
	const canonical = canonicalElement ? (canonicalElement.getAttribute('href') ?? '').trim() : '';

	const pageToc = readPageToc(html);

	const footerElement = parseElement(html, '<div class="footer');
	const footer = footerElement ? normalizeText(footerElement.text) : '';

	const sidebarElement = parseElement(html, '<div class="sphinxsidebar');
	if (!sidebarElement) {
		throw new Error(`${outputFile}: no sidebar`);
	}
	const sample = readSidebarSample(sidebarElement, outputFile, url, options.sidebarCurrentAttribute);

	const fact: PageFact = {
		docname,
		sourcePath: `${lang}/${docname}.md`,
		outputFile,
		url,
		title,
		h1: h1.text,
		description,
		canonical,
		htmlLang,
		orphan,
		headings,
		pageToc,
		breadcrumbs: readBreadcrumbs(parseElement(html, '<div class="breadcrumbs'), outputFile),
		prevNext: readPrevNext(parseElement(html, '<div class="nextprevious'), outputFile),
		images: readImages(body, outputFile),
		visibleToctrees: readVisibleToctrees(body, outputFile),
		sidebar: { section: sample.sectionKey, current: sample.current },
		footer,
	};

	return { fact, sample };
};

const readPageToc = (html: string): TocEntry[] | null => {
	const pageTocElement = parseElement(html, '<div id="right_sidebar"')?.querySelector('.page_toc') ?? null;
	if (!pageTocElement) {
		return null;
	}
	const topUl = pageTocElement.querySelector('ul');
	if (!topUl) {
		return null;
	}
	const pageToc: TocEntry[] = [];
	flattenToc(topUl, 1, pageToc);
	return pageToc;
};

const arrayify = <T>(value: T | T[] | undefined | null): T[] => {
	if (value === undefined || value === null) {
		return [];
	}
	return Array.isArray(value) ? value : [value];
};

interface RawSitemapLink {
	'@_hreflang'?: string;
	'@_href'?: string;
}

interface RawSitemapEntry {
	loc?: string;
	lastmod?: string;
	link?: RawSitemapLink | RawSitemapLink[];
}

export const extractSitemap = (
	xml: string,
	docnames: Record<Lang, Set<string>>,
	generatedDocnames: Set<string>,
): SitemapFact => {
	const parser = new XMLParser({
		ignoreAttributes: false,
		attributeNamePrefix: '@_',
		removeNSPrefix: true,
		parseTagValue: false,
		trimValues: true,
	});
	const document = parser.parse(xml);
	const entries = arrayify(document?.urlset?.url);

	const urls: SitemapUrl[] = entries.map((entry: RawSitemapEntry) => {
		const loc = entry.loc ?? '';
		const lastmod = entry.lastmod ?? null;
		const alternates: Record<string, string> = {};
		for (const link of arrayify(entry.link)) {
			const hreflang = link['@_hreflang'];
			const href = link['@_href'];
			if (hreflang !== undefined && hreflang !== '' && href !== undefined && href !== '') {
				alternates[hreflang] = href;
			}
		}

		const existingAlternates: Record<string, string> = {};
		for (const [hreflang, href] of Object.entries(alternates)) {
			const lang = hreflang as Lang;
			const prefix = `${ORIGIN}/${hreflang}/`;
			if (!href.startsWith(prefix)) {
				continue;
			}
			let docname = href.slice(prefix.length);
			if (docname === '' || docname.endsWith('/')) {
				docname += 'index';
			}
			const exists = docnames[lang]?.has(docname) || generatedDocnames.has(docname);
			if (exists) {
				existingAlternates[hreflang] = href;
			}
		}

		return { loc, lastmod, alternates, existingAlternates };
	});

	urls.sort((a, b) => (a.loc < b.loc ? -1 : a.loc > b.loc ? 1 : 0));
	return { urls };
};

export const extractGeneratedPage = (html: string): GeneratedPageFact => {
	const root = parseHtml(html);
	const titleElement = root.querySelector('title');
	const canonicalElement = root.querySelector('link[rel="canonical"]');
	const htmlElement = root.querySelector('html');
	const robots = root.querySelector('meta[name="robots"]');
	const robotsContent = robots ? (robots.getAttribute('content') ?? '') : '';
	return {
		title: titleElement ? normalizeText(titleElement.text) : '',
		canonical: canonicalElement ? (canonicalElement.getAttribute('href') ?? '').trim() : '',
		htmlLang: htmlElement?.getAttribute('lang') ?? '',
		noindex: robotsContent.toLowerCase().includes('noindex'),
	};
};

export const extractGenerated = (searchHtml: string, genindexHtml: string): GeneratedFact => {
	return {
		search: extractGeneratedPage(searchHtml),
		genindex: extractGeneratedPage(genindexHtml),
	};
};

export const extractLocalized = (
	homeHtml: string,
	tutorialHtml: string,
	searchHtml: string,
	genindexHtml: string,
): LocalizedFact => {
	const home = parseHtml(homeHtml);
	const titleElement = home.querySelector('title');
	const title = titleElement ? normalizeText(titleElement.text) : '';
	const separator = / [—–] /;
	const match = separator.exec(title);
	if (match === null) {
		throw new Error(`home title has no title separator: ${title}`);
	}
	const titleSuffix = title.slice(match.index + match[0].length);
	const sidebar = home.querySelector('#searchbox input');
	const searchPlaceholder = sidebar?.getAttribute('placeholder') ?? '';
	const footer = parseElement(homeHtml, '<div class="footer');
	const homeFooterText = footer ? normalizeText(footer.text) : '';

	const tutorial = parseHtml(tutorialHtml);
	const prevNext = tutorial.querySelector('.nextprevious');
	if (!prevNext) {
		throw new Error('tutorial page has no next/previous block');
	}
	const links = prevNext.querySelectorAll('a');
	if (links.length < 2) {
		throw new Error('tutorial page has an incomplete next/previous block');
	}
	const previousTopicLabel = splitLabelAndTitle(normalizeText(links[0].text)).label;
	const nextTopicLabel = splitLabelAndTitle(normalizeText(links[1].text)).label;

	const searchTitle = extractGeneratedPage(searchHtml).title;
	const indexTitle = extractGeneratedPage(genindexHtml).title;

	return {
		titleSuffix,
		htmlLang: home.querySelector('html')?.getAttribute('lang') ?? '',
		homeFooterText,
		previousTopicLabel,
		nextTopicLabel,
		searchTitle,
		indexTitle,
		searchPlaceholder,
	};
};
