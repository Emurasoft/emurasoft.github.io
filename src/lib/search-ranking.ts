/**
 * The part of the Help a page belongs to, for ranking search results. The macro
 * and plug-in references are about 40% of the pages and repeat the words of the
 * features they control, so without this a query for a task ("compare two
 * files") finds the API pages first. Old release notes have the same effect.
 */
export const SEARCH_SECTIONS = ['guide', 'reference', 'archive'] as const;
export type SearchSection = (typeof SEARCH_SECTIONS)[number];

/** The name of the Pagefind filter that carries the section. */
export const SEARCH_SECTION_FILTER = 'section';

const SECTION_FACTORS: Record<SearchSection, number> = {
	guide: 1,
	reference: 0.4,
	archive: 0.4,
};

const SECTION_FOLDERS: Partial<Record<string, SearchSection>> = {
	macro: 'reference',
	plugin: 'reference',
	features: 'archive',
	history: 'archive',
};

/** The section of a page, from the top folder of its docname. */
export const searchSection = (docname: string): SearchSection => {
	return SECTION_FOLDERS[docname.split('/')[0]] ?? 'guide';
};

/**
 * Whether a query names something in code: `Editor_Compare`, `COMPARE_INFO`,
 * `document.selection`, `OpenFile`, or `Find()`. Its author wants the
 * reference, so the sections are not weighted.
 */
export const isCodeQuery = (query: string): boolean => {
	return query.split(/\s+/).some((word) => {
		return (
			/[A-Za-z0-9]_[A-Za-z0-9]|[A-Za-z]\.[A-Za-z]|\w\(|[a-z][A-Z]/.test(word) && !PRODUCT_NAMES.has(word.toLowerCase())
		);
	});
};

/** Names written like code that are not. */
const PRODUCT_NAMES = new Set([
	'emeditor',
	'macos',
	'javascript',
	'vbscript',
	'jscript',
	'openai',
	'deepseek',
	'typescript',
	'github',
]);

/** Merge the results of each section into one list, the best first. */
export const mergeSections = <T extends { score: number }>(
	sections: Record<SearchSection, readonly T[]>,
	query: string,
): T[] => {
	const weighted = !isCodeQuery(query);
	return SEARCH_SECTIONS.flatMap((section) => {
		const factor = weighted ? SECTION_FACTORS[section] : 1;
		return sections[section].map((result) => ({ result, score: result.score * factor }));
	})
		.toSorted((a, b) => b.score - a.score)
		.map(({ result }) => result);
};
