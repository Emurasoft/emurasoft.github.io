import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { parse } from 'node-html-parser';
import { parseSidebarNavSource } from '../../src/lib/sidebar-nav';
import {
	type OfflineContext,
	type OfflineProblem,
	THEME_SCRIPT_NAME,
	THEME_SCRIPT_SOURCE,
	chromeScript,
	flattenShikiBlocks,
	inlineSvgUrls,
	minifyPageHtml,
	minifySidebarNavSource,
	offlineTargetFor,
	relativeHref,
	rewriteCss,
	rewriteHtml,
	withinLanguage,
} from './offline';

const ALLOWLIST = new Set(['$2', '${2:url}', 'url']);

let root: string;
let ctx: OfflineContext;

const addFile = (file: string): void => {
	const path = join(root, file);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, '');
};

const rewriteLink = (href: string, source: string): { href: string; problems: OfflineProblem[] } => {
	const problems: OfflineProblem[] = [];
	const html = rewriteHtml(`<a href="${href}">link</a>`, source, ctx, problems);
	const anchor = parse(html).querySelector('a');
	if (anchor === null) {
		throw new Error('rewritten HTML lost its anchor');
	}
	return { href: anchor.getAttribute('href') ?? '', problems };
};

beforeAll(() => {
	root = mkdtempSync(join(tmpdir(), 'offline-test-'));
	for (const file of [
		'en/index.html',
		'en/cmd/index.html',
		'en/cmd/csv/align_center.html',
		'en/cmd/tools/all_commands.html',
		'en/search.html',
		'en/_images/picture.png',
		'en/_static/logo.svg',
		'_astro/x.css',
		'_astro/app.js',
		'_static/x.svg',
		'robots.txt',
	]) {
		addFile(file);
	}
	ctx = {
		distRoot: root,
		lang: 'en',
		allowlist: ALLOWLIST,
		chromeVariants: new Map(),
		chromeCache: new Map(),
	};
});

afterAll(() => {
	rmSync(root, { recursive: true, force: true });
});

describe('path helpers', () => {
	test('strips the language prefix', () => {
		expect(withinLanguage('en/cmd/index.html', 'en')).toBe('cmd/index.html');
		expect(withinLanguage('_astro/x.css', 'en')).toBe('_astro/x.css');
	});

	test('maps build files into the language folder', () => {
		expect(offlineTargetFor('en/cmd/index.html', 'en')).toBe('cmd/index.html');
		expect(offlineTargetFor('_astro/x.css', 'en')).toBe('_astro/x.css');
		expect(offlineTargetFor('_static/x.svg', 'en')).toBe('_static/x.svg');
		expect(offlineTargetFor('robots.txt', 'en')).toBeNull();
	});

	test('computes a path from one language file to another', () => {
		expect(relativeHref('index.html', 'cmd/index.html')).toBe('cmd/index.html');
		expect(relativeHref('cmd/csv/align_center.html', 'cmd/index.html')).toBe('../index.html');
		expect(relativeHref('cmd/csv/align_center.html', 'cmd/csv/align_center.html')).toBe('align_center.html');
	});
});

describe('minifyPageHtml', () => {
	test('removes optional quotes, whitespace, and end tags but keeps preformatted and script content', () => {
		const html = [
			'<html><head><title>T</title></head><body>',
			'<a href="x.html" title="a b">link</a>',
			'<p class="q">  x  </p>',
			'<pre class="shiki">  a\n    b</pre>',
			'<script>var x = 1;</script>',
			'</body></html>',
		].join('\n');
		const output = minifyPageHtml(html);
		expect(output).toContain('href=x.html');
		expect(output).not.toContain('href="x.html"');
		expect(output).toContain('title="a b"');
		expect(output).toContain('<p class=q>x');
		expect(output).not.toContain('</p>');
		expect(output).toContain('<pre class=shiki>  a\n    b</pre>');
		expect(output).toContain('<script>var x = 1;</script>');
		expect(output).not.toContain('</html>');
		expect(output.length).toBeLessThan(html.length);
	});

	test('keeps every URL in a shape node-html-parser can still read', () => {
		// The link validator used to parse the minified pages, so the minifier
		// must not drop or move a URL attribute even with optional end tags gone.
		const html = [
			'<html><head><link rel="stylesheet" href="_astro/x.css"></head><body>',
			'<p><a href="a.html">a</a></p>',
			'<ul><li><a href="b.html">b</a></li><li><img src="_images/c.png"></li></ul>',
			'<table><tr><td><a href="d.html">d</a></td></tr></table>',
			'<script src="_astro/app.js"></script>',
			'</body></html>',
		].join('');
		const root = parse(minifyPageHtml(html));
		const urls = [
			...root.querySelectorAll('link[href]').map((element) => element.getAttribute('href')),
			...root.querySelectorAll('a[href]').map((element) => element.getAttribute('href')),
			...root.querySelectorAll('img[src]').map((element) => element.getAttribute('src')),
			...root.querySelectorAll('script[src]').map((element) => element.getAttribute('src')),
		];
		expect(urls).toEqual(['_astro/x.css', 'a.html', 'b.html', 'd.html', '_images/c.png', '_astro/app.js']);
	});
});

