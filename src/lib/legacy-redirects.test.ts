import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { LEGACY_REDIRECTS } from '../worker/redirect-map';
import {
	findRedirectProblems,
	internalTargetDocname,
	legacyTargetExists,
	parseLegacyTarget,
	toLegacyRedirect,
	type LegacyRedirect,
} from './legacy-redirects';
import { LANGS, type Lang } from './langs';

interface BaselineRedirect {
	sourceUrlWithHtml: string;
	target: string;
	external: boolean;
	targetExists: boolean | null;
}

interface BaselinePage {
	outputFile: string;
}

const HELP_ORIGIN = 'https://help.emeditor.com/';
const ENTRIES = Object.entries(LEGACY_REDIRECTS);
const SOURCES = Object.keys(LEGACY_REDIRECTS);

const EXPECTED_COUNTS: Record<Lang, number> = {
	en: 2299,
	ja: 2299,
	ko: 1805,
	'zh-cn': 2297,
	'zh-tw': 2299,
};

const baseline = (): BaselineRedirect[] => {
	const path = resolve(process.cwd(), 'tests/fixtures/baseline/redirects.json');
	return JSON.parse(readFileSync(path, 'utf8')) as BaselineRedirect[];
};

const realPageOutputs = (): Set<string> => {
	const outputs = new Set<string>();
	for (const lang of LANGS) {
		const path = resolve(process.cwd(), `tests/fixtures/baseline/pages/${lang}.jsonl`);
		for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
			if (line.length === 0) {
				continue;
			}
			outputs.add((JSON.parse(line) as BaselinePage).outputFile);
		}
	}
	return outputs;
};

describe('legacy redirect map', () => {
	test('has the baseline size and per-language counts', () => {
		expect(SOURCES).toHaveLength(10999);
		for (const lang of LANGS) {
			const prefix = `/${lang}/`;
			expect(SOURCES.filter((source) => source.startsWith(prefix))).toHaveLength(EXPECTED_COUNTS[lang]);
		}
	});

	test('matches the baseline one-to-one on target and external', () => {
		const expected = new Map(
			baseline()
				.filter((item) => item.targetExists !== false)
				.map((item) => [item.sourceUrlWithHtml, item]),
		);
		expect(SOURCES).toHaveLength(expected.size);
		for (const [source, target] of ENTRIES) {
			const item = expected.get(source);
			if (item === undefined) {
				throw new Error(`Missing baseline redirect: ${source}`);
			}
			expect(target).toBe(item.target);
			expect(target.startsWith(HELP_ORIGIN)).toBe(!item.external);
		}
	});

	test('preserves the five external targets', () => {
		const external = ENTRIES.filter(([, target]) => !target.startsWith(HELP_ORIGIN));
		expect(external).toHaveLength(5);
		expect(external.map(([, target]) => target).toSorted()).toEqual(
			[
				'https://jp.emeditor.com/#features',
				'https://ko.emeditor.com/#features',
				'https://www.emeditor.com/#features',
				'https://zh-cn.emeditor.com/#features',
				'https://zh-tw.emeditor.com/#features',
			].toSorted(),
		);
	});

	test('omits the dangling targets', () => {
		const dangling = baseline().filter((item) => item.targetExists === false);
		expect(dangling).toHaveLength(763);
		for (const item of dangling) {
			expect(Object.hasOwn(LEGACY_REDIRECTS, item.sourceUrlWithHtml)).toBe(false);
		}
	});

	test('resolves every internal target to a real page', () => {
		for (const [, target] of ENTRIES) {
			if (!target.startsWith(HELP_ORIGIN)) {
				continue;
			}
			expect(legacyTargetExists(target)).toBe(true);
		}
	});

	test('has no duplicate sources, including case-only duplicates', () => {
		const folded = SOURCES.map((source) => source.toLowerCase());
		expect(new Set(folded).size).toBe(folded.length);
	});

	test('has no internal target that still ends in .html', () => {
		expect(ENTRIES.filter(([, target]) => target.startsWith(HELP_ORIGIN) && target.endsWith('.html'))).toEqual([]);
	});

	test('does not collide with a real page', () => {
		const outputs = realPageOutputs();
		expect(outputs.size).toBe(11594);
		expect(SOURCES.filter((source) => outputs.has(source.slice(1)))).toEqual([]);
	});
});

