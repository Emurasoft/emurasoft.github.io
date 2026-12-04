import { describe, expect, test } from 'bun:test';
import { parseToctreeBody, parseToctrees, resolveToctreeTarget } from './toctree';

describe('parseToctrees', () => {
	test('reads a visible toctree', () => {
		const parsed = parseToctrees('```{toctree}\n:maxdepth: 1\ncmd/index\ncmd/csv/align_center\n```\n');
		expect(parsed.blocks).toHaveLength(1);
		expect(parsed.blocks[0]).toEqual({
			hidden: false,
			maxDepth: 1,
			beforeFirstHeading: true,
			entries: [
				{ text: null, target: 'cmd/index', external: false },
				{ text: null, target: 'cmd/csv/align_center', external: false },
			],
		});
		expect(parsed.hasLeadingBlock).toBe(true);
	});

	test('reads hidden and external entries', () => {
		const markdown = '# Page\n\n```{toctree}\n:hidden:\nPlug-ins <https://example.com/plugins>\nChild <child>\n```\n';
		const parsed = parseToctrees(markdown);
		expect(parsed.hasLeadingBlock).toBe(false);
		expect(parsed.blocks[0].hidden).toBe(true);
		expect(parsed.blocks[0].entries).toEqual([
			{ text: 'Plug-ins', target: 'https://example.com/plugins', external: true },
			{ text: 'Child', target: 'child', external: false },
		]);
	});

	test('keeps multiple blocks in document order', () => {
		const markdown = '```{toctree}\none\n```\n\ntext\n\n```{toctree}\ntwo\n```\n';
		const parsed = parseToctrees(markdown);
		expect(parsed.blocks.map((block) => block.entries[0].target)).toEqual(['one', 'two']);
	});

	test('accepts an empty toctree', () => {
		const parsed = parseToctrees('```{toctree}\n:hidden:\n```\n');
		expect(parsed.blocks[0].entries).toEqual([]);
	});

	test('skips frontmatter', () => {
		const parsed = parseToctrees('---\ntitle: Placeholder\n---\n\n```{toctree}\nchild\n```\n');
		expect(parsed.blocks[0].beforeFirstHeading).toBe(true);
	});

	test('does not treat a leading block as leading when a heading comes first', () => {
		const parsed = parseToctrees('# Title\n\n```{toctree}\nchild\n```\n');
		expect(parsed.blocks[0].beforeFirstHeading).toBe(false);
		expect(parsed.hasLeadingBlock).toBe(false);
	});

	test('ignores toctree text inside another fenced block', () => {
		const markdown = '```text\n```{toctree}\nfake\n```\n\n```{toctree}\nreal\n```\n';
		const parsed = parseToctrees(markdown);
		expect(parsed.blocks).toHaveLength(1);
		expect(parsed.blocks[0].entries[0].target).toBe('real');
	});

	test('rejects an unsupported option', () => {
		expect(() => parseToctrees('```{toctree}\n:glob:\n*\n```\n', 'en/index.md')).toThrow(
			'Unsupported toctree option ":glob:" in en/index.md',
		);
	});

	test('rejects an unterminated block', () => {
		expect(() => parseToctrees('```{toctree}\nchild\n', 'en/index.md')).toThrow(
			'Unterminated {toctree} block in en/index.md',
		);
	});
});

describe('parseToctreeBody', () => {
	test('parses the body of a toctree directive', () => {
		expect(parseToctreeBody(':maxdepth: 2\ncmd/index\n')).toEqual({
			hidden: false,
			maxDepth: 2,
			entries: [{ text: null, target: 'cmd/index', external: false }],
		});
	});

	test('parses hidden and external entries', () => {
		expect(parseToctreeBody(':hidden:\nSite <https://example.com>\n')).toEqual({
			hidden: true,
			maxDepth: null,
			entries: [{ text: 'Site', target: 'https://example.com', external: true }],
		});
	});
});

describe('resolveToctreeTarget', () => {
	test('resolves a sibling and strips .md', () => {
		expect(resolveToctreeTarget('cmd/index', 'csv/align_center.md')).toBe('cmd/csv/align_center');
	});

	test('resolves relative paths from a nested page', () => {
		expect(resolveToctreeTarget('howto/file/index', '../cmd/index')).toBe('howto/cmd/index');
		expect(resolveToctreeTarget('howto/file/index', '../../cmd/index')).toBe('cmd/index');
	});

	test('turns a directory target into its index page', () => {
		expect(resolveToctreeTarget('index', 'cmd/')).toBe('cmd/index');
		expect(resolveToctreeTarget('index', 'cmd')).toBe('cmd');
	});

	test('resolves a dot target to the section index', () => {
		expect(resolveToctreeTarget('cmd/index', '.')).toBe('cmd/index');
		expect(resolveToctreeTarget('index', '.')).toBe('index');
	});
});
