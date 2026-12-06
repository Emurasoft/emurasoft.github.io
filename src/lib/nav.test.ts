import { describe, expect, test } from 'bun:test';
import type { ContentIndexItem } from './content-index';
import type { Lang } from './langs';
import {
	breadcrumbTrail,
	buildNav,
	buildToctreeTree,
	previousNext,
	showsPrevNext,
	sidebarState,
	type Nav,
} from './nav';
import type { ParsedToctrees, ToctreeBlock, ToctreeEntry } from './toctree';

const EN: Lang = 'en';

const entry = (target: string, text: string | null = null, external = false): ToctreeEntry => {
	return { text, target, external };
};

const block = (targets: string[], beforeFirstHeading = false): ToctreeBlock => {
	return { hidden: false, maxDepth: null, beforeFirstHeading, entries: targets.map((target) => entry(target)) };
};

const makeIndex = (titles: Record<string, string>): Map<string, ContentIndexItem> => {
	const index = new Map<string, ContentIndexItem>();
	for (const [docname, title] of Object.entries(titles)) {
		index.set(docname, { lang: EN, docname, title, sourcePath: `en/${docname}.md` });
	}
	return index;
};

const makePages = (definitions: Record<string, ToctreeBlock[]>): Map<string, ParsedToctrees> => {
	const pages = new Map<string, ParsedToctrees>();
	for (const [docname, blocks] of Object.entries(definitions)) {
		pages.set(docname, { blocks, hasLeadingBlock: blocks.some((item) => item.beforeFirstHeading) });
	}
	return pages;
};

const siteNav = (): Nav => {
	const index = makeIndex({
		index: 'Home',
		'notice/index': 'Notices',
		'notice/illegal_usage': 'Illegal Usage',
		'cmd/index': 'Command Reference',
		'cmd/csv/index': 'CSV category',
		'cmd/csv/align_center': 'Align Center command',
		'support/index': 'Support',
		'support/registered_devices': 'Registered Devices page',
		'support/subscriptions': 'Stripe Subscriptions page',
		leaf: 'Leaf',
		orphan: 'Orphan',
	});
	const pages = makePages({
		index: [block(['notice/index', 'cmd/index', 'support/index', 'leaf'])],
		'notice/index': [block(['illegal_usage'])],
		'cmd/index': [block(['csv/index'])],
		'cmd/csv/index': [block(['align_center'])],
		'support/index': [block(['registered_devices', 'subscriptions'], true)],
		'support/registered_devices': [],
		'support/subscriptions': [],
		leaf: [],
		orphan: [],
	});
	return buildNav(EN, index, pages);
};

describe('buildNav', () => {
	test('promotes a leading toctree before its parent', () => {
		const nav = siteNav();
		expect(nav.topLevel.map((node) => node.docname)).toEqual([
			'notice/index',
			'cmd/index',
			'support/registered_devices',
			'support/subscriptions',
			'support/index',
			'leaf',
		]);
	});

	test('builds one section branch per top-level page', () => {
		const nav = siteNav();
		expect(nav.sections['/en/cmd/'].map((node) => node.href)).toEqual(['/en/cmd/csv/']);
		expect(nav.sections['/en/notice/'].map((node) => node.href)).toEqual(['/en/notice/illegal_usage']);
		expect(nav.sections['/en/support/registered_devices']).toEqual([]);
	});

	test('uses the explicit title when one is given', () => {
		const index = makeIndex({ index: 'Home', child: 'Child title' });
		const pages = makePages({
			index: [
				{
					hidden: false,
					maxDepth: null,
					beforeFirstHeading: false,
					entries: [entry('child', 'Custom title')],
				},
			],
			child: [],
		});
		const nav = buildNav(EN, index, pages);
		expect(nav.topLevel[0].text).toBe('Custom title');
	});

	test('keeps external entries and skips them in the graph', () => {
		const index = makeIndex({ index: 'Home' });
		const pages = makePages({
			index: [
				{
					hidden: false,
					maxDepth: null,
					beforeFirstHeading: false,
					entries: [entry('https://example.com/', 'Example', true)],
				},
			],
		});
		const nav = buildNav(EN, index, pages);
		expect(nav.topLevel).toEqual([
			{
				text: 'Example',
				href: 'https://example.com/',
				external: true,
				docname: null,
			},
		]);
		expect(nav.parents.has('https://example.com/')).toBe(false);
	});

	test('throws on a missing toctree target', () => {
		const index = makeIndex({ index: 'Home' });
		const pages = makePages({ index: [block(['missing'])] });
		expect(() => buildNav(EN, index, pages)).toThrow('Missing toctree target "missing" in en/index.md');
	});

	test('uses first-visit parents and depth-first order', () => {
		const nav = siteNav();
		expect(nav.parents.get('cmd/csv/align_center')).toBe('cmd/csv/index');
		expect(nav.parents.get('support/registered_devices')).toBe('support/index');
		expect(nav.parents.get('orphan')).toBeUndefined();
		expect(nav.order).toEqual([
			'index',
			'notice/index',
			'notice/illegal_usage',
			'cmd/index',
			'cmd/csv/index',
			'cmd/csv/align_center',
			'support/index',
			'support/registered_devices',
			'support/subscriptions',
			'leaf',
		]);
	});
});

