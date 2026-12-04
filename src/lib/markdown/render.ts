import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { markdownToHast } from 'satteri';
import { createHelpContext } from './context';
import { HELP_MARKDOWN_FEATURES, helpMdastPlugins } from './plugins';
import { transformHelpTree, type HelpHastTree, type HelpTransformResult } from './transform';

/** Render a Help page with the site's Markdown pipeline and collect headings. */
export const renderHelpPage = (source: string, fileURL: URL): HelpTransformResult => {
	const context = createHelpContext(fileURL);
	if (context === null) {
		throw new Error(`Help context is unavailable for ${fileURL.href}`);
	}
	const tree = markdownToHast(source, {
		mdastPlugins: helpMdastPlugins,
		features: HELP_MARKDOWN_FEATURES,
		fileURL,
		position: true,
	});
	const result = transformHelpTree(tree as unknown as HelpHastTree, context);
	return { html: ensureTrailingNewline(result.html), headings: result.headings };
};

// satteri's `markdownToHtml` ends the document with a newline; `hastToHtml`,
// which the custom pipeline uses, does not. Keeping the newline makes the
// route-rendered HTML identical to the HTML Astro's content renderer produced.
const ensureTrailingNewline = (html: string): string => {
	if (html === '' || html.endsWith('\n')) {
		return html;
	}
	return `${html}\n`;
};

/** Render a Help page and return only its HTML. */
export const renderHelpMarkdown = (source: string, fileURL: URL): string => {
	const result = renderHelpPage(source, fileURL);
	return result.html;
};

/**
 * Render a Help page's Markdown source file. Routes call this once per page so
 * invalid content fails the build and the page gets both its HTML and headings
 * from a single pass.
 */
export const renderHelpPageFile = (filePath: string): HelpTransformResult => {
	const source = readFileSync(filePath, 'utf8');
	return renderHelpPage(source, pathToFileURL(filePath));
};
