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
		expect(render('![alt](../../images/foo.png)\n')).toContain(
			'<img src="/en/_images/foo.png" alt="alt" loading="lazy" width="16" height="16">',
		);
	});

	test('reserves the size from the injected reader', () => {
		const html = render('![alt](../../images/foo.png)\n', { imageSize: () => ({ width: 300, height: 100 }) });
		expect(html).toContain('src="/en/_images/foo.png" alt="alt" loading="lazy" width="300" height="100"');
	});

	test('keeps query and fragment', () => {
		const html = render('![alt](../../images/foo.png?v=1#part)\n', { imageSize: () => ({ width: 8, height: 9 }) });
		expect(html).toContain('src="/en/_images/foo.png?v=1#part"');
		expect(html).toContain('width="8" height="9"');
	});

	test('leaves external and root-absolute images alone', () => {
		expect(render('![alt](https://example.com/foo.png)\n')).toContain('src="https://example.com/foo.png"');
		expect(render('![alt](/en/_images/foo.png)\n')).toContain('src="/en/_images/foo.png"');
	});

	test('marks an external image lazy without dimensions', () => {
		const html = render('![alt](https://example.com/foo.png)\n');
		expect(html).toContain('loading="lazy"');
		expect(html).not.toContain('width=');
		expect(html).not.toContain('height=');
	});

	test('measures a root-absolute image in the page language', () => {
		const html = render('![alt](/en/_images/foo.png)\n', { imageSize: () => ({ width: 24, height: 24 }) });
		expect(html).toContain('loading="lazy" width="24" height="24"');
	});

	test('propagates an image size error', () => {
		expect(() =>
			render('![alt](../../images/foo.png)\n', {
				imageSize: () => {
					throw new Error('Cannot determine the dimensions of "en/_images/foo.png"');
				},
			}),
		).toThrow('Cannot determine the dimensions of "en/_images/foo.png"');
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

	test('drops an empty heading', () => {
		const html = render('##\n');
		expect(html).not.toContain('<h2');
		expect(html).not.toContain('id1');
	});

	test('drops a whitespace-only heading', () => {
		expect(render('##   \n')).not.toContain('<h2');
	});

	test('keeps the ID numbering of headings after a dropped one', () => {
		const html = render('##\n\n## Same\n\n## Same\n');
		expect(html).toContain('<h2 id="same">');
		expect(html).toContain('<h2 id="id2">');
		expect(html).not.toContain('id1');
	});

	test('drops an empty heading that carries a written ID', () => {
		const html = render('## {#foo}\n');
		expect(html).not.toContain('<h2');
		expect(html).not.toContain('foo');
	});

	test('keeps a heading that holds only an image', () => {
		const html = render('## ![](../../images/foo.png)\n', { imageSize: () => ({ width: 16, height: 16 }) });
		expect(html).toContain('<h2 id="id1">');
		expect(html).toContain('<img');
	});

	test('uses a written ID instead of the generated one', () => {
		const html = render('## Options {#commandline-options}\n');
		expect(html).toContain('<h2 id="commandline-options">Options</h2>');
	});

	test('uses a written ID for a non-ASCII heading', () => {
		const html = render('## 制限事項 {#fast-view-limitations}\n');
		expect(html).toContain('<h2 id="fast-view-limitations">制限事項</h2>');
		expect(html).not.toContain('id1');
	});

	test('keeps a substitution in a heading with a written ID', () => {
		const html = render('## Features {{pro}} {#features}\n');
		expect(html).toContain('<h2 id="features">');
		expect(html).toContain('[P]</sup>');
	});

	test('falls back for a duplicate written ID', () => {
		const html = render('## First {#dup}\n\n## Second {#dup}\n');
		expect(html).toContain('<h2 id="dup">First</h2>');
		expect(html).toContain('<h2 id="second">Second</h2>');
	});

	test('leaves braces in prose alone', () => {
		expect(render('Use {n} times.\n')).toContain('Use {n} times.');
	});
});

describe('search headings', () => {
	test('leaves a boilerplate heading out of the search index', () => {
		expect(render('## Macros\n\nBody.\n')).toContain('<h2 id="macros" data-pagefind-ignore="">Macros</h2>');
		expect(render('### \\[JavaScript\\]\n')).toContain('<h3 id="javascript" data-pagefind-ignore="">[JavaScript]</h3>');
		expect(render('### \\[VBScript\\]\n')).toContain('<h3 id="vbscript" data-pagefind-ignore="">[VBScript]</h3>');
	});

	test('leaves the localized Macros heading out of the search index', () => {
		for (const text of ['マクロ', '매크로', '宏', '巨集']) {
			expect(render(`## ${text}\n`)).toContain('data-pagefind-ignore');
		}
	});

	test('keeps an h1 that reads like a boilerplate label', () => {
		expect(render('# Macros\n')).toContain('<h1 id="macros">Macros</h1>');
		expect(render('# マクロ\n')).not.toContain('data-pagefind-ignore');
	});

	test('keeps a topical heading in the search index', () => {
		expect(render('## Summary\n')).toContain('<h2 id="summary">Summary</h2>');
	});
});

describe('toctrees', () => {
	test('renders a visible toctree', () => {
		const html = render('# Page\n\n```{toctree}\n:maxdepth: 1\nother\n```\n');
		expect(html).toContain('<div class="toctree-wrapper compound" data-pagefind-ignore>');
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

	test('marks a raw image lazy, gives it the source URI as alt, and keeps its dimensions', () => {
		expect(render('<img src="_static/logo.svg" width="300" height="109">\n')).toContain(
			'<img loading="lazy" alt="_static/logo.svg" src="_static/logo.svg" width="300" height="109">',
		);
	});

	test('keeps an explicit raw image alt', () => {
		expect(render('<img src="_static/logo.svg" alt="Logo" width="300" height="109">\n')).toContain(
			'<img loading="lazy" src="_static/logo.svg" alt="Logo" width="300" height="109">',
		);
	});

	test('ignores data- attributes that end with a known attribute name', () => {
		expect(render('<img src="_static/logo.svg" data-loading="x" width="300" height="109">\n')).toContain(
			'<img loading="lazy" alt="_static/logo.svg" src="_static/logo.svg" data-loading="x" width="300" height="109">',
		);
	});

	test('fails on a raw image without width and height', () => {
		expect(() => render('<img src="_static/logo.svg" width="300">\n')).toThrow(
			'Raw HTML image in en/guide/page.md must declare width and height',
		);
		expect(() => render('<img src="_static/logo.svg" alt="Logo">\n')).toThrow(
			'Raw HTML image in en/guide/page.md must declare width and height',
		);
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
