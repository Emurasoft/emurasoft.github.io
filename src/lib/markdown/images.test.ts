import { describe, expect, test } from 'bun:test';
import { imageAssetUrl, rewriteImageUrl, servedImageBasename } from './images';

const rewrite = (src: string, options: { allowlist?: Set<string>; exists?: boolean } = {}): string => {
	return rewriteImageUrl(src, 'en', 'guide/page', options.allowlist ?? new Set<string>(), () => options.exists ?? true);
};

describe('rewriteImageUrl', () => {
	test('rewrites a relative image to the served directory', () => {
		expect(rewrite('../../images/foo.png')).toBe('/en/_images/foo.png');
	});

	test('keeps query and fragment', () => {
		expect(rewrite('../../images/foo.png?v=1#part')).toBe('/en/_images/foo.png?v=1#part');
	});

	test('leaves external and root-absolute images alone', () => {
		expect(rewrite('https://example.com/foo.png')).toBe('https://example.com/foo.png');
		expect(rewrite('/en/_images/foo.png')).toBe('/en/_images/foo.png');
	});

	test('fails on a missing image', () => {
		expect(() => rewrite('../../images/missing.png', { exists: false })).toThrow(
			'Unresolved internal image "../../images/missing.png" in en/guide/page.md',
		);
	});

	test('keeps an allowlisted missing image', () => {
		expect(
			rewrite('../../images/missing.png', {
				exists: false,
				allowlist: new Set(['../../images/missing.png']),
			}),
		).toBe('../../images/missing.png');
	});
});

describe('imageAssetUrl', () => {
	test('resolves a relative image link to the served directory', () => {
		expect(imageAssetUrl('../../images/foo.png', 'ja', () => true)).toBe('/ja/_images/foo.png');
	});

	test('keeps query and fragment', () => {
		expect(imageAssetUrl('../../images/foo.png?v=1#part', 'en', () => true)).toBe('/en/_images/foo.png?v=1#part');
	});

	test('returns null for a missing image', () => {
		expect(imageAssetUrl('../../images/missing.png', 'en', () => false)).toBeNull();
	});

	test('returns null for non-image and non-relative paths', () => {
		expect(imageAssetUrl('../page.md', 'en', () => true)).toBeNull();
		expect(imageAssetUrl('../page', 'en', () => true)).toBeNull();
		expect(imageAssetUrl('https://example.com/foo.png', 'en', () => true)).toBeNull();
		expect(imageAssetUrl('/en/_images/foo.png', 'en', () => true)).toBeNull();
	});
});

describe('servedImageBasename', () => {
	test('returns the basename for the page language', () => {
		expect(servedImageBasename('/en/_images/foo.png', 'en')).toBe('foo.png');
	});

	test('strips query and fragment', () => {
		expect(servedImageBasename('/en/_images/foo.png?v=1#part', 'en')).toBe('foo.png');
	});

	test('decodes an encoded name', () => {
		expect(servedImageBasename('/en/_images/foo%20bar.png', 'en')).toBe('foo bar.png');
	});

	test('returns null for another language, an external URL, a relative path, and a nested path', () => {
		expect(servedImageBasename('/ja/_images/foo.png', 'en')).toBeNull();
		expect(servedImageBasename('https://example.com/foo.png', 'en')).toBeNull();
		expect(servedImageBasename('../../images/foo.png', 'en')).toBeNull();
		expect(servedImageBasename('/en/_images/sub/foo.png', 'en')).toBeNull();
		expect(servedImageBasename('/en/_images/', 'en')).toBeNull();
	});
});
