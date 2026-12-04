import { describe, expect, test } from 'bun:test';
import { buildBookStructure, deriveChapterDocnames, pageDepth } from './pdf-book';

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
	test('lists the 13 chapters in sidebar order', () => {
		const { chapters } = buildBookStructure({ lang: 'en', limit: null });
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
	});

	test('orders every body page and excludes the home and license pages', () => {
		const { pages } = buildBookStructure({ lang: 'en', limit: null });
		expect(pages).toHaveLength(2382);
		expect(pages[0].docname).toBe('notice/index');
		const docnames = new Set(pages.map((page) => page.docname));
		expect(docnames.has('index')).toBe(false);
		expect(docnames.has('about/thirdPartyLicenses')).toBe(false);
		expect(docnames.has('404')).toBe(false);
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
