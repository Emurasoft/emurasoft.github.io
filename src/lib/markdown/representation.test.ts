import { afterAll, describe, expect, test } from 'bun:test';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import type { ContentIndexItem } from '../content-index';
import type { HelpTransformContext } from './context';
import type { ParsedToctrees } from '../toctree';
import { parseToctrees } from '../toctree';
import { makeContext } from './test-helpers';
import { renderHelpMarkdown } from './representation';

const PAGE_DIRECTORY = resolve(process.cwd(), 'src/content/help/en/guide');
const PAGE_FILE = join(PAGE_DIRECTORY, 'page.md');

const item = (docname: string, title = docname): ContentIndexItem => ({
	lang: 'en',
	docname,
	title,
	sourcePath: `en/${docname}.md`,
});

const makeIndex = (entries: [string, string][]): Map<string, ContentIndexItem> => {
	const index = new Map<string, ContentIndexItem>();
	const docnames: [string, string][] = [['index', 'Home'], ['guide/page', 'Page'], ...entries];
	for (const [docname, title] of docnames) {
		index.set(docname, item(docname, title));
	}
	return index;
};

const makePages = (sources: [string, string][]): Map<string, ParsedToctrees> => {
	const pages = new Map<string, ParsedToctrees>();
	for (const [docname, source] of sources) {
		pages.set(docname, parseToctrees(source, `en/${docname}.md`));
	}
	return pages;
};

const render = (
	source: string,
	options: {
		index?: [string, string][];
		pages?: [string, string][];
		allowlist?: string[];
		imageExists?: (basename: string) => boolean;
		docname?: string;
		filePath?: string;
	} = {},
): string => {
	const docname = options.docname ?? 'guide/page';
	const context: HelpTransformContext = makeContext({
		page: { lang: 'en', docname, sourcePath: `en/${docname}.md` },
		index: makeIndex(options.index ?? []),
		pages: makePages(options.pages ?? []),
		allowlist: new Set(options.allowlist ?? []),
		imageExists: options.imageExists ?? (() => true),
	});
	return renderHelpMarkdown({ source, context, filePath: options.filePath ?? PAGE_FILE });
};

describe('renderHelpMarkdown links', () => {
	test('rewrites an extensionless link to the served URL', () => {
		expect(render('See [the other page](other).\n', { index: [['guide/other', 'Other']] })).toBe(
			'See [the other page](/en/guide/other).\n',
		);
	});

	test('keeps a query and a fragment', () => {
		expect(render('[other](other?view=all#top)\n', { index: [['guide/other', 'Other']] })).toBe(
			'[other](/en/guide/other?view=all#top)\n',
		);
	});

	test('leaves a root-absolute, anchor, and external link alone', () => {
		const source = '[a](/en/cmd) [b](#top) [c](https://example.com/)\n';
		expect(render(source)).toBe(source);
	});

	test('keeps an allowlisted unresolved link as written', () => {
		expect(render('[missing](../missing)\n', { allowlist: ['../missing'] })).toBe('[missing](../missing)\n');
	});

	test('throws on an unresolved link', () => {
		expect(() => render('[missing](../missing)\n')).toThrow(
			'Unresolved internal link "../missing" in en/guide/page.md',
		);
	});

	test('does not rewrite a link inside inline code or a fence', () => {
		const source = '`[a](other)`\n\n```\n[b](other)\n```\n';
		expect(render(source, { index: [['guide/other', 'Other']] })).toBe(source);
	});
});

describe('renderHelpMarkdown images', () => {
	test('rewrites a relative image to the _images URL', () => {
		expect(render('![New Text](../../images/filenew.webp)\n')).toBe('![New Text](/en/_images/filenew.webp)\n');
	});

	test('rewrites a link that points at a local image file', () => {
		expect(render('[icon](../images/icon.webp)\n')).toBe('[icon](/en/_images/icon.webp)\n');
	});

	test('keeps a title on the rewritten image', () => {
		expect(render('![New Text](../../images/filenew.webp "New")\n')).toBe(
			'![New Text](/en/_images/filenew.webp "New")\n',
		);
	});

	test('throws on a missing image', () => {
		expect(() => render('![New Text](../../images/filenew.webp)\n', { imageExists: () => false })).toThrow(
			'Unresolved internal image "../../images/filenew.webp" in en/guide/page.md',
		);
	});
});

