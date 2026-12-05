import { describe, expect, test } from 'bun:test';
import {
	assertRoutable,
	canonicalUrl,
	entryOutputFile,
	isExternalHref,
	markdownAssetPath,
	markdownPathForRequest,
	markdownUrl,
	servedHref,
	servedPath,
	servedUrl,
} from './help-url';

describe('servedPath', () => {
	test('maps the home docname to the empty string', () => {
		expect(servedPath('index')).toBe('');
	});

	test('drops index from a section docname', () => {
		expect(servedPath('cmd/index')).toBe('cmd/');
	});

	test('keeps a leaf docname', () => {
		expect(servedPath('cmd/csv/align_center')).toBe('cmd/csv/align_center');
	});

	test('does not treat genindex as an index page', () => {
		expect(servedPath('genindex')).toBe('genindex');
		expect(servedPath('cmd/genindex')).toBe('cmd/genindex');
	});

	test('percent-encodes non-ASCII segments with uppercase hex', () => {
		expect(servedPath('cmd/コマンド')).toBe('cmd/%E3%82%B3%E3%83%9E%E3%83%B3%E3%83%89');
	});
});

describe('servedUrl', () => {
	test('drops index.html and keeps the directory slash', () => {
		expect(servedUrl('/en/cmd/index.html')).toBe('/en/cmd/');
	});

	test('drops a leaf .html suffix', () => {
		expect(servedUrl('/en/cmd/csv/align_center.html')).toBe('/en/cmd/csv/align_center');
	});

	test('leaves other URLs unchanged', () => {
		expect(servedUrl('/en/cmd/')).toBe('/en/cmd/');
		expect(servedUrl('/en/cmd/csv/align_center')).toBe('/en/cmd/csv/align_center');
	});
});

describe('servedHref', () => {
	test('builds the served URL for each docname shape', () => {
		expect(servedHref('en', 'index')).toBe('/en/');
		expect(servedHref('en', 'cmd/index')).toBe('/en/cmd/');
		expect(servedHref('en', 'cmd/csv/align_center')).toBe('/en/cmd/csv/align_center');
	});
});

describe('canonicalUrl', () => {
	test('prefixes the Help origin', () => {
		expect(canonicalUrl('en', 'cmd/index')).toBe('https://help.emeditor.com/en/cmd/');
		expect(canonicalUrl('en', 'index')).toBe('https://help.emeditor.com/en/');
	});
});

describe('entryOutputFile', () => {
	test('uses the docname, not the served path', () => {
		expect(entryOutputFile('en', 'index')).toBe('en/index.html');
		expect(entryOutputFile('en', 'cmd/index')).toBe('en/cmd/index.html');
		expect(entryOutputFile('en', 'cmd/csv/align_center')).toBe('en/cmd/csv/align_center.html');
	});
});

describe('markdownAssetPath', () => {
	test('maps each docname shape to its Markdown file', () => {
		expect(markdownAssetPath('en', 'index')).toBe('/en/index.md');
		expect(markdownAssetPath('en', 'cmd/index')).toBe('/en/cmd.md');
		expect(markdownAssetPath('ja', 'cmd/csv/align_center')).toBe('/ja/cmd/csv/align_center.md');
	});
});

describe('markdownUrl', () => {
	test('prefixes the Help origin', () => {
		expect(markdownUrl('zh-tw', 'cmd/index')).toBe('https://help.emeditor.com/zh-tw/cmd.md');
	});
});

describe('markdownPathForRequest', () => {
	test('maps a language root to its index file', () => {
		expect(markdownPathForRequest('/en')).toBe('/en/index.md');
		expect(markdownPathForRequest('/en/')).toBe('/en/index.md');
		expect(markdownPathForRequest('/zh-cn/')).toBe('/zh-cn/index.md');
	});

	test('maps a page path with or without a trailing slash', () => {
		expect(markdownPathForRequest('/en/cmd')).toBe('/en/cmd.md');
		expect(markdownPathForRequest('/en/cmd/')).toBe('/en/cmd.md');
		expect(markdownPathForRequest('/en/cmd/csv/align_center')).toBe('/en/cmd/csv/align_center.md');
	});

	test('rejects paths that are not pages', () => {
		expect(markdownPathForRequest('/')).toBeNull();
		expect(markdownPathForRequest('/fr/cmd')).toBeNull();
		expect(markdownPathForRequest('/en/cmd.md')).toBeNull();
		expect(markdownPathForRequest('/en/sitemap.xml')).toBeNull();
		expect(markdownPathForRequest('/en/_images/filenew.webp')).toBeNull();
		expect(markdownPathForRequest('/en/_static/logo-square.svg')).toBeNull();
		expect(markdownPathForRequest('/en/pagefind/index.pf_meta')).toBeNull();
	});
});

describe('isExternalHref', () => {
	test('recognizes absolute and opaque links', () => {
		expect(isExternalHref('https://example.com/')).toBe(true);
		expect(isExternalHref('//example.com/')).toBe(true);
		expect(isExternalHref('mailto:help@example.com')).toBe(true);
		expect(isExternalHref('javascript:void(0)')).toBe(true);
		expect(isExternalHref('data:text/plain,hello')).toBe(true);
	});

	test('treats Help paths as internal', () => {
		expect(isExternalHref('/en/cmd/')).toBe(false);
		expect(isExternalHref('cmd/csv/align_center')).toBe(false);
		expect(isExternalHref('#anchor')).toBe(false);
	});
});

describe('assertRoutable', () => {
	test('rejects the reserved routes', () => {
		expect(() => assertRoutable('en', 'search')).toThrow('Reserved Help route: en/search');
		expect(() => assertRoutable('en', 'genindex')).toThrow('Reserved Help route: en/genindex');
	});

	test('allows docnames that merely contain a reserved name', () => {
		expect(() => assertRoutable('en', 'searching')).not.toThrow();
		expect(() => assertRoutable('en', 'cmd/search')).not.toThrow();
	});
});
