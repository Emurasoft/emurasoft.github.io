import type { HelpHastNode, HelpHastTree } from './markdown/transform';

const HEADING_TAG = /^h[1-6]$/;
/** Elements whose text is code or a listing rather than a description. */
const SKIPPED_TAGS = new Set(['pre', 'style', 'script', 'sup']);
const WIDE_CHARACTER = /[ᄀ-ᇿ⺀-鿿가-힯豈-﫿＀-｠]/;
/** Elements that end a word, although no space separates them in the tree. */
const BLOCK_TAGS = new Set(['p', 'li', 'ul', 'ol', 'blockquote']);
const SENTENCE_END = /[.!?](?=\s|$)|[。！？]/g;

/**
 * Search engines show about 160 Latin characters. A CJK character takes the
 * room of two.
 */
const MAX_WIDTH = 160;
/** A shorter text says too little alone, so the page title goes before it. */
const MIN_WIDTH = 60;

interface Section {
	level: number;
	paragraphs: string[];
	listItems: string[];
	links: string[];
}

/**
 * The text that describes a Help page: its introduction, or the Summary and
 * Description sections of a command page, which has no introduction. A page
 * without paragraphs is described by its steps, and a section page by the
 * names of the pages it links to. Returns an empty string when none exists.
 */
export const describeHelpTree = (tree: HelpHastTree): string => {
	const sections = splitSections(tree);
	const intro = sections.filter((section) => section.level <= 1);
	const body = sections.filter((section) => section.level > 1);
	const candidates = [
		intro.flatMap((section) => section.paragraphs),
		intro.flatMap((section) => section.listItems),
		body.slice(0, 2).flatMap((section) => section.paragraphs),
	];
	for (const candidate of candidates) {
		const text = joinUnique(candidate);
		if (text !== '') {
			return text;
		}
	}
	return [...new Set(sections.flatMap((section) => section.links))].join(', ');
};

/** The `<meta name="description">` text of a page. */
export const metaDescription = (title: string, text: string): string => {
	if (text === '') {
		return title;
	}
	if (textWidth(text) < MIN_WIDTH) {
		return truncate(`${title}: ${text}`);
	}
	return truncate(text);
};

const splitSections = (tree: HelpHastTree): Section[] => {
	let current: Section = { level: 0, paragraphs: [], listItems: [], links: [] };
	const sections = [current];
	for (const node of tree.children) {
		if (node.type === 'element' && HEADING_TAG.test(node.tagName ?? '')) {
			current = { level: Number((node.tagName ?? '').slice(1)), paragraphs: [], listItems: [], links: [] };
			sections.push(current);
			continue;
		}
		collect(node, current);
	}
	return sections;
};

const collect = (node: HelpHastNode, section: Section): void => {
	if (node.type === 'raw') {
		// A rendered toctree: one list item per line.
		if ((node.value ?? '').startsWith('<div class="toctree-wrapper')) {
			section.links.push(...(node.value ?? '').split('\n').map(rawText).filter(isNotEmpty));
		}
		return;
	}
	if (node.type !== 'element') {
		return;
	}
	if (node.tagName === 'p' || node.tagName === 'blockquote') {
		push(section.paragraphs, plainText(node));
		return;
	}
	if (node.tagName === 'ul' || node.tagName === 'ol') {
		const items = (node.children ?? []).filter((child) => child.tagName === 'li');
		if (items.length > 0 && items.every(isLinkOnly)) {
			section.links.push(...items.map(plainText).filter(isNotEmpty));
			return;
		}
		for (const item of items) {
			push(section.listItems, plainText(item));
		}
		return;
	}
	if (node.tagName === 'table') {
		collectLinks(node, section.links);
		return;
	}
	if (!SKIPPED_TAGS.has(node.tagName ?? '')) {
		for (const child of node.children ?? []) {
			collect(child, section);
		}
	}
};

const collectLinks = (node: HelpHastNode, links: string[]): void => {
	if (node.tagName === 'a') {
		push(links, plainText(node));
		return;
	}
	for (const child of node.children ?? []) {
		collectLinks(child, links);
	}
};

/** True for a list item that holds one link and no other text. */
const isLinkOnly = (item: HelpHastNode): boolean => {
	const links: string[] = [];
	collectLinks(item, links);
	return links.length === 1 && links[0] === plainText(item);
};

const push = (target: string[], text: string): void => {
	if (text !== '') {
		target.push(text);
	}
};

const isNotEmpty = (text: string): boolean => text !== '';

const plainText = (node: HelpHastNode): string => normalizeSpaces(nodeText(node));

const nodeText = (node: HelpHastNode): string => {
	if (node.type === 'text') {
		return node.value ?? '';
	}
	if (node.type === 'raw') {
		return rawText(node.value ?? '');
	}
	if (node.type !== 'element' || SKIPPED_TAGS.has(node.tagName ?? '')) {
		return '';
	}
	if (node.tagName === 'br') {
		return ' ';
	}
	if (node.tagName === 'img') {
		const alt = node.properties?.alt;
		if (typeof alt === 'string') {
			return alt;
		}
		return '';
	}
	const text = (node.children ?? []).map(nodeText).join('');
	if (BLOCK_TAGS.has(node.tagName ?? '')) {
		return ` ${text} `;
	}
	return text;
};

const rawText = (html: string): string => {
	return normalizeEntities(html.replaceAll(/<br\s*\/?>/gi, ' ').replaceAll(/<[^>]*>/g, ''));
};

const normalizeEntities = (text: string): string => {
	return text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');
};

const normalizeSpaces = (text: string): string => text.replaceAll(/\s+/g, ' ').trim();

/** Join texts, without one that repeats an earlier text or its beginning. */
const joinUnique = (texts: readonly string[]): string => {
	const out: string[] = [];
	for (const text of texts) {
		const repeated = out.findIndex((earlier) => text.startsWith(earlier) || earlier.startsWith(text));
		if (repeated === -1) {
			out.push(text);
		} else if (text.length > out[repeated].length) {
			out[repeated] = text;
		}
	}
	return out.join(' ');
};

const textWidth = (text: string): number => {
	let width = 0;
	for (const character of text) {
		width += WIDE_CHARACTER.test(character) ? 2 : 1;
	}
	return width;
};

/** Cut a long text after its last whole sentence, or else after a whole word. */
const truncate = (text: string): string => {
	if (textWidth(text) <= MAX_WIDTH) {
		return text;
	}
	let width = 0;
	let end = 0;
	for (const character of text) {
		width += WIDE_CHARACTER.test(character) ? 2 : 1;
		if (width >= MAX_WIDTH) {
			break;
		}
		end += character.length;
	}
	const head = text.slice(0, end);
	const sentenceEnd = [...head.matchAll(SENTENCE_END)].at(-1);
	if (sentenceEnd !== undefined) {
		const sentence = head.slice(0, sentenceEnd.index + 1);
		if (textWidth(sentence) >= MIN_WIDTH) {
			return sentence;
		}
	}
	const space = head.lastIndexOf(' ');
	// Text without spaces, such as Japanese, can be cut at any character.
	const cut = textWidth(head.slice(0, Math.max(space, 0))) >= MAX_WIDTH / 2 ? space : head.length;
	return `${head.slice(0, cut).replace(/[\s,、，:;(]+$/, '')}…`;
};
