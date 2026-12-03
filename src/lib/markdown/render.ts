import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { markdownToHtml } from 'satteri';
import { HELP_MARKDOWN_FEATURES, helpHastPlugins, helpMdastPlugins } from './plugins';

/** Render a Help page with the site's Markdown pipeline. */
export async function renderHelpMarkdown(source: string, fileURL: URL): Promise<string> {
	const result = await markdownToHtml(source, {
		mdastPlugins: helpMdastPlugins,
		hastPlugins: helpHastPlugins,
		features: HELP_MARKDOWN_FEATURES,
		fileURL,
	});
	return result.html;
}

/**
 * Run the full pipeline so invalid content fails the build. Astro's deferred
 * content render logs plugin errors instead of failing, so routes call this
 * before `render(entry)`.
 */
export async function validateHelpPage(filePath: string): Promise<void> {
	const source = readFileSync(filePath, 'utf8');
	await renderHelpMarkdown(source, pathToFileURL(filePath));
}
