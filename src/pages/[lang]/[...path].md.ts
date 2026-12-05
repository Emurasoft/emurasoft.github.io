import type { APIRoute } from 'astro';
import { assertRoutable, routeParam } from '../../lib/help-url';
import { LANGS, isLang } from '../../lib/langs';
import { renderHelpMarkdownFile } from '../../lib/markdown/representation';
import { getDocnames, helpPageFilePath } from '../../lib/site';

interface Props {
	docname: string;
}

interface StaticPath {
	params: { lang: string; path: string };
	props: Props;
}

export const getStaticPaths = (): StaticPath[] => {
	const paths: StaticPath[] = [];
	for (const lang of LANGS) {
		for (const docname of getDocnames(lang).list) {
			assertRoutable(lang, docname);
			paths.push({
				params: { lang, path: routeParam(docname) },
				props: { docname },
			});
		}
	}
	return paths;
};

export const GET: APIRoute = ({ params, props }) => {
	const { lang, path } = params;
	if (lang === undefined || !isLang(lang)) {
		throw new Error(`Unknown build language: ${lang}`);
	}
	if (path === undefined) {
		throw new Error('Missing Markdown docname');
	}
	const { docname } = props as Props;
	const markdown = renderHelpMarkdownFile(helpPageFilePath(lang, docname));
	return new Response(markdown, {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
};
