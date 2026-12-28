import { describe, expect, test } from 'bun:test';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
	buildBookStructure,
	copyStaticFiles,
	deriveChapterDocnames,
	formatCoverDate,
	isSafeAssetPath,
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
	test('lists the chapters in toctree order', () => {
		const { lang, pages, chapters } = buildBookStructure({ lang: 'en', limit: null });
		expect(lang).toBe('en');
		expect(chapters.length).toBeGreaterThan(0);
		expect(chapters[0].docname).toBe('notice/index');
		expect(chapters.every((chapter) => chapter.depth === 1)).toBe(true);

		// The printed chapter numbers come from the page order, so the TOC
		// order must follow it too.
		const positions = chapters.map((chapter) => pages.findIndex((page) => page.docname === chapter.docname));
		expect(positions).toEqual(positions.toSorted((left, right) => left - right));
	});

	test('orders every body page and excludes the home and license pages', () => {
		const { pages } = buildBookStructure({ lang: 'en', limit: null });
		expect(pages.length).toBeGreaterThan(0);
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
			'howto/first_steps/index',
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

	test('leaves unsafe asset URLs alone and does not record them', () => {
		const source =
			'<img src="/en/_images/../../secret.png" alt="">' +
			'<img src="/en/_static/../../secret.txt" alt="">' +
			'<a href="_static/../secret.txt">a</a>' +
			'<img src="/en/_static/%2e%2e/%2e%2e/secret.txt" alt="">';
		const { html, images, staticFiles } = rewritePageHtml(source, PAGE, 'en');
		expect(html).toBe(source);
		expect(images).toEqual([]);
		expect(staticFiles).toEqual([]);
	});

	test('rewrites nested static assets in the book language', () => {
		const { html, staticFiles } = rewritePageHtml('<img src="/en/_static/fonts/a.woff2" alt="">', PAGE, 'en');
		expect(html).toContain('src="_static/fonts/a.woff2"');
		expect(staticFiles).toEqual(['fonts/a.woff2']);
	});
});

describe('isSafeAssetPath', () => {
	test('accepts flat and nested relative paths', () => {
		expect(isSafeAssetPath('logo.svg')).toBe(true);
		expect(isSafeAssetPath('fonts/a.woff2')).toBe(true);
		expect(isSafeAssetPath('images/foo%20bar.png')).toBe(true);
	});

	test('rejects empty segments, traversal, separators, and encoded escapes', () => {
		for (const path of [
			'',
			'.',
			'..',
			'../x',
			'a/../../x',
			'/logo.svg',
			'a//b',
			'a\\b',
			'..\\x',
			'C:logo.svg',
			'a:b',
			'%2e%2e/x',
			'a/%2e%2e/b',
			'foo%2fbar',
			'a%00b',
			'%zz',
		]) {
			expect(isSafeAssetPath(path), path).toBe(false);
		}
	});
});

describe('copyStaticFiles', () => {
	test('copies safe files and ignores traversal and symlink escapes', () => {
		const base = mkdtempSync(join(tmpdir(), 'pdf-book-'));
		try {
			const sourceParent = join(base, 'source-parent');
			const destinationParent = join(base, 'destination-parent');
			const source = join(sourceParent, '_static');
			const destination = join(destinationParent, '_static');
			const outside = join(base, 'outside.txt');
			mkdirSync(join(source, 'fonts'), { recursive: true });
			mkdirSync(destination, { recursive: true });
			writeFileSync(join(source, 'fonts', 'a.woff2'), 'font');
			writeFileSync(join(sourceParent, 'secret.txt'), 'secret');
			writeFileSync(join(destinationParent, 'secret.txt'), 'original');
			writeFileSync(outside, 'outside');
			const files = ['../secret.txt', 'fonts/a.woff2'];
			const link = join(source, 'link.txt');
			let linked = false;
			try {
				symlinkSync(outside, link, 'file');
				files.push('link.txt');
				linked = true;
			} catch {
				// Creating symbolic links may require elevated privileges on Windows.
			}
			copyStaticFiles(source, destination, files);
			expect(readFileSync(join(destination, 'fonts', 'a.woff2'), 'utf8')).toBe('font');
			expect(readFileSync(join(destinationParent, 'secret.txt'), 'utf8')).toBe('original');
			expect(readFileSync(outside, 'utf8')).toBe('outside');
			if (linked) {
				expect(existsSync(join(destination, 'link.txt'))).toBe(false);
			}
		} finally {
			rmSync(base, { recursive: true, force: true });
		}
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
});
