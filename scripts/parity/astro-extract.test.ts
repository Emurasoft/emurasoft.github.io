import { describe, expect, test } from 'bun:test';
import { renderRedirectPage, type LegacyRedirect } from '../../src/lib/legacy-redirects';
import { extractAstroRedirect, extractAstroRoot } from './astro-extract';

describe('extractAstroRedirect', () => {
	test('reads the target, language, title, and fallback link', () => {
		const redirect: LegacyRedirect = { lang: 'ja', source: '/ja/old.html', target: '/ja/new/', external: false };
		expect(extractAstroRedirect(renderRedirectPage(redirect))).toEqual({
			target: '/ja/new/',
			htmlLang: 'ja',
			noindex: true,
			title: 'リダイレクト中 — EmEditor ヘルプ',
			linkText: '続行',
		});
	});

	test('reads an English redirect', () => {
		const redirect: LegacyRedirect = { lang: 'en', source: '/en/old.html', target: '/en/new/', external: false };
		expect(extractAstroRedirect(renderRedirectPage(redirect))).toEqual({
			target: '/en/new/',
			htmlLang: 'en',
			noindex: true,
			title: 'Redirecting — EmEditor Help',
			linkText: 'Continue',
		});
	});
});

const INDEX_HTML = `<!doctype html>
<html lang="en">
	<head>
		<noscript><meta http-equiv="refresh" content="0;url=/en/"></noscript>
		<script type="module">const redirects = {"ja":"/ja/","zh":"/zh-cn/","zh-hant":"/zh-tw/"};const fallback = "/en/";window.location.replace(redirects[window.navigator.language] ?? fallback);</script>
	</head>
	<body></body>
</html>
`;

const NOT_FOUND_HTML = `<!doctype html>
<html lang="en">
	<head>
		<title>404 page not found — EmEditor Help</title>
		<link rel="canonical" href="https://help.emeditor.com/404">
		<meta name="robots" content="noindex">
	</head>
	<body></body>
</html>
`;

describe('extractAstroRoot', () => {
	test('reads the language map, noscript refresh, default, and 404 facts', () => {
		expect(extractAstroRoot(INDEX_HTML, NOT_FOUND_HTML)).toEqual({
			noscriptRefresh: '/en/',
			languageMap: { ja: '/ja/', zh: '/zh-cn/', 'zh-hant': '/zh-tw/' },
			defaultLanguage: 'en',
			root404: {
				title: '404 page not found — EmEditor Help',
				canonical: 'https://help.emeditor.com/404',
				htmlLang: 'en',
				noindex: true,
			},
		});
	});

	test('fails when the root page has no language map', () => {
		expect(() => extractAstroRoot('<html><body></body></html>', NOT_FOUND_HTML)).toThrow(
			'index.html: no noscript refresh',
		);
	});
});
