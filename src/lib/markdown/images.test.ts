import { describe, expect, test } from 'bun:test';
import { rewriteImageUrl } from './images';

function rewrite(src: string, options: { allowlist?: Set<string>; exists?: boolean; strict?: boolean } = {}): string {
	return rewriteImageUrl(
		src,
		'en',
		'guide/page',
		options.allowlist ?? new Set<string>(),
		() => options.exists ?? true,
		options.strict ?? true,
	);
}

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

	test('rewrites a missing image anyway when not strict', () => {
		expect(rewrite('../../images/missing.png', { exists: false, strict: false })).toBe('/en/_images/missing.png');
	});
});
