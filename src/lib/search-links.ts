import { servedUrl } from './help-url';
import type { Lang } from './langs';

/**
 * Map a Pagefind result URL from the website index to the page the Worker
 * serves. Pagefind keeps the indexed shape, with `index.html` stripped for
 * section pages and `.html` kept on leaf pages.
 */
export function webSearchHref(lang: Lang, rawUrl: string): string {
	return `/${lang}${servedUrl(rawUrl)}`;
}

/**
 * Map a Pagefind result URL to a file inside the offline Help tree. The
 * relative form is only correct because `search.html` sits at the language
 * root and results stay in that language; do not move the Search page.
 */
export function localSearchHref(rawUrl: string): string {
	return localFileFor(rawUrl.replace(/^\/+/, ''));
}

function localFileFor(path: string): string {
	if (path === '') {
		return 'index.html';
	}
	if (path.endsWith('/')) {
		return `${path}index.html`;
	}
	if (path.endsWith('.html')) {
		return path;
	}
	return `${path}.html`;
}
