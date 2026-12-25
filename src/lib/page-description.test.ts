import { describe, expect, test } from 'bun:test';
import type { HelpHastNode } from './markdown/transform';
import { describeHelpTree, metaDescription } from './page-description';

const text = (value: string): HelpHastNode => ({ type: 'text', value });

const element = (tagName: string, ...children: (HelpHastNode | string)[]): HelpHastNode => ({
	type: 'element',
	tagName,
	children: children.map((child) => {
		if (typeof child === 'string') {
			return text(child);
		}
		return child;
	}),
});

const describeNodes = (...children: HelpHastNode[]): string => describeHelpTree({ type: 'root', children });

describe('describeHelpTree', () => {
	test('uses the introduction and leaves out later sections', () => {
		expect(
			describeNodes(
				element('h1', 'Find dialog box'),
				element('p', 'Appears when the ', element('a', element('strong', 'Find'), ' command'), ' is\nselected.'),
				element('h2', 'Find list box'),
				element('p', 'Enter a string.'),
			),
		).toBe('Appears when the Find command is selected.');
	});

	test('joins the Summary and Description of a command page', () => {
		expect(
			describeNodes(
				element('h1', 'New Text command'),
				element('h2', 'Summary'),
				element('p', 'Creates a file.'),
				element('h2', 'Description'),
				element('p', 'The file is untitled.'),
				element('h2', 'How to Run'),
				element('p', 'None'),
			),
		).toBe('Creates a file. The file is untitled.');
	});

	test('does not repeat a Description that begins with the Summary', () => {
		expect(
			describeNodes(
				element('h1', 'AI Toolbar command'),
				element('h2', 'Summary'),
				element('p', 'Shows the toolbar.'),
				element('h2', 'Description'),
				element('p', 'Shows the toolbar. It is hidden by default.'),
			),
		).toBe('Shows the toolbar. It is hidden by default.');
	});

	test('uses the steps of a page without paragraphs, with the names of its icons', () => {
		const icon: HelpHastNode = { type: 'element', tagName: 'img', properties: { alt: 'Properties' } };
		expect(
			describeNodes(
				element('h1', 'To Keep a Diary'),
				element('ol', element('li', 'Click ', icon, '.'), '\n', element('li', 'Check it.')),
			),
		).toBe('Click Properties. Check it.');
	});

	test('names the pages of a section page', () => {
		const toctree: HelpHastNode = {
			type: 'raw',
			value:
				'<div class="toctree-wrapper compound">\n<ul>\n<li><a href="/en/a">Cut &amp; Copy</a></li>\n<li><a href="/en/b">Paste</a></li>\n</ul>\n</div>',
		};
		expect(describeNodes(element('h1', 'Edit'), toctree)).toBe('Cut & Copy, Paste');
	});

	test('leaves out code, labels, and raw styles', () => {
		expect(
			describeNodes(
				element('h1', 'Page'),
				{ type: 'raw', value: '<style>pre { color: red; }</style>' },
				element('pre', element('code', 'x = 1;')),
				element('p', 'Runs a macro. ', element('sup', '[P]')),
			),
		).toBe('Runs a macro.');
	});

	test('is empty when a page has only a title', () => {
		expect(describeNodes(element('h1', 'Page'))).toBe('');
	});
});

describe('metaDescription', () => {
	test('puts the title before a short text', () => {
		expect(metaDescription('CR', 'see Carriage Return')).toBe('CR: see Carriage Return');
	});

	test('falls back to the title', () => {
		expect(metaDescription('Search – EmEditor Help', '')).toBe('Search – EmEditor Help');
	});

	test('cuts a long text after a whole sentence', () => {
		const sentence = `${'word '.repeat(19)}end.`;
		expect(metaDescription('Title', `${sentence} ${sentence}`)).toBe(sentence);
	});

	test('cuts a long sentence after a whole word', () => {
		const description = metaDescription('Title', 'word '.repeat(60).trim());
		expect(description).toMatch(/ word…$/);
		expect(description.length).toBeLessThanOrEqual(160);
	});

	test('counts a CJK character as two', () => {
		const description = metaDescription('題', '文'.repeat(100));
		expect(description).toBe(`${'文'.repeat(79)}…`);
	});
});
