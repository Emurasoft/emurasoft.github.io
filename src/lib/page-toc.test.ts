import { describe, expect, test } from 'bun:test';
import type { PageHeading } from './headings';
import { buildPageToc, buildPageTocTree } from './page-toc';

const heading = (level: number, text: string, id: string): PageHeading => {
	return { level, text, id };
};

describe('buildPageToc', () => {
	test('uses # for the document title and #id for later headings', () => {
		const items = buildPageToc([heading(1, 'Page', 'page'), heading(2, 'Summary', 'summary')]);
		expect(items).toEqual([
			{ level: 1, text: 'Page', href: '#' },
			{ level: 2, text: 'Summary', href: '#summary' },
		]);
	});

	test('drops sections deeper than level 4', () => {
		const items = buildPageToc([
			heading(1, 'Page', 'page'),
			heading(2, 'Two', 'two'),
			heading(3, 'Three', 'three'),
			heading(4, 'Four', 'four'),
			heading(5, 'Five', 'five'),
			heading(6, 'Six', 'six'),
		]);
		expect(items.map((item) => item.text)).toEqual(['Page', 'Two', 'Three', 'Four']);
	});

	test('treats a skipped heading level as the next section level', () => {
		const items = buildPageToc([
			heading(1, 'Page', 'page'),
			heading(3, 'JavaScript', 'javascript'),
			heading(3, 'VBScript', 'vbscript'),
			heading(2, 'Version', 'version'),
		]);
		expect(items.map((item) => item.level)).toEqual([1, 2, 2, 2]);
	});

	test('collapses whitespace in heading text', () => {
		const items = buildPageToc([heading(1, 'Page', 'page'), heading(2, '  All \n Objects  ', 'all-objects')]);
		expect(items[1].text).toBe('All Objects');
	});

	test('preserves document order', () => {
		const items = buildPageToc([heading(1, 'A', 'a'), heading(3, 'B', 'b'), heading(2, 'C', 'c')]);
		expect(items.map((item) => item.text)).toEqual(['A', 'B', 'C']);
	});

	test('returns an empty list for no headings', () => {
		expect(buildPageToc([])).toEqual([]);
	});
});

describe('buildPageTocTree', () => {
	test('nests h2 and h3 under h1 and h4 under h3', () => {
		const tree = buildPageTocTree(
			buildPageToc([
				heading(1, 'Page', 'page'),
				heading(2, 'Summary', 'summary'),
				heading(3, 'Detail', 'detail'),
				heading(4, 'Deep', 'deep'),
			]),
		);
		expect(tree).toEqual([
			{
				level: 1,
				text: 'Page',
				href: '#',
				children: [
					{
						level: 2,
						text: 'Summary',
						href: '#summary',
						children: [
							{
								level: 3,
								text: 'Detail',
								href: '#detail',
								children: [{ level: 4, text: 'Deep', href: '#deep', children: [] }],
							},
						],
					},
				],
			},
		]);
	});

	test('keeps sibling headings under the same parent', () => {
		const tree = buildPageTocTree(
			buildPageToc([heading(1, 'Page', 'page'), heading(2, 'A', 'a'), heading(2, 'B', 'b')]),
		);
		expect(tree[0].children.map((node) => node.text)).toEqual(['A', 'B']);
		expect(tree[0].children[0].children).toEqual([]);
	});

	test('returns an empty list for no items', () => {
		expect(buildPageTocTree([])).toEqual([]);
	});
});