describe('toLegacyRedirect', () => {
	test('normalizes an internal leaf stub', () => {
		const html =
			'<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=https://help.emeditor.com/en/cmd/csv/align_center.html"></head></html>';
		expect(toLegacyRedirect('en', 'en/cmd_csv_align_center.html', html)).toEqual({
			lang: 'en',
			source: '/en/cmd_csv_align_center.html',
			target: 'https://help.emeditor.com/en/cmd/csv/align_center',
			external: false,
		});
	});

	test('normalizes an internal index stub to a trailing slash', () => {
		const html =
			'<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=https://help.emeditor.com/ja/cmd/bookmarks/index.html"></head></html>';
		expect(toLegacyRedirect('ja', 'ja/cmd_bookmarks_index.html', html).target).toBe(
			'https://help.emeditor.com/ja/cmd/bookmarks/',
		);
	});

	test('accepts a self-closing meta refresh', () => {
		const html =
			'<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=https://help.emeditor.com/zh-cn/cmd/convert/encode_html_char_entity_ref.html"/></head><body></body></html>';
		expect(toLegacyRedirect('zh-cn', 'zh-cn/cmd_edit_encode_html_char_entity_ref.html', html).target).toBe(
			'https://help.emeditor.com/zh-cn/cmd/convert/encode_html_char_entity_ref',
		);
	});

	test('keeps an external target verbatim', () => {
		const html =
			'<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=https://zh-cn.emeditor.com/#features"></head></html>';
		expect(toLegacyRedirect('zh-cn', 'zh-cn/features_index.html', html)).toEqual({
			lang: 'zh-cn',
			source: '/zh-cn/features_index.html',
			target: 'https://zh-cn.emeditor.com/#features',
			external: true,
		});
	});

	test('rejects a stub with no meta refresh', () => {
		expect(() => parseLegacyTarget('<html></html>')).toThrow('no meta refresh');
	});

	test('rejects a meta refresh with no url', () => {
		expect(() => parseLegacyTarget('<meta http-equiv="refresh" content="0">')).toThrow('no url= in meta refresh');
	});
});

describe('legacyTargetExists', () => {
	test('keeps an external target', () => {
		expect(legacyTargetExists('https://zh-cn.emeditor.com/#features')).toBe(true);
	});

	test('accepts an existing leaf page', () => {
		expect(legacyTargetExists('https://help.emeditor.com/en/cmd/csv/align_center')).toBe(true);
	});

	test('rejects a missing page', () => {
		expect(legacyTargetExists('https://help.emeditor.com/en/cmd/edit/right_word_end')).toBe(false);
	});

	test('accepts a section page with a trailing slash', () => {
		expect(legacyTargetExists('https://help.emeditor.com/en/cmd/bookmarks/')).toBe(true);
	});

	test('accepts a language home page', () => {
		expect(legacyTargetExists('https://help.emeditor.com/en/')).toBe(true);
	});

	test('accepts a reserved route', () => {
		expect(legacyTargetExists('https://help.emeditor.com/en/search')).toBe(true);
	});
});

describe('internalTargetDocname', () => {
	test('maps a leaf target to its docname', () => {
		expect(internalTargetDocname('https://help.emeditor.com/en/cmd/csv/align_center')).toEqual({
			lang: 'en',
			docname: 'cmd/csv/align_center',
		});
	});

	test('maps a section target to its index docname', () => {
		expect(internalTargetDocname('https://help.emeditor.com/ja/cmd/bookmarks/')).toEqual({
			lang: 'ja',
			docname: 'cmd/bookmarks/index',
		});
	});

	test('maps a language home to index', () => {
		expect(internalTargetDocname('https://help.emeditor.com/en/')).toEqual({ lang: 'en', docname: 'index' });
	});

	test('returns null for an external target', () => {
		expect(internalTargetDocname('https://zh-cn.emeditor.com/#features')).toBeNull();
	});
});

describe('findRedirectProblems', () => {
	const clean: LegacyRedirect = {
		lang: 'en',
		source: '/en/foo.html',
		target: 'https://help.emeditor.com/en/foo',
		external: false,
	};

	test('returns nothing for a valid set', () => {
		expect(findRedirectProblems([clean], new Set())).toEqual([]);
	});

	test('reports a duplicate source', () => {
		expect(findRedirectProblems([clean, clean], new Set())).toContain('Duplicate legacy redirect source: /en/foo.html');
	});

	test('reports sources that differ only by case', () => {
		const upper: LegacyRedirect = { ...clean, source: '/en/FOO.html' };
		expect(findRedirectProblems([clean, upper], new Set())).toContain(
			'Legacy redirect sources differ only by case: /en/foo.html and /en/FOO.html',
		);
	});

	test('reports an internal target that still ends in .html', () => {
		const html: LegacyRedirect = { ...clean, target: 'https://help.emeditor.com/en/foo.html' };
		expect(findRedirectProblems([html], new Set())).toContain(
			'Legacy redirect target still ends in .html: /en/foo.html -> https://help.emeditor.com/en/foo.html',
		);
	});

	test('reports a collision with a generated page', () => {
		expect(findRedirectProblems([clean], new Set(['en/foo.html']))).toContain(
			'Legacy redirect source collides with a generated page: /en/foo.html',
		);
	});
});
