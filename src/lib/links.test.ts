import { describe, expect, test } from 'bun:test';
import type { ContentIndexItem } from './content-index';
import { resolveHelpLink } from './links';

const makeIndex = (docnames: string[]): Map<string, ContentIndexItem> => {
	const index = new Map<string, ContentIndexItem>();
	for (const docname of docnames) {
		index.set(docname, { lang: 'en', docname, title: docname, orphan: false, sourcePath: `en/${docname}.md` });
	}
	return index;
};

const INDEX = makeIndex([
	'index',
	'cmd/index',
	'cmd/csv/index',
	'cmd/csv/align_center',
	'howto/index',
	'howto/file/index',
]);

describe('resolveHelpLink', () => {
	test('resolves a same-page link', () => {
		expect(resolveHelpLink('cmd/csv/align_center', 'align_center', 'en', INDEX)).toBe('/en/cmd/csv/align_center');
	});

	test('resolves upward with .md', () => {
		expect(resolveHelpLink('cmd/csv/align_center', '../../howto/index.md', 'en', INDEX)).toBe('/en/howto/');
		expect(resolveHelpLink('howto/file/index', '../index.md', 'en', INDEX)).toBe('/en/howto/');
	});

	test('resolves a directory link to its index page', () => {
		expect(resolveHelpLink('cmd/csv/align_center', '../', 'en', INDEX)).toBe('/en/cmd/');
		expect(resolveHelpLink('cmd/index', 'csv/', 'en', INDEX)).toBe('/en/cmd/csv/');
	});

	test('tries the index page when a directory link has no slash', () => {
		expect(resolveHelpLink('cmd/index', 'csv', 'en', INDEX)).toBe('/en/cmd/csv/');
	});

	test('preserves query and fragment', () => {
		expect(resolveHelpLink('cmd/index', 'csv/align_center.md?x=1#top', 'en', INDEX)).toBe(
			'/en/cmd/csv/align_center?x=1#top',
		);
	});

	test('leaves external, root-absolute, and anchor links alone', () => {
		expect(resolveHelpLink('cmd/index', 'https://example.com/page.html', 'en', INDEX)).toBe(
			'https://example.com/page.html',
		);
		expect(resolveHelpLink('cmd/index', '/en/cmd/csv/', 'en', INDEX)).toBe('/en/cmd/csv/');
		expect(resolveHelpLink('cmd/index', '#top', 'en', INDEX)).toBe('#top');
	});

	test('returns an allowlisted unresolved link unchanged', () => {
		const allowlist = new Set(['missing']);
		expect(resolveHelpLink('cmd/index', 'missing', 'en', INDEX, allowlist)).toBe('missing');
	});

	test('throws for an unresolved link', () => {
		expect(() => resolveHelpLink('cmd/index', 'missing', 'en', INDEX)).toThrow(
			'Unresolved internal link "missing" in en/cmd/index.md',
		);
	});
});
