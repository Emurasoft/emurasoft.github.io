import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { markdownToHast } from 'satteri';
import type { PageHeading } from '../headings';
import { createHelpContext } from './context';
import { HELP_MARKDOWN_FEATURES, helpMdastPlugins } from './plugins';
import { transformHelpTree, type HelpHastTree, type HelpTransformResult } from './transform';

/** Render a Help page with the site's Markdown pipeline and collect headings. */
export async function renderHelpPage(source: string, fileURL: URL): Promise<HelpTransformResult> {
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
	return transformHelpTree(tree as unknown as HelpHastTree, context);
}

/** Render a Help page and return only its HTML. */
export async function renderHelpMarkdown(source: string, fileURL: URL): Promise<string> {
	const result = await renderHelpPage(source, fileURL);
	return result.html;
}

/**
 * Run the full pipeline so invalid content fails the build and collect the
 * page's headings. Astro's deferred content render logs plugin errors instead
 * of failing, so routes call this before `render(entry)`.
 */
export async function renderHelpPageFile(filePath: string): Promise<PageHeading[]> {
	const source = readFileSync(filePath, 'utf8');
	const result = await renderHelpPage(source, pathToFileURL(filePath));
	return result.headings;
}