describe('shared theme script', () => {
	test('replaces the inline bootstrap with the shared file', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			`<head><script>${THEME_SCRIPT_SOURCE}</script></head><body></body>`,
			'en/index.html',
			ctx,
			problems,
		);
		const script = parse(html).querySelector('head script');
		expect(script?.getAttribute('src')).toBe(`_astro/${THEME_SCRIPT_NAME}`);
		expect(script?.textContent).toBe('');
		expect(script?.getAttribute('defer')).toBeUndefined();
		expect(problems).toEqual([]);
	});

	test('links the shared file from a nested page', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			`<head><script>${THEME_SCRIPT_SOURCE}</script></head>`,
			'en/cmd/csv/align_center.html',
			ctx,
			problems,
		);
		expect(parse(html).querySelector('head script')?.getAttribute('src')).toBe(`../../_astro/${THEME_SCRIPT_NAME}`);
	});

	test('leaves other inline scripts alone', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml('<head><script>let x = 1;</script></head>', 'en/index.html', ctx, problems);
		const script = parse(html).querySelector('head script');
		expect(script?.getAttribute('src')).toBeUndefined();
		expect(script?.textContent).toBe('let x = 1;');
	});
});

describe('flattenShikiBlocks', () => {
	const PRE_STYLE =
		'background-color:light-dark(#fff, #24292e);--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;color:light-dark(#24292e, #e1e4e8);--shiki-light:#24292e;--shiki-dark:#e1e4e8';
	const TOKEN_STYLE = 'color:light-dark(#24292E, #E1E4E8);--shiki-light:#24292E;--shiki-dark:#E1E4E8';
	const page = [
		`<pre class="shiki shiki-themes github-light github-dark" style="${PRE_STYLE}" tabindex=0><code><span class=line>`,
		`<span style="${TOKEN_STYLE}">a</span>`,
		'<span style="color:red;font-weight:bold">b</span>',
		'</span>\n<span class=line>c</span></code></pre>',
	].join('');

	test('reduces a highlighted block to a plain code block', () => {
		const html = flattenShikiBlocks(page);
		expect(html).toBe('<pre><code>ab\nc</code></pre>');
		expect(html).not.toContain('<span');
		expect(html).not.toContain('shiki');
		expect(html).not.toContain('--shiki');
		expect(html).not.toContain('style=');
	});

	test('leaves a preformatted block without highlighting alone', () => {
		const plain = '<pre><code>x\ny</code></pre>';
		expect(flattenShikiBlocks(plain)).toBe(plain);
	});

	test('keeps escaped markup in the code text', () => {
		const html = flattenShikiBlocks('<pre class="shiki"><code><span class=line>&lt;span&gt;</span></code></pre>');
		expect(html).toBe('<pre><code>&lt;span&gt;</code></pre>');
	});

	test('is applied while rewriting a page', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(page, 'en/index.html', ctx, problems);
		expect(html).toContain('<pre><code>ab\nc</code></pre>');
		expect(problems).toEqual([]);
	});
});

