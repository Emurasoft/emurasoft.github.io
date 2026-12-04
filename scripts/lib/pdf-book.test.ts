import { describe, expect, test } from 'bun:test';
import {
	buildBookStructure,
	deriveChapterDocnames,
	formatCoverDate,
	pageDepth,
	type PageTarget,
	rewriteCrossPageLinks,
	rewritePageHtml,
} from './pdf-book';

const PAGE = { docname: 'notice/index', title: 'Notices', depth: 1, chapter: true, anchor: 'page-0001' };

const target = (anchor: string, ids: readonly string[]): PageTarget => {
	return { anchor, ids: new Set(ids) };
};

describe('deriveChapterDocnames', () => {
	test('demotes a top-level page reachable through a regular child', () => {
		const chapters = deriveChapterDocnames(['a', 'b', 'c'], (docname) => {
			if (docname === 'a') {
				return ['b'];
			}
			return [];
		});
		expect(chapters).toEqual(['a', 'c']);
	});

	test('keeps a leading-block entry that regular children do not reach', () => {
		const chapters = deriveChapterDocnames(['a', 'hoisted', 'b'], (docname) => {
			if (docname === 'a') {
				return ['b'];
			}
			return [];
		});
		expect(chapters).toEqual(['a', 'hoisted']);
	});

	test('walks nested descendants and stops on cycles', () => {
		const chapters = deriveChapterDocnames(['a', 'b', 'c'], (docname) => {
			if (docname === 'a') {
				return ['x'];
			}
			if (docname === 'x') {
				return ['y'];
			}
			if (docname === 'y') {
				return ['x'];
			}
			if (docname === 'b') {
				return ['c'];
			}
			return [];
		});
		expect(chapters).toEqual(['a', 'b']);
	});

	test('ignores external entries', () => {
		const chapters = deriveChapterDocnames([null, 'a'], () => []);
		expect(chapters).toEqual(['a']);
	});
});

describe('pageDepth', () => {
	const parents = new Map<string, string | null>([
		['chapter', 'index'],
		['section', 'chapter'],
		['page', 'section'],
		['deep', 'page'],
		['orphan', null],
	]);

	test('numbers chapters and nested pages from one', () => {
		expect(pageDepth(parents, 'chapter', true)).toBe(1);
		expect(pageDepth(parents, 'section', false)).toBe(2);
		expect(pageDepth(parents, 'page', false)).toBe(3);
		expect(pageDepth(parents, 'deep', false)).toBe(4);
	});

	test('treats an unreachable page as a top-level page', () => {
		expect(pageDepth(parents, 'orphan', false)).toBe(1);
	});

	test('rejects a page deeper than the layout supports', () => {
		const deepParents = new Map(parents);
		deepParents.set('deeper', 'deep');
		expect(() => pageDepth(deepParents, 'deeper', false)).toThrow('supports 1 to 4');
	});
});

describe('English book structure', () => {
	test('lists the 13 chapters in toctree order', () => {
		const { lang, pages, chapters } = buildBookStructure({ lang: 'en', limit: null });
		expect(lang).toBe('en');
		expect(chapters.map((chapter) => chapter.docname)).toEqual([
			'notice/index',
			'howto/index',
			'cmd/index',
			'dlg/index',
			'macro/index',
			'plugin/index',
			'purchase/index',
			'history/index',
			'support/registered_devices',
			'support/subscriptions',
			'support/index',
			'glossary/index',
			'about/index',
		]);
		expect(chapters.map((chapter) => chapter.title)).toEqual([
			'Notices',
			'How to ...',
			'Command Reference',
			'Dialog Boxes',
			'Macro Reference',
			'Plug-in Reference',
			'How to Purchase',
			'History',
			'Registered Devices page',
			'Stripe Subscriptions page',
			'Support',
			'Glossary',
			'About EmEditor Help',
		]);
		expect(chapters.every((chapter) => chapter.depth === 1)).toBe(true);

		// The printed chapter numbers come from the page order, so the TOC
		// order must follow it too.
		const positions = chapters.map((chapter) => pages.findIndex((page) => page.docname === chapter.docname));
		expect(positions).toEqual(positions.toSorted((left, right) => left - right));
	});

	test('orders every body page and excludes the home and license pages', () => {
		const { pages } = buildBookStructure({ lang: 'en', limit: null });
		expect(pages).toHaveLength(2382);
		expect(pages[0].docname).toBe('notice/index');
		const docnames = new Set(pages.map((page) => page.docname));
		expect(docnames.has('index')).toBe(false);
		expect(docnames.has('about/thirdPartyLicenses')).toBe(false);
		expect(docnames.has('404')).toBe(false);
		const supportPosition = pages.findIndex((page) => page.docname === 'support/index');
		expect(pages[supportPosition - 2]?.docname).toBe('support/registered_devices');
		expect(pages[supportPosition - 1]?.docname).toBe('support/subscriptions');
		expect(pages.map((page) => page.anchor)).toEqual(
			pages.map((_, position) => `page-${String(position + 1).padStart(4, '0')}`),
		);
	});

	test('derives depth and chapter flags from the toctree', () => {
		const { pages } = buildBookStructure({ lang: 'en', limit: null });
		const byDocname = new Map(pages.map((page) => [page.docname, page]));
		expect(byDocname.get('notice/index')?.chapter).toBe(true);
		expect(byDocname.get('notice/illegal_usage')?.depth).toBe(2);
		expect(byDocname.get('howto/file/file_commandline')?.depth).toBe(3);
		expect(byDocname.get('dlg/properties/general/indent/index')?.depth).toBe(4);
		expect(byDocname.get('support/registered_devices')?.chapter).toBe(true);
		expect(byDocname.get('notice/illegal_usage')?.chapter).toBe(false);
		expect(Math.max(...pages.map((page) => page.depth))).toBe(4);
	});

	test('truncates pages and keeps only the chapters that survive --limit', () => {
		const { pages, chapters } = buildBookStructure({ lang: 'en', limit: 5 });
		expect(pages).toHaveLength(5);
		expect(pages.map((page) => page.docname)).toEqual([
			'notice/index',
			'notice/illegal_usage',
			'notice/range',
			'howto/index',
			'howto/file/index',
		]);
		expect(pages.map((page) => page.anchor)).toEqual(['page-0001', 'page-0002', 'page-0003', 'page-0004', 'page-0005']);
		expect(chapters.map((chapter) => chapter.docname)).toEqual(['notice/index', 'howto/index']);
	});
});

