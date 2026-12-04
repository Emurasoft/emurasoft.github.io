/**
 * Headings repeated on hundreds of command and macro pages. They say nothing
 * about the page topic, but Pagefind weights headings above body text, so a
 * query such as "macro" or "JavaScript" matches every command page through
 * the same heading. The heading's section body stays indexed.
 */
const BOILERPLATE_HEADINGS = new Set(['Macros', 'マクロ', '매크로', '宏', '巨集', '[JavaScript]', '[VBScript]']);

export const isBoilerplateSearchHeading = (text: string): boolean => {
	return BOILERPLATE_HEADINGS.has(text.trim());
};