describe('shared chrome', () => {
	const page = [
		'<body>',
		'<header id="top_nav"><a href="#main-content">Skip</a></header>',
		'<div id="sidebar"><section class="sphinxsidebarwrapper"><ul><li><a href="/en/cmd">Command</a></li></ul></section></div>',
		'<div class="content"><button id="show_right_sidebar" hidden>Show page contents</button><div id="right_sidebar"><div aria-label="Page contents"><div class="page_toc"></div></div></div></div>',
		'<div class="footer">Footer</div>',
		'</body>',
	].join('');

	test('moves the repeated blocks into script slots', () => {
		const problems: OfflineProblem[] = [];
		const chromeVariants = new Map<string, Map<string, string>>();
		const html = rewriteHtml(page, 'en/index.html', { ...ctx, chromeVariants }, problems);
		expect(html.match(/data-slot="[hnf]"/g)).toHaveLength(3);
		expect(html).not.toContain('<header');
		expect(html).not.toContain('<ul>');
		expect(html).not.toContain('right_sidebar');
		expect(html).not.toContain('page_toc');
		expect(html).not.toContain('Page contents');
		expect(html).not.toContain('Footer');
		expect(chromeVariants.get('h')?.size).toBe(1);
		expect([...(chromeVariants.get('n')?.values() ?? [])][0]).toContain('cmd/index.html');
		expect(chromeVariants.has('t')).toBe(false);
		expect([...(chromeVariants.get('f')?.values() ?? [])][0]).toContain('Footer');
		expect(problems).toEqual([]);
	});

	test('links the chrome script from a nested page', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(page, 'en/cmd/csv/align_center.html', { ...ctx, chromeVariants: new Map() }, problems);
		expect(html).toContain('src="../../_astro/chrome.js"');
	});

	test('the chrome script inserts the variant at the slot', () => {
		const script = chromeScript({ h: { abc: '<b>x</b>' } });
		expect(script).toContain('document.currentScript');
		expect(script).toContain('insertAdjacentHTML');
		expect(script).toContain('"abc":"<b>x</b>"');
	});
});