const toctreeTree = (
	entries: ToctreeEntry[],
	pages: Record<string, ToctreeBlock[]>,
	maxDepth: number | null,
): ReturnType<typeof buildToctreeTree> => {
	const index = makeIndex({
		'guide/menu': 'Menu',
		'guide/child': 'Child page',
		'guide/grandchild': 'Grandchild page',
	});
	return buildToctreeTree(EN, index, makePages(pages), 'guide/menu', entries, maxDepth);
};

describe('buildToctreeTree', () => {
	test('returns an empty tree for no entries', () => {
		expect(toctreeTree([], {}, null)).toEqual([]);
	});

	test('expands children recursively', () => {
		const items = toctreeTree(
			[entry('child')],
			{ 'guide/child': [block(['grandchild'])], 'guide/grandchild': [] },
			null,
		);
		expect(items.map((item) => item.node.docname)).toEqual(['guide/child']);
		expect(items[0].children.map((item) => item.node.docname)).toEqual(['guide/grandchild']);
	});

	test('stops at maxdepth', () => {
		const items = toctreeTree([entry('child')], { 'guide/child': [block(['grandchild'])] }, 1);
		expect(items[0].children).toEqual([]);
	});

	test('stops when a child links back to a visited page', () => {
		const items = toctreeTree([entry('child')], { 'guide/child': [block(['menu'])] }, 0);
		expect(items[0].children.map((item) => item.node.docname)).toEqual(['guide/menu']);
		expect(items[0].children[0].children).toEqual([]);
	});

	test('keeps external entries without children', () => {
		const items = toctreeTree([entry('https://example.com/', 'Example', true)], {}, null);
		expect(items[0].node.external).toBe(true);
		expect(items[0].children).toEqual([]);
	});
});

describe('sidebarState', () => {
	test('returns nulls for the home and an orphan', () => {
		const nav = siteNav();
		expect(sidebarState(nav, 'index')).toEqual({ section: null, current: null });
		expect(sidebarState(nav, 'orphan')).toEqual({ section: null, current: null });
	});

	test('marks a top-level page as its own section', () => {
		const nav = siteNav();
		expect(sidebarState(nav, 'support/index').section?.href).toBe('/en/support/');
		expect(sidebarState(nav, 'support/index').current).toBeNull();
		expect(sidebarState(nav, 'support/registered_devices').section?.href).toBe('/en/support/registered_devices');
		expect(sidebarState(nav, 'support/registered_devices').current).toBeNull();
	});

	test('marks the second-level page as current', () => {
		const nav = siteNav();
		expect(sidebarState(nav, 'cmd/csv/align_center').section?.href).toBe('/en/cmd/');
		expect(sidebarState(nav, 'cmd/csv/align_center').current?.href).toBe('/en/cmd/csv/');
		expect(sidebarState(nav, 'cmd/csv/index').current?.href).toBe('/en/cmd/csv/');
	});

	test('marks a direct child as its own current item', () => {
		const nav = siteNav();
		expect(sidebarState(nav, 'notice/illegal_usage').section?.href).toBe('/en/notice/');
		expect(sidebarState(nav, 'notice/illegal_usage').current?.href).toBe('/en/notice/illegal_usage');
	});
});