describe('renderHelpMarkdown toctrees', () => {
	const menuSource = '```{toctree}\n:maxdepth: 2\nchild\n```\n';

	test('turns a visible toctree into a nested link list', () => {
		const childSource = '# Child\n\n```{toctree}\n:maxdepth: 1\ngrandchild\n```\n';
		const output = render(`# Menu\n\n${menuSource}`, {
			docname: 'guide/menu',
			index: [
				['guide/menu', 'Menu'],
				['guide/child', 'Child page'],
				['guide/grandchild', 'Grandchild page'],
			],
			pages: [
				['guide/menu', menuSource],
				['guide/child', childSource],
			],
		});
		expect(output).toBe('# Menu\n\n- [Child page](/en/guide/child)\n  - [Grandchild page](/en/guide/grandchild)\n');
	});

	test('stops at maxdepth', () => {
		const maxDepthSource = '```{toctree}\n:maxdepth: 1\nchild\n```\n';
		const output = render(`# Menu\n\n${maxDepthSource}`, {
			docname: 'guide/menu',
			index: [
				['guide/menu', 'Menu'],
				['guide/child', 'Child page'],
				['guide/grandchild', 'Grandchild page'],
			],
			pages: [['guide/menu', maxDepthSource]],
		});
		expect(output).toBe('# Menu\n\n- [Child page](/en/guide/child)\n');
	});

	test('removes a hidden toctree', () => {
		const output = render('# Menu\n\n```{toctree}\n:hidden:\nchild\n```\n\nText.\n', {
			docname: 'guide/menu',
			index: [
				['guide/menu', 'Menu'],
				['guide/child', 'Child page'],
			],
			pages: [['guide/menu', '```{toctree}\n:hidden:\nchild\n```\n']],
		});
		expect(output).not.toContain('toctree');
		expect(output).not.toContain('/en/guide/child');
		expect(output).toContain('Text.');
	});

	test('removes a visible toctree with no entries', () => {
		const output = render('Before.\n\n```{toctree}\n```\n\nAfter.\n');
		expect(output).not.toContain('toctree');
		expect(output).not.toContain('- [');
	});

	test('does not loop through a cycle', () => {
		const cycleSource = '```{toctree}\n:maxdepth: 0\nchild\n```\n';
		const output = render(cycleSource, {
			docname: 'guide/menu',
			index: [
				['guide/menu', 'Menu'],
				['guide/child', 'Child page'],
			],
			pages: [
				['guide/menu', cycleSource],
				['guide/child', '# Child\n\n```{toctree}\n:maxdepth: 0\nmenu\n```\n'],
			],
		});
		expect(output).toBe('- [Child page](/en/guide/child)\n  - [Menu](/en/guide/menu)\n');
	});
});

describe('renderHelpMarkdown substitutions', () => {
	test('replaces the version and the labels', () => {
		expect(render('Version {{version}} {{pro}} {{profree}} {{mac}} {{win}}\n')).toBe(
			'Version 26.4.1 [P] [PF] [M] [W]\n',
		);
	});

	test('leaves a substitution inside code alone', () => {
		expect(render('`{{version}}`\n')).toBe('`{{version}}`\n');
	});

	test('throws on an unknown substitution', () => {
		expect(() => render('{{unknown}}\n')).toThrow('Unknown substitution "{{unknown}}" in en/guide/page.md');
	});
});

describe('renderHelpMarkdown structure', () => {
	test('strips frontmatter and guarantees a trailing newline', () => {
		expect(render('---\ntitle: Page\n---\n# Page')).toBe('# Page\n');
	});

	test('normalizes CRLF line endings', () => {
		expect(render('# Page\r\n\r\nText.\r\n')).toBe('# Page\n\nText.\n');
	});
});

describe('renderHelpMarkdown includes', () => {
	const directory = mkdtempSync(join(tmpdir(), 'help-markdown-'));
	afterAll(() => {
		rmSync(directory, { recursive: true, force: true });
	});

	test('inlines an included file', () => {
		writeFileSync(join(directory, 'included.md'), '## Included\n\nText.\n');
		const filePath = join(directory, 'page.md');
		const output = render('# Page\n\n```{include} included.md\n```\n', { filePath });
		expect(output).toBe('# Page\n\n## Included\n\nText.\n');
	});

	test('throws on a missing include file', () => {
		const filePath = join(directory, 'page.md');
		expect(() => render('# Page\n\n```{include} missing.md\n```\n', { filePath })).toThrow(
			'Missing include file "missing.md" in en/guide/page.md',
		);
	});
});