describe('rewritePageHtml', () => {
	test('prefixes ids and retargets fragments', () => {
		const { html, ids } = rewritePageHtml(
			'<h1 id="notices">Notices</h1><a href="#notices">a</a><a href="#missing">b</a><a name="target"></a><a href="#target">c</a>',
			PAGE,
			'en',
		);
		expect(html).toContain('id="page-0001-notices"');
		expect(html).toContain('href="#page-0001-notices"');
		expect(html).toContain('href="#page-0001"');
		expect(html).toContain('id="page-0001-target"');
		expect(html).not.toContain('name="target"');
		expect(ids.has('notices')).toBe(true);
		expect(ids.has('target')).toBe(true);
	});

	test('makes images and static files relative to the book', () => {
		const { html, images, staticFiles } = rewritePageHtml(
			'<img src="/en/_images/foo.png" alt=""><img src="/en/_static/nav.js" alt=""><a href="/en/_images/foo.png">a</a><img src="https://example.com/a.png" alt="">',
			PAGE,
			'en',
		);
		expect(html).toContain('src="images/foo.png"');
		expect(html).toContain('src="_static/nav.js"');
		expect(html).toContain('href="images/foo.png"');
		expect(html).toContain('src="https://example.com/a.png"');
		expect(images).toEqual(['foo.png']);
		expect(staticFiles).toEqual(['nav.js']);
	});

	test('rewrites the assets of the book language', () => {
		const { html, images, staticFiles } = rewritePageHtml(
			'<img src="/zh-cn/_images/foo.png" alt=""><img src="/zh-cn/_static/nav.js" alt=""><img src="/en/_images/bar.png" alt="">',
			PAGE,
			'zh-cn',
		);
		expect(html).toContain('src="images/foo.png"');
		expect(html).toContain('src="_static/nav.js"');
		expect(html).toContain('src="/en/_images/bar.png"');
		expect(images).toEqual(['foo.png']);
		expect(staticFiles).toEqual(['nav.js']);
	});

	test('leaves external, protocol-relative, and mail links alone', () => {
		const source =
			'<a href="https://example.com/">a</a><a href="//example.com/">b</a><a href="mailto:help@example.com">c</a>';
		expect(rewritePageHtml(source, PAGE, 'en').html).toBe(source);
	});
});

describe('rewriteCrossPageLinks', () => {
	const targets = new Map<string, PageTarget>([
		['/en/notice/index', target('page-0001', ['notices', 'target'])],
		['/en/notice/range', target('page-0002', ['range'])],
	]);

	const rewrite = (source: string): string => {
		return rewriteCrossPageLinks(source, targets, 'en');
	};

	test('resolves cross-page fragments, page links, and unknown fragments', () => {
		expect(
			rewrite(
				'<a href="/en/notice/range#range">a</a><a href="/en/notice/index#missing">b</a><a href="/en/notice/index">c</a>',
			),
		).toBe('<a href="#page-0002-range">a</a><a href="#page-0001">b</a><a href="#page-0001">c</a>');
	});

	test('maps the language home to the table of contents', () => {
		expect(rewrite('<a href="/en/">home</a>')).toBe('<a href="#toc">home</a>');
	});

	test('sends reserved and omitted pages to the live site', () => {
		expect(rewrite('<a href="/en/search">a</a><a href="/en/genindex#x">b</a><a href="/en/404">c</a>')).toBe(
			'<a href="https://help.emeditor.com/en/search">a</a>' +
				'<a href="https://help.emeditor.com/en/genindex#x">b</a>' +
				'<a href="https://help.emeditor.com/en/404">c</a>',
		);
	});

	test('leaves non-Help links unchanged', () => {
		const source = '<a href="https://example.com/en/">a</a><a href="#local">b</a><a href="relative">c</a>';
		expect(rewrite(source)).toBe(source);
	});

	test('resolves links for the book language', () => {
		const jaTargets = new Map<string, PageTarget>([['/ja/notice/range', target('page-0002', ['range'])]]);
		expect(
			rewriteCrossPageLinks(
				'<a href="/ja/">a</a><a href="/ja/notice/range#range">b</a><a href="/ja/search">c</a>',
				jaTargets,
				'ja',
			),
		).toBe('<a href="#toc">a</a><a href="#page-0002-range">b</a><a href="https://help.emeditor.com/ja/search">c</a>');
	});
});

describe('formatCoverDate', () => {
	test('matches the short month format', () => {
		expect(formatCoverDate(new Date(2026, 10, 19), 'en')).toBe('Nov 19, 2026');
	});

	test('uses the language locale', () => {
		expect(formatCoverDate(new Date(2026, 10, 19), 'ja')).toBe('2026/11/19');
	});
});