describe('breadcrumbTrail', () => {
	test('lists ancestors from the outermost page down', () => {
		const nav = siteNav();
		const index = makeIndex({
			'cmd/index': 'Command Reference',
			'cmd/csv/index': 'CSV category',
			'cmd/csv/align_center': 'Align Center command',
		});
		expect(breadcrumbTrail(nav, index, 'cmd/csv/align_center')).toEqual({
			parents: [
				{ text: 'Command Reference', href: '/en/cmd/', external: false, docname: 'cmd/index' },
				{ text: 'CSV category', href: '/en/cmd/csv/', external: false, docname: 'cmd/csv/index' },
			],
			current: 'Align Center command',
		});
	});

	test('returns null for top-level pages, the home, and orphans', () => {
		const nav = siteNav();
		const index = makeIndex({ 'cmd/index': 'Command Reference', leaf: 'Leaf', orphan: 'Orphan' });
		expect(breadcrumbTrail(nav, index, 'cmd/index')).toBeNull();
		expect(breadcrumbTrail(nav, index, 'leaf')).toBeNull();
		expect(breadcrumbTrail(nav, index, 'index')).toBeNull();
		expect(breadcrumbTrail(nav, index, 'orphan')).toBeNull();
	});
});

describe('showsPrevNext', () => {
	test('is true only for macro feature and tutorial content pages', () => {
		expect(showsPrevNext('macro/features/can_script_all')).toBe(true);
		expect(showsPrevNext('macro/tutorial/tutorial_text')).toBe(true);
		expect(showsPrevNext('macro/features/index')).toBe(false);
		expect(showsPrevNext('macro/tutorial/index')).toBe(false);
		expect(showsPrevNext('macro/features')).toBe(false);
		expect(showsPrevNext('cmd/csv/align_center')).toBe(false);
	});
});

const macroNav = (): { nav: Nav; index: Map<string, ContentIndexItem> } => {
	const index = makeIndex({
		index: 'Home',
		'macro/index': 'Macro Reference',
		'macro/features/index': 'Features',
		'macro/features/can_script_all': 'Can script all',
		'macro/tutorial/index': 'Tutorial',
		'macro/tutorial/tutorial_convert': 'Convert',
		'macro/auto_save_prop': 'Auto save prop',
	});
	const pages = makePages({
		index: [block(['macro/index'])],
		'macro/index': [block(['features/index', 'tutorial/index', 'auto_save_prop'])],
		'macro/features/index': [block(['can_script_all'])],
		'macro/features/can_script_all': [],
		'macro/tutorial/index': [block(['tutorial_convert'])],
		'macro/tutorial/tutorial_convert': [],
		'macro/auto_save_prop': [],
	});
	return { nav: buildNav(EN, index, pages), index };
};

describe('previousNext', () => {
	test('uses the global depth-first order including section pages', () => {
		const { nav, index } = macroNav();
		const links = previousNext(nav, index, 'macro/features/can_script_all');
		expect(links?.prev?.href).toBe('/en/macro/features/');
		expect(links?.next?.href).toBe('/en/macro/tutorial/');
		const end = previousNext(nav, index, 'macro/tutorial/tutorial_convert');
		expect(end?.prev?.href).toBe('/en/macro/tutorial/');
		expect(end?.next?.href).toBe('/en/macro/auto_save_prop');
	});

	test('returns null outside the macro feature and tutorial pages', () => {
		const { nav, index } = macroNav();
		expect(previousNext(nav, index, 'macro/features/index')).toBeNull();
		expect(previousNext(nav, index, 'macro/auto_save_prop')).toBeNull();
	});
});
