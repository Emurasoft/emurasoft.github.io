import { describe, expect, test } from 'bun:test';
import type { ParsedToctrees } from '../toctree';
import type { HelpTransformContext } from './context';
import { hastTree, makeContext } from './test-helpers';
import { transformHelpTree } from './transform';

const render = (markdown: string, overrides: Partial<HelpTransformContext> = {}): string => {
	return transformHelpTree(hastTree(markdown), makeContext(overrides)).html;
};

describe('substitutions', () => {
	test('renders the pro and profree labels as superscripts', () => {
		const html = render('Pro {{pro}} and free {{profree}}.\n');
		expect(html).toContain('<sup title="EmEditor Professional only" class="cursor-help">[P]</sup>');
		expect(html).toContain('<sup title="EmEditor Professional and EmEditor Free" class="cursor-help">[PF]</sup>');
	});

	test('inserts the version', () => {
		expect(render('Version {{version}}.\n')).toContain('Version 26.4.1.');
	});

	test('leaves code alone', () => {
		const html = render('```text\n{{pro}}\n```\n');
		expect(html).toContain('{{pro}}');
		expect(html).not.toContain('<sup');
	});

	test('fails on an unknown substitution', () => {
		expect(() => render('Hello {{studio}}.\n')).toThrow('Unknown substitution "{{studio}}" in en/guide/page.md');
	});

	test('uses the substituted text for a heading ID', () => {
		expect(render('## Features {{pro}}\n')).toContain('<h2 id="features-p">');
	});
});

describe('links', () => {
	test('resolves internal links', () => {
		expect(render('[x](other)\n')).toContain('href="/en/guide/other"');
		expect(render('[x](other.md)\n')).toContain('href="/en/guide/other"');
		expect(render('[x](./)\n')).toContain('href="/en/guide/"');
	});

	test('keeps query and fragment', () => {
		expect(render('[x](other?q=1#part)\n')).toContain('href="/en/guide/other?q=1#part"');
	});

	test('leaves external, root-absolute, and fragment-only links alone', () => {
		expect(render('[x](https://example.com/a)\n')).toContain('href="https://example.com/a"');
		expect(render('[x](/en/notice/)\n')).toContain('href="/en/notice/"');
		expect(render('[x](#part)\n')).toContain('href="#part"');
	});

	test('fails on an unresolved link', () => {
		expect(() => render('[x](missing)\n')).toThrow('Unresolved internal link "missing" in en/guide/page.md');
	});

	test('keeps an allowlisted unresolved link as written', () => {
		const html = render('[x](missing)\n', { allowlist: new Set(['missing']) });
		expect(html).toContain('href="missing"');
	});
});

describe('images', () => {
	test('rewrites an internal image to the served images directory', () => {
		expect(render('![alt](../../images/foo.png)\n')).toContain('src="/en/_images/foo.png"');
	});

	test('keeps query and fragment', () => {
		expect(render('![alt](../../images/foo.png?v=1#part)\n')).toContain('src="/en/_images/foo.png?v=1#part"');
	});

	test('leaves external and root-absolute images alone', () => {
		expect(render('![alt](https://example.com/foo.png)\n')).toContain('src="https://example.com/foo.png"');
		expect(render('![alt](/en/_images/foo.png)\n')).toContain('src="/en/_images/foo.png"');
	});

	test('fails on a missing image', () => {
		expect(() => render('![alt](../../images/missing.png)\n', { imageExists: () => false })).toThrow(
			'Unresolved internal image "../../images/missing.png" in en/guide/page.md',
		);
	});

	test('keeps an allowlisted missing image as written', () => {
		const html = render('![alt](../../images/missing.png)\n', {
			imageExists: () => false,
			allowlist: new Set(['../../images/missing.png']),
		});
		expect(html).toContain('src="../../images/missing.png"');
	});
});

