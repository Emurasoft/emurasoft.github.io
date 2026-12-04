import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import manifestData from '../data/legacy-redirects.json';
import { REDIRECT_LINK_TEXT, REDIRECT_TITLE_PREFIX, TITLE_SEPARATOR, TITLE_SUFFIX } from '../i18n/ui';
import {
	findRedirectProblems,
	parseLegacyTarget,
	redirectOutputFile,
	renderRedirectPage,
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

const MANIFEST = manifestData as LegacyRedirect[];

const EXPECTED_COUNTS: Record<Lang, number> = {
	en: 2489,
	ja: 2489,
	ko: 1805,
	'zh-cn': 2489,
	'zh-tw': 2490,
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

describe('legacy redirect manifest', () => {
	test('has the baseline size and per-language counts', () => {
		expect(MANIFEST).toHaveLength(11762);
		for (const lang of LANGS) {
			expect(MANIFEST.filter((redirect) => redirect.lang === lang)).toHaveLength(EXPECTED_COUNTS[lang]);
		}
	});

	test('matches the baseline one-to-one on target and external', () => {
		const expected = new Map(baseline().map((item) => [item.sourceUrlWithHtml, item]));
		expect(MANIFEST).toHaveLength(expected.size);
		for (const redirect of MANIFEST) {
			const item = expected.get(redirect.source);
			if (item === undefined) {
				throw new Error(`Missing baseline redirect: ${redirect.source}`);
			}
			expect(redirect.target).toBe(item.target);
			expect(redirect.external).toBe(item.external);
		}
	});

	test('preserves the five external targets', () => {
		const external = MANIFEST.filter((redirect) => redirect.external);
		expect(external).toHaveLength(5);
		expect(external.map((redirect) => redirect.target).toSorted()).toEqual(
			[
				'https://jp.emeditor.com/#features',
				'https://ko.emeditor.com/#features',
				'https://www.emeditor.com/#features',
				'https://zh-cn.emeditor.com/#features',
				'https://zh-tw.emeditor.com/#features',
			].toSorted(),
		);
	});

	test('preserves the dangling targets', () => {
		const dangling = baseline().filter((item) => item.targetExists === false);
		expect(dangling).toHaveLength(763);
		const sources = new Set(MANIFEST.map((redirect) => redirect.source));
		for (const item of dangling) {
			expect(sources.has(item.sourceUrlWithHtml)).toBe(true);
		}
	});

	test('has no duplicate sources, including case-only duplicates', () => {
		const sources = MANIFEST.map((redirect) => redirect.source);
		expect(new Set(sources).size).toBe(sources.length);
		const folded = sources.map((source) => source.toLowerCase());
		expect(new Set(folded).size).toBe(folded.length);
	});

	test('has no internal target that still ends in .html', () => {
		expect(MANIFEST.filter((redirect) => !redirect.external && redirect.target.endsWith('.html'))).toEqual([]);
	});

	test('does not collide with a real page', () => {
		const outputs = realPageOutputs();
		expect(outputs.size).toBe(11594);
		expect(MANIFEST.filter((redirect) => outputs.has(redirectOutputFile(redirect)))).toEqual([]);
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

describe('renderRedirectPage', () => {
	test('writes a standalone meta refresh with a visible fallback', () => {
		const html = renderRedirectPage({
			lang: 'en',
			source: '/en/cmd_csv_align_center.html',
			target: 'https://help.emeditor.com/en/cmd/csv/align_center',
			external: false,
		});
		expect(html).toContain('<html lang="en">');
		expect(html).toContain('<meta name="robots" content="noindex" />');
		expect(html).toContain(
			'<meta http-equiv="refresh" content="0;url=https://help.emeditor.com/en/cmd/csv/align_center" />',
		);
		expect(html).toContain('<a href="https://help.emeditor.com/en/cmd/csv/align_center">Continue</a>');
		expect(html).toContain('<title>Redirecting – EmEditor Help</title>');
		expect(html).not.toContain('<script');
	});

	test('uses the localized title and link text', () => {
		for (const lang of LANGS) {
			const html = renderRedirectPage({
				lang,
				source: `/${lang}/example.html`,
				target: 'https://help.emeditor.com/en/example',
				external: false,
			});
			expect(html).toContain(`<title>${REDIRECT_TITLE_PREFIX[lang]}${TITLE_SEPARATOR}${TITLE_SUFFIX[lang]}</title>`);
			expect(html).toContain(`>${REDIRECT_LINK_TEXT[lang]}</a>`);
		}
	});

	test('defines non-empty localized redirect strings for every language', () => {
		for (const lang of LANGS) {
			expect(REDIRECT_TITLE_PREFIX[lang].length).toBeGreaterThan(0);
			expect(REDIRECT_LINK_TEXT[lang].length).toBeGreaterThan(0);
		}
	});

	test('uses the localized html lang value', () => {
		const html = renderRedirectPage({
			lang: 'zh-cn',
			source: '/zh-cn/features_index.html',
			target: 'https://zh-cn.emeditor.com/#features',
			external: true,
		});
		expect(html).toContain('<html lang="zh-CN">');
	});

	test('escapes target attribute values', () => {
		const html = renderRedirectPage({
			lang: 'en',
			source: '/en/example.html',
			target: 'https://example.com/?a=1&b="x"',
			external: true,
		});
		expect(html).toContain('a=1&amp;b=&quot;x&quot;');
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

	test('reports outputs that differ only by case', () => {
		const upper: LegacyRedirect = { ...clean, source: '/en/FOO.html' };
		expect(findRedirectProblems([clean, upper], new Set())).toContain(
			'Legacy redirect output differs only by case: en/foo.html and en/FOO.html',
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
			'Legacy redirect collides with a generated page: en/foo.html',
		);
	});
});
