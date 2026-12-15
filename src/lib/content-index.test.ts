import { describe, expect, test } from 'bun:test';
import { getSubstitutionLabels } from '../i18n/substitutions';
import { buildContentIndex, extractTitle, parseEntryId } from './content-index';

const SUBSTITUTIONS = { version: '26.4.1', labels: getSubstitutionLabels('en') };

describe('parseEntryId', () => {
	test('splits the language and docname', () => {
		expect(parseEntryId('en/index')).toEqual({ lang: 'en', docname: 'index' });
		expect(parseEntryId('en/cmd/index')).toEqual({ lang: 'en', docname: 'cmd/index' });
		expect(parseEntryId('ja/cmd/bookmarks/bookmark_clear')).toEqual({
			lang: 'ja',
			docname: 'cmd/bookmarks/bookmark_clear',
		});
	});

	test('rejects an unknown language', () => {
		expect(() => parseEntryId('fr/index')).toThrow('Unknown Help language');
	});

	test('rejects an id without a docname', () => {
		expect(() => parseEntryId('en/')).toThrow('Invalid Help entry id');
	});
});

describe('extractTitle', () => {
	test('unescapes Markdown punctuation', () => {
		expect(extractTitle('# \\[AIプロンプト\\] コマンド')).toBe('[AIプロンプト] コマンド');
	});

	test('decodes entities and non-breaking spaces', () => {
		expect(extractTitle('# EmEditor&nbsp;Professional &amp; Free')).toBe('EmEditor Professional & Free');
	});

	test('uses the first heading', () => {
		expect(extractTitle('# First\n\n# Second')).toBe('First');
	});

	test('ignores headings inside fenced code', () => {
		expect(extractTitle('```\n# Not a title\n```\n\n# Real title')).toBe('Real title');
	});

	test('skips frontmatter', () => {
		expect(extractTitle('---\ntitle: Placeholder\n---\n\n# Page title')).toBe('Page title');
	});

	test('handles CRLF input', () => {
		expect(extractTitle('# Title\r\n\r\nBody')).toBe('Title');
	});

	test('throws when no H1 exists', () => {
		expect(() => extractTitle('## Section only', 'en/broken.md')).toThrow('en/broken.md has no level-1 heading');
	});
});

describe('buildContentIndex', () => {
	test('keys entries by docname and records the source path', () => {
		const index = buildContentIndex('en', [{ id: 'en/index', markdown: '# Home' }], SUBSTITUTIONS);
		expect(index.get('index')).toEqual({
			lang: 'en',
			docname: 'index',
			title: 'Home',
			sourcePath: 'en/index.md',
		});
	});

	test('replaces the substitutions of a title with their text', () => {
		const index = buildContentIndex(
			'en',
			[{ id: 'en/install', markdown: '# To Install Plug-ins {{win}}' }],
			SUBSTITUTIONS,
		);
		expect(index.get('install')?.title).toBe('To Install Plug-ins [W]');
	});

	test('rejects an unknown substitution in a title', () => {
		const sources = [{ id: 'en/page', markdown: '# Page {{unknown}}' }];
		expect(() => buildContentIndex('en', sources, SUBSTITUTIONS)).toThrow(
			'Unknown substitution "{{unknown}}" in en/page.md',
		);
	});

	test('rejects duplicate docnames', () => {
		expect(() =>
			buildContentIndex(
				'en',
				[
					{ id: 'en/index', markdown: '# One' },
					{ id: 'en/index', markdown: '# Two' },
				],
				SUBSTITUTIONS,
			),
		).toThrow('Duplicate Help docname');
	});
});
