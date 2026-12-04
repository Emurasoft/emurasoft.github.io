import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { LANGS, type Lang } from './langs';
import { buildContentIndex, extractTitle, parseEntryId } from './content-index';

const REPO_ROOT = resolve(import.meta.dir, '../..');
const BASELINE_PAGES = join(REPO_ROOT, 'tests/fixtures/baseline/pages');
const CONTENT_ROOT = join(REPO_ROOT, 'src/content/help');
const PARITY_TIMEOUT_MS = 120_000;

interface BaselinePage {
	docname: string;
	sourcePath: string;
	h1: string;
	orphan: boolean;
}

const readBaseline = (lang: Lang): BaselinePage[] => {
	const lines = readFileSync(join(BASELINE_PAGES, `${lang}.jsonl`), 'utf8')
		.trim()
		.split('\n');
	return lines.map((line) => JSON.parse(line) as BaselinePage);
};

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
		expect(extractTitle('---\norphan: true\n---\n\n# Page title')).toBe('Page title');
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
		const index = buildContentIndex('en', [{ id: 'en/index', markdown: '# Home', orphan: false }]);
		expect(index.get('index')).toEqual({
			lang: 'en',
			docname: 'index',
			title: 'Home',
			orphan: false,
			sourcePath: 'en/index.md',
		});
	});

	test('rejects duplicate docnames', () => {
		expect(() =>
			buildContentIndex('en', [
				{ id: 'en/index', markdown: '# One', orphan: false },
				{ id: 'en/index', markdown: '# Two', orphan: false },
			]),
		).toThrow('Duplicate Help docname');
	});
});

describe('baseline parity', () => {
	for (const lang of LANGS) {
		test(
			`titles match the Sphinx baseline for ${lang}`,
			() => {
				const records = readBaseline(lang);
				const sources = records.map((record) => ({
					id: record.sourcePath.replace(/\.md$/, ''),
					markdown: readFileSync(join(CONTENT_ROOT, record.sourcePath), 'utf8'),
					orphan: record.orphan,
				}));
				const index = buildContentIndex(lang, sources);
				expect(index.size).toBe(records.length);

				const mismatches: string[] = [];
				for (const record of records) {
					const item = index.get(record.docname);
					if (item === undefined) {
						mismatches.push(`${record.docname}: missing from the content index`);
					} else if (item.title !== record.h1) {
						mismatches.push(
							`${record.docname}: got ${JSON.stringify(item.title)}, expected ${JSON.stringify(record.h1)}`,
						);
					}
				}
				expect(mismatches).toEqual([]);
			},
			PARITY_TIMEOUT_MS,
		);
	}
});