describe('rewriteHtml', () => {
	test('links a section page from a leaf page', () => {
		expect(rewriteLink('/en/cmd/', 'en/cmd/csv/align_center.html').href).toBe('../index.html');
	});

	test('links a section page from the language home', () => {
		expect(rewriteLink('/en/cmd/', 'en/index.html').href).toBe('cmd/index.html');
	});

	test('links a leaf page to another leaf page', () => {
		expect(rewriteLink('/en/cmd/tools/all_commands', 'en/cmd/csv/align_center.html').href).toBe(
			'../tools/all_commands.html',
		);
	});

	test('rewrites hashed assets to the language copy', () => {
		expect(rewriteLink('/_astro/x.css', 'en/cmd/csv/align_center.html').href).toBe('../../_astro/x.css');
		expect(rewriteLink('/_astro/x.css', 'en/index.html').href).toBe('_astro/x.css');
	});

	test('rewrites theme icons to the language copy', () => {
		expect(rewriteLink('/_static/x.svg', 'en/cmd/csv/align_center.html').href).toBe('../../_static/x.svg');
	});

	test('rewrites images inside the language', () => {
		expect(rewriteLink('/en/_images/picture.png', 'en/cmd/csv/align_center.html').href).toBe(
			'../../_images/picture.png',
		);
	});

	test('rewrites relative image and asset paths', () => {
		expect(rewriteLink('_static/logo.svg', 'en/index.html').href).toBe('_static/logo.svg');
	});

	test('keeps the query and fragment', () => {
		expect(rewriteLink('/en/cmd/?q=1#top', 'en/cmd/csv/align_center.html')).toEqual({
			href: '../index.html?q=1#top',
			problems: [],
		});
	});

	test('leaves external and placeholder URLs alone', () => {
		for (const href of [
			'https://example.com/x',
			'//example.com/x',
			'mailto:a@example.com',
			'data:text/plain,x',
			'#top',
			'$2',
		]) {
			expect(rewriteLink(href, 'en/index.html')).toEqual({ href, problems: [] });
		}
	});

	test('reports an unresolved target', () => {
		expect(rewriteLink('/en/missing', 'en/index.html').problems).toEqual([
			{ file: 'en/index.html', url: '/en/missing', reason: 'unresolved' },
		]);
	});

	test('reports a target that is not shipped', () => {
		expect(rewriteLink('/robots.txt', 'en/index.html').problems).toEqual([
			{ file: 'en/index.html', url: '/robots.txt', reason: 'unshipped' },
		]);
	});

	test('converts an external module script to a classic script', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml('<script type="module" src="/_astro/app.js"></script>', 'en/index.html', ctx, problems);
		const script = parse(html).querySelector('script');
		expect(script?.getAttribute('type')).toBeUndefined();
		expect(script?.getAttribute('defer')).toBe('');
		expect(script?.getAttribute('src')).toBe('_astro/app.js');
		expect(problems).toEqual([]);
	});

	test('reports an inline module script', () => {
		const problems: OfflineProblem[] = [];
		rewriteHtml('<script type="module">let x = 1;</script>', 'en/index.html', ctx, problems);
		expect(problems).toEqual([{ file: 'en/index.html', url: '', reason: 'inline-module' }]);
	});

	test('removes the head tags that point at the live site', () => {
		const problems: OfflineProblem[] = [];
		const head = [
			'<meta charset="utf-8">',
			'<meta name="viewport" content="width=device-width, initial-scale=1.0">',
			'<meta name="description" content="Page – EmEditor Help">',
			'<meta name="robots" content="noindex">',
			'<link rel="canonical" href="https://help.emeditor.com/en/index">',
			'<link rel="alternate" hreflang="en" href="https://help.emeditor.com/en/index">',
			'<link rel="alternate" hreflang="x-default" href="https://help.emeditor.com/en/index">',
			'<meta property="og:title" content="Page – EmEditor Help">',
			'<meta property="og:locale:alternate" content="ja_JP">',
			'<meta name="twitter:card" content="summary">',
			'<link rel="icon" href="/en/_static/logo.svg">',
			'<link rel="stylesheet" href="/_astro/x.css">',
			'<script type="application/ld+json">{"@type":"Thing"}</script>',
		].join('');
		const html = rewriteHtml(
			`<head>${head}</head><body><main data-pagefind-body data-pagefind-ignore="all"><p>x</p></main></body>`,
			'en/index.html',
			ctx,
			problems,
		);
		const root = parse(html);
		const metas = root.querySelectorAll('meta');
		expect(metas.some((meta) => (meta.getAttribute('property') ?? '').startsWith('og:'))).toBe(false);
		expect(metas.some((meta) => (meta.getAttribute('name') ?? '').startsWith('twitter:'))).toBe(false);
		const links = root.querySelectorAll('link');
		expect(links.some((link) => link.getAttribute('rel') === 'canonical')).toBe(false);
		expect(links.some((link) => link.getAttribute('rel') === 'alternate')).toBe(false);
		expect(root.querySelector('meta[name="description"]')).toBeNull();
		expect(root.querySelector('meta[name="robots"]')).toBeNull();
		expect(root.querySelector('script[type="application/ld+json"]')).toBeNull();
		const main = root.querySelector('main');
		expect(main?.getAttribute('data-pagefind-body')).toBeUndefined();
		expect(main?.getAttribute('data-pagefind-ignore')).toBeUndefined();
		expect(root.querySelector('link[rel="icon"]')?.getAttribute('href')).toBe('_static/logo.svg');
		expect(root.querySelector('link[rel="stylesheet"]')?.getAttribute('href')).toBe('_astro/x.css');
		expect(problems).toEqual([]);
	});

	test('removes the language dropdown', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			'<div id="languageDropdown"><a href="/en/">English</a></div><p>body</p>',
			'en/index.html',
			ctx,
			problems,
		);
		expect(parse(html).querySelector('#languageDropdown')).toBeNull();
		expect(parse(html).querySelector('p')?.textContent).toBe('body');
		expect(problems).toEqual([]);
	});

	test('removes the breadcrumb trail', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			[
				'<div class="breadcrumbs mx-auto w-full"><nav class="breadcrumb" aria-label="Breadcrumb"><ol>',
				'<li><a href="/en/cmd/">Command</a></li><li aria-hidden="true"></li>',
				'<li><span aria-current="page">Page</span></li>',
				'</ol></nav></div>',
				'<div class="documentwrapper"><main><h1>Page</h1></main></div>',
			].join(''),
			'en/cmd/csv/align_center.html',
			ctx,
			problems,
		);
		const root = parse(html);
		expect(root.querySelector('.breadcrumbs')).toBeNull();
		expect(root.querySelector('.breadcrumb')).toBeNull();
		expect(root.querySelector('main h1')?.textContent).toBe('Page');
		expect(problems).toEqual([]);
	});

	test('keeps a strong label inside an anchor whose minified href ends in a slash', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			'<p>See <a href=/en/cmd/><strong>Command</strong></a> page.</p>',
			'en/cmd/csv/align_center.html',
			ctx,
			problems,
		);
		const root = parse(html);
		const anchor = root.querySelector('p a');
		expect(anchor?.getAttribute('href')).toBe('../index.html');
		expect(anchor?.querySelector('strong')?.textContent).toBe('Command');
		expect(root.querySelector('p > strong')).toBeNull();
		expect(problems).toEqual([]);
	});

	test('keeps every child node inside an anchor whose minified href ends in a slash', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			'<p><a href=/en/cmd/><code>Command</code> and <strong>more</strong> text</a></p>',
			'en/cmd/csv/align_center.html',
			ctx,
			problems,
		);
		const root = parse(html);
		const anchor = root.querySelector('p a');
		expect(anchor?.getAttribute('href')).toBe('../index.html');
		expect(anchor?.querySelector('code')?.textContent).toBe('Command');
		expect(anchor?.querySelector('strong')?.textContent).toBe('more');
		expect(anchor?.textContent).toBe('Command and more text');
		expect(root.querySelector('p > code')).toBeNull();
		expect(root.querySelector('p > strong')).toBeNull();
		expect(problems).toEqual([]);
	});

	test('keeps and rewrites an image inside an anchor whose minified href ends in a slash', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			'<a href=/en/cmd/><img src=/en/_images/picture.png alt=Command></a>',
			'en/index.html',
			ctx,
			problems,
		);
		const root = parse(html);
		const anchor = root.querySelector('a');
		expect(anchor?.getAttribute('href')).toBe('cmd/index.html');
		expect(anchor?.querySelector('img')?.getAttribute('src')).toBe('_images/picture.png');
		expect(root.querySelector('a + img')).toBeNull();
		expect(problems).toEqual([]);
	});

	test('keeps an external trailing-slash href and its image label together', () => {
		const problems: OfflineProblem[] = [];
		const html = rewriteHtml(
			'<a href=https://www.emeditor.com/><img src=https://www.emeditor.com/logo.png alt=EmEditor></a>',
			'en/index.html',
			ctx,
			problems,
		);
		const root = parse(html);
		const anchor = root.querySelector('a');
		expect(anchor?.getAttribute('href')).toBe('https://www.emeditor.com/');
		expect(anchor?.querySelector('img')?.getAttribute('src')).toBe('https://www.emeditor.com/logo.png');
		expect(root.querySelector('a + img')).toBeNull();
		expect(problems).toEqual([]);
	});
});