describe('headings', () => {
	test('assigns a base ID', () => {
		expect(render('# Hello World\n')).toContain('<h1 id="hello-world">');
	});

	test('falls back for a duplicate', () => {
		const html = render('# Same\n\n# Same\n');
		expect(html).toContain('<h1 id="same">');
		expect(html).toContain('<h1 id="id1">');
	});

	test('falls back for an empty heading', () => {
		expect(render('##\n')).toContain('<h2 id="id1">');
	});

	test('uses an equal adjacent target and emits an idN span', () => {
		const html = render('(foo)=\n## foo\n');
		expect(html).toContain('<span id="id1"></span><h2 id="foo">foo</h2>');
	});

	test('keeps a differing adjacent target as a span', () => {
		const html = render('(commandline_options)=\n## Options\n');
		expect(html).toContain('<span id="commandline-options"></span><h2 id="options">Options</h2>');
	});

	test('keeps a separated target at its own location', () => {
		const html = render('(fast-view-limitations)=\n\n## Limitations\n');
		expect(html).toContain('<span id="fast-view-limitations"></span>');
		expect(html).toContain('<h2 id="limitations">');
	});

	test('uses a separated target as the id when the heading text has none', () => {
		const html = render('(fast-view-limitations)=\n\n## 限制\n');
		expect(html).toContain('<span id="id1"></span><h2 id="fast-view-limitations">限制</h2>');
	});
});

describe('toctrees', () => {
	test('renders a visible toctree', () => {
		const html = render('# Page\n\n```{toctree}\n:maxdepth: 1\nother\n```\n');
		expect(html).toContain('<div class="toctree-wrapper compound">');
		expect(html).toContain(
			'<li class="toctree-l1"><a class="reference internal" href="/en/guide/other">guide/other</a></li>',
		);
	});

	test('removes a hidden toctree', () => {
		const html = render('```{toctree}\n:hidden:\nother\n```\n');
		expect(html).not.toContain('toctree-wrapper');
	});

	test('expands children up to maxdepth', () => {
		const pages = new Map<string, ParsedToctrees>([
			[
				'guide/parent',
				{
					blocks: [
						{
							hidden: false,
							maxDepth: 1,
							beforeFirstHeading: false,
							entries: [{ text: null, target: 'child', external: false }],
						},
					],
					hasLeadingBlock: false,
				},
			],
		]);
		const html = render('```{toctree}\n:maxdepth: 2\nparent\n```\n', { pages });
		expect(html).toContain(
			'<li class="toctree-l1"><a class="reference internal" href="/en/guide/parent">guide/parent</a>',
		);
		expect(html).toContain(
			'<li class="toctree-l2"><a class="reference internal" href="/en/guide/child">guide/child</a></li>',
		);
	});

	test('renders external entries', () => {
		const html = render('```{toctree}\n:maxdepth: 1\nSite <https://example.com>\n```\n');
		expect(html).toContain('<a class="reference external" href="https://example.com">Site</a>');
	});

	test('fails on a missing target', () => {
		expect(() => render('```{toctree}\nmissing\n```\n')).toThrow(
			'Missing toctree target "missing" in en/guide/page.md',
		);
	});

	test('fails on an unsupported option', () => {
		expect(() => render('```{toctree}\n:name: foo\nother\n```\n')).toThrow(
			'Unsupported toctree option ":name: foo" in en/guide/page.md',
		);
	});
});

describe('directives', () => {
	test('fails on an unsupported directive', () => {
		expect(() => render('```{code-block} js\nx\n```\n')).toThrow(
			'Unsupported directive "{code-block}" in en/guide/page.md',
		);
	});

	test('highlights ordinary code fences', () => {
		const html = render('```js\nconst x = 1;\n```\n');
		expect(html).toContain('class="shiki');
		expect(html).toContain('light-dark(');
		expect(html).not.toContain('<span class="highlight');
	});
});

describe('Markdown features', () => {
	test('renders GFM tables', () => {
		expect(render('| a | b |\n| - | - |\n| 1 | 2 |\n')).toContain('<table>');
	});

	test('keeps raw HTML', () => {
		expect(render('<div class="note">Hello</div>\n')).toContain('<div class="note">Hello</div>');
	});

	test('gives a raw image without alt the source URI as alt', () => {
		expect(render('<img src="_static/logo.svg" width="300">\n')).toContain(
			'<img alt="_static/logo.svg" src="_static/logo.svg" width="300">',
		);
	});

	test('keeps an explicit raw image alt', () => {
		expect(render('<img src="_static/logo.svg" alt="Logo">\n')).toContain('<img src="_static/logo.svg" alt="Logo">');
	});

	test('keeps straight quotes', () => {
		expect(render('"quoted"\n')).toContain('"quoted"');
	});

	test('linkifies a bare URL', () => {
		expect(render('Visit https://example.com now\n')).toContain(
			'<a href="https://example.com">https://example.com</a>',
		);
	});
});
