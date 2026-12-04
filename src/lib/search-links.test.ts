import { describe, expect, test } from 'bun:test';
import { localSearchHref, webSearchHref } from './search-links';

describe('webSearchHref', () => {
	test('strips the HTML extension from a leaf page', () => {
		expect(webSearchHref('en', '/cmd/foo.html')).toBe('/en/cmd/foo');
	});

	test('keeps the trailing slash on a section page', () => {
		expect(webSearchHref('en', '/cmd/')).toBe('/en/cmd/');
	});

	test('maps the language root', () => {
		expect(webSearchHref('en', '/')).toBe('/en/');
	});

	test('uses the result language', () => {
		expect(webSearchHref('ja', '/cmd/foo.html')).toBe('/ja/cmd/foo');
	});

	test('keeps percent-encoded segments', () => {
		expect(webSearchHref('en', '/cmd/%E6%97%A5%E6%9C%AC.html')).toBe('/en/cmd/%E6%97%A5%E6%9C%AC');
	});
});

describe('localSearchHref', () => {
	test('maps a leaf page inside the language folder', () => {
		expect(localSearchHref('/cmd/foo.html')).toBe('cmd/foo.html');
	});

	test('maps a section page to its index file', () => {
		expect(localSearchHref('/cmd/')).toBe('cmd/index.html');
	});

	test('maps the language root to its index file', () => {
		expect(localSearchHref('/')).toBe('index.html');
	});

	test('adds the extension to an extensionless URL', () => {
		expect(localSearchHref('/cmd/foo')).toBe('cmd/foo.html');
	});

	test('keeps percent-encoded segments', () => {
		expect(localSearchHref('/cmd/%E6%97%A5%E6%9C%AC.html')).toBe('cmd/%E6%97%A5%E6%9C%AC.html');
	});
});