describe('rewriteCss', () => {
	test('rewrites a root asset reference', () => {
		const problems: OfflineProblem[] = [];
		expect(rewriteCss('.a{background:url(/_static/x.svg)}', 'en/_astro/x.css', ctx, problems)).toBe(
			'.a{background:url(../_static/x.svg)}',
		);
		expect(problems).toEqual([]);
	});

	test('keeps quoted URLs and data URLs', () => {
		const problems: OfflineProblem[] = [];
		expect(rewriteCss('.a{background:url("/_static/x.svg")}', 'en/_astro/x.css', ctx, problems)).toBe(
			'.a{background:url("../_static/x.svg")}',
		);
		expect(rewriteCss('.b{background:url(data:image/png;base64,AAA)}', 'en/_astro/x.css', ctx, problems)).toBe(
			'.b{background:url(data:image/png;base64,AAA)}',
		);
		expect(problems).toEqual([]);
	});

	test('reports an unresolved CSS URL', () => {
		const problems: OfflineProblem[] = [];
		rewriteCss('.a{background:url(/_static/missing.svg)}', 'en/_astro/x.css', ctx, problems);
		expect(problems).toEqual([{ file: 'en/_astro/x.css', url: '/_static/missing.svg', reason: 'unresolved' }]);
	});

	test('inlines a local SVG so a mask image loads from file://', () => {
		const svg = '<svg></svg>';
		const svgPath = join(root, 'en', '_static', 'x.svg');
		mkdirSync(dirname(svgPath), { recursive: true });
		writeFileSync(svgPath, svg);
		const problems: OfflineProblem[] = [];
		const rewritten = rewriteCss('.a{mask-image:url(/_static/x.svg)}', 'en/_astro/x.css', ctx, problems);
		const inlined = inlineSvgUrls(rewritten, join(root, 'en', '_astro', 'x.css'));
		expect(inlined).toBe(`.a{mask-image:url("data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}")}`);
		expect(problems).toEqual([]);
	});

	test('leaves non-SVG and missing references alone when inlining', () => {
		const css = '.a{mask-image:url(../_images/picture.png)}.b{mask-image:url(../_static/missing.svg)}';
		expect(inlineSvgUrls(css, join(root, 'en', '_astro', 'x.css'))).toBe(css);
	});
});

describe('generated script minification', () => {
	test('minifies the sidebar runtime but keeps the payload parseable', () => {
		const source = [
			'window.__HELP_NAV={"/en/about/":[]};',
			'(function () {',
			'\tvar data = window.__HELP_NAV;',
			'\treturn data;',
			'})();',
			'',
		].join('\n');
		const minified = minifySidebarNavSource(source);
		expect(minified.startsWith('window.__HELP_NAV={"/en/about/":[]};\n')).toBe(true);
		expect(parseSidebarNavSource(minified)).toEqual({ '/en/about/': [] });
		expect(minified).not.toContain('\n\tvar');
		expect(minified.length).toBeLessThan(source.length);
	});

	test('rejects a sidebar source without a payload', () => {
		expect(() => minifySidebarNavSource('runtime only')).toThrow();
	});
});
