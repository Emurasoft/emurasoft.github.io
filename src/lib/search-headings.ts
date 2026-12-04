/**
 * Headings repeated on hundreds of command and macro pages. They say nothing
 * about the page topic, but Pagefind weights headings above body text, so a
 * query such as "macro" or "JavaScript" matches every command page through
 * the same heading. The heading's section body stays indexed.
 */
const BOILERPLATE_HEADINGS = new Set(['Macros', 'マクロ', '매크로', '宏', '巨集', '[JavaScript]', '[VBScript]']);

/**
 * All boilerplate headings are section labels below the page title. An h1 is
 * the page name even when it reads "Macros" (`howto/macro/index.md`), so a
 * matching h1 stays indexed.
 */
export const isBoilerplateSearchHeading = (text: string, level: number): boolean => {
	if (level < 2) {
		return false;
	}
	return BOILERPLATE_HEADINGS.has(text.trim());
};
