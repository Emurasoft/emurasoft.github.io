import { describe, expect, test } from 'bun:test';
import {
	compareField,
	DELIBERATE_EXCLUSIONS,
	formatProblem,
	isExcluded,
	normalizeFooterText,
	normalizeImageSrc,
	normalizeTitleSeparator,
	resolveHeadingIds,
	type HeadingFact,
	type ParityProblem,
	type TocFact,
} from './compare';

describe('normalizeFooterText', () => {
	test('masks the copyright year so a calendar rollover does not fail parity', () => {
		const older = normalizeFooterText('© Copyright 2025 Emurasoft. Last updated on Jan 1, 2024.');
		const newer = normalizeFooterText('© Copyright 2026 Emurasoft. Last updated on Jan 1, 2024.');
		expect(older).toBe('© Copyright YEAR Emurasoft.');
		expect(newer).toBe(older);
	});

	test('removes the last-updated clause from every baseline language', () => {
		const pairs: [string, string][] = [
			['© Copyright 2026 Emurasoft. Last updated on Nov 28, 2023.', '© Copyright 2026 Emurasoft.'],
			['© 著作権 2026 Emurasoft. 最終更新: 2024年08月29日', '© 著作権 2026 Emurasoft.'],
			['© 저작권 2026 Emurasoft. 최종 업데이트: 2023년 11월 28일', '© 저작권 2026 Emurasoft.'],
			['© 版权所有 2026 Emurasoft. 最后更新于 2024 年 08 月 29 日.', '© 版权所有 2026 Emurasoft.'],
			['© 版權所有 2026 Emurasoft. 最後更新於 2024 年 08 月 29 日。', '© 版權所有 2026 Emurasoft.'],
		];
		for (const [baseline, copyrightOnly] of pairs) {
			expect(normalizeFooterText(baseline)).toBe(normalizeFooterText(copyrightOnly));
		}
	});

	test('keeps a different copyright distinct', () => {
		expect(normalizeFooterText('© Copyright 2026 Emurasoft Inc.')).not.toBe(
			normalizeFooterText('© Copyright 2026 Emurasoft.'),
		);
	});

	test('leaves other four-digit numbers alone', () => {
		expect(normalizeFooterText('2000 users, © 2025 Emurasoft.')).toBe('2000 users, © YEAR Emurasoft.');
	});

	test('collapses whitespace', () => {
		expect(normalizeFooterText('  ©   Copyright\n2025   Emurasoft.  ')).toBe('© Copyright YEAR Emurasoft.');
	});
});

describe('normalizeTitleSeparator', () => {
	test('maps the baseline em dash to the site en dash', () => {
		expect(normalizeTitleSeparator('Search — EmEditor Help')).toBe('Search – EmEditor Help');
	});

	test('leaves the site en dash unchanged', () => {
		expect(normalizeTitleSeparator('Search – EmEditor Help')).toBe('Search – EmEditor Help');
	});

	test('leaves an unspaced en dash alone', () => {
		expect(normalizeTitleSeparator('26–4 release')).toBe('26–4 release');
	});
});

describe('normalizeImageSrc', () => {
	test('maps every raster extension under _images to WebP', () => {
		expect(normalizeImageSrc('/en/_images/shot.png')).toBe('/en/_images/shot.webp');
		expect(normalizeImageSrc('/ja/_images/photo.jpg')).toBe('/ja/_images/photo.webp');
		expect(normalizeImageSrc('/ko/_images/photo.jpeg')).toBe('/ko/_images/photo.webp');
	});

	test('ignores the case of the extension', () => {
		expect(normalizeImageSrc('/en/_images/shot.PNG')).toBe('/en/_images/shot.webp');
	});

	test('keeps a query and a fragment', () => {
		expect(normalizeImageSrc('/en/_images/shot.png?v=1')).toBe('/en/_images/shot.webp?v=1');
		expect(normalizeImageSrc('/en/_images/shot.png#part')).toBe('/en/_images/shot.webp#part');
		expect(normalizeImageSrc('/en/_images/shot.jpg?v=1#part')).toBe('/en/_images/shot.webp?v=1#part');
	});

	test('leaves an image that is already WebP alone', () => {
		expect(normalizeImageSrc('/en/_images/shot.webp')).toBe('/en/_images/shot.webp');
	});

	test('leaves SVGs, external URLs, and paths without _images alone', () => {
		expect(normalizeImageSrc('/en/_images/logo.svg')).toBe('/en/_images/logo.svg');
		expect(normalizeImageSrc('https://example.com/shot.png')).toBe('https://example.com/shot.png');
		expect(normalizeImageSrc('/media/shot.png')).toBe('/media/shot.png');
	});
});

describe('DELIBERATE_EXCLUSIONS', () => {
	test('records the differences the baseline README declares deliberate', () => {
		expect(DELIBERATE_EXCLUSIONS).toHaveLength(6);
	});

	test('excludes only the named fields', () => {
		expect(isExcluded('search page', 'body')).toBe(true);
		expect(isExcluded('search page', 'title')).toBe(false);
		expect(isExcluded('root page', 'noindex')).toBe(true);
		expect(isExcluded('root page', 'hasVisibleFallback')).toBe(true);
		expect(isExcluded('root page', 'canonical')).toBe(false);
		expect(isExcluded('sitemap', 'alternates')).toBe(true);
		expect(isExcluded('sitemap', 'existingAlternates')).toBe(false);
		expect(isExcluded('genindex page', 'noindex')).toBe(true);
		expect(isExcluded('genindex page', 'title')).toBe(false);
		expect(isExcluded('redirect', 'targetRaw')).toBe(true);
		expect(isExcluded('redirect', 'target')).toBe(false);
		expect(isExcluded('home page', 'images')).toBe(true);
		expect(isExcluded('home page', 'title')).toBe(false);
	});
});

const heading = (level: number, text: string, id: string | null): HeadingFact => {
	return { level, text, id };
};

const toc = (level: number, text: string, href: string): TocFact => {
	return { level, text, href };
};

describe('resolveHeadingIds', () => {
	test('keeps an id the capture recorded', () => {
		const expected = [heading(1, 'Title', 'title'), heading(2, 'Part', 'part')];
		const actual = [heading(1, 'Title', 'title'), heading(2, 'Part', 'part')];
		expect(resolveHeadingIds(expected, actual, [toc(1, 'Title', '#'), toc(2, 'Part', '#part')])).toEqual(expected);
	});

	test('recovers a lost id from the page TOC anchor', () => {
		const expected = [heading(1, 'Title', null), heading(2, 'Part', null)];
		const actual = [heading(1, 'Title', 'title'), heading(2, 'Part', 'part')];
		const resolved = resolveHeadingIds(expected, actual, [toc(1, 'Title', '#'), toc(2, 'Part', '#part')]);
		expect(resolved[1].id).toBe('part');
	});

	test('accepts any id when the TOC links the document title to the page top', () => {
		const expected = [heading(1, 'Title', null)];
		const actual = [heading(1, 'Title', 'title')];
		expect(resolveHeadingIds(expected, actual, [toc(1, 'Title', '#')])[0].id).toBe('title');
	});

	test('aligns TOC entries around a heading the TOC does not list', () => {
		const expected = [
			heading(1, 'Title', null),
			heading(2, 'Part', null),
			heading(3, '(.*?)', null),
			heading(2, 'Next', null),
		];
		const actual = [
			heading(1, 'Title', 'title'),
			heading(2, 'Part', 'part'),
			heading(3, '(.*?)', null),
			heading(2, 'Next', 'next'),
		];
		const resolved = resolveHeadingIds(expected, actual, [
			toc(1, 'Title', '#'),
			toc(2, 'Part', '#part'),
			toc(2, 'Next', '#next'),
		]);
		expect(resolved.map((item) => item.id)).toEqual(['title', 'part', null, 'next']);
	});

	test('does not compare the id of a heading the page TOC does not list', () => {
		const expected = [heading(1, 'Title', 'title'), heading(2, 'Features', 'id1'), heading(3, '(.*?)', 'id1')];
		const actual = [heading(1, 'Title', 'title'), heading(2, 'Features', 'id1'), heading(3, '(.*?)', null)];
		const resolved = resolveHeadingIds(expected, actual, [toc(1, 'Title', '#'), toc(2, 'Features', '#id1')]);
		expect(resolved[2].id).toBeNull();
	});

	test('does not compare inherited ids on consecutive unlisted headings', () => {
		const expected = [
			heading(1, 'Title', 'title'),
			heading(2, 'Features', 'id1'),
			heading(3, '(.*?)', 'id1'),
			heading(3, '」と「', 'id1'),
		];
		const actual = [
			heading(1, 'Title', 'title'),
			heading(2, 'Features', 'id1'),
			heading(3, '(.*?)', null),
			heading(3, '」と「', null),
		];
		const resolved = resolveHeadingIds(expected, actual, [toc(1, 'Title', '#'), toc(2, 'Features', '#id1')]);
		expect(resolved.map((item) => item.id)).toEqual(['title', 'id1', null, null]);
	});

	test('compares the recorded id of a heading the page TOC lists', () => {
		const expected = [heading(1, 'Title', 'title'), heading(2, 'Part', 'part')];
		const actual = [heading(1, 'Title', 'title'), heading(2, 'Part', 'wrong')];
		const resolved = resolveHeadingIds(expected, actual, [toc(1, 'Title', '#'), toc(2, 'Part', '#part')]);
		expect(resolved[1].id).toBe('part');
	});

	test('accepts the built id when there is no page TOC', () => {
		const expected = [heading(1, 'Title', null)];
		const actual = [heading(1, 'Title', 'title')];
		expect(resolveHeadingIds(expected, actual, null)[0].id).toBe('title');
	});

	test('keeps a recorded id when there is no page TOC', () => {
		const expected = [heading(1, 'Title', 'title')];
		const actual = [heading(1, 'Title', 'different')];
		expect(resolveHeadingIds(expected, actual, null)[0].id).toBe('title');
	});

	test('leaves the level and text unchanged', () => {
		const expected = [heading(2, 'Part', null)];
		const actual = [heading(2, 'Part', 'part')];
		expect(resolveHeadingIds(expected, actual, [toc(2, 'Part', '#part')])[0]).toEqual(heading(2, 'Part', 'part'));
	});
});

describe('compareField', () => {
	test('records a difference with the expected and actual values', () => {
		const problems: ParityProblem[] = [];
		compareField(problems, 'en/cmd/x.html', 'headings', [{ level: 1 }], [{ level: 2 }]);
		expect(problems).toEqual([
			{ where: 'en/cmd/x.html', field: 'headings', expected: [{ level: 1 }], actual: [{ level: 2 }] },
		]);
	});

	test('records nothing for equal values, including null', () => {
		const problems: ParityProblem[] = [];
		compareField(problems, 'en/cmd/x.html', 'pageToc', null, null);
		compareField(problems, 'en/cmd/x.html', 'images', [], []);
		expect(problems).toEqual([]);
	});
});

describe('formatProblem', () => {
	test('prints the file, field, and both values', () => {
		expect(formatProblem({ where: 'ja/cmd/x.html', field: 'h1', expected: 'a', actual: 'b' })).toBe(
			'check-parity: ja/cmd/x.html h1: expected "a", got "b"',
		);
	});
});
