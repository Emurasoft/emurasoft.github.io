import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { outputFileForUrl, pageUrlForOutputFile } from './served-output';

const PAGE_URL = 'https://help.emeditor.com/en/cmd/csv/align_center';

let root: string;

const createFile = (relative: string): void => {
	const path = join(root, relative);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, '');
};

const resolve = (url: string, pageUrl = PAGE_URL): ReturnType<typeof outputFileForUrl> => {
	return outputFileForUrl(root, url, pageUrl);
};

beforeEach(() => {
	root = mkdtempSync(join(tmpdir(), 'served-output-'));
});

afterEach(() => {
	rmSync(root, { recursive: true, force: true });
});

describe('pageUrlForOutputFile', () => {
	test('maps the root and index files to directory URLs', () => {
		expect(pageUrlForOutputFile('index.html')).toBe('https://help.emeditor.com/');
		expect(pageUrlForOutputFile('en/index.html')).toBe('https://help.emeditor.com/en/');
		expect(pageUrlForOutputFile('en/cmd/index.html')).toBe('https://help.emeditor.com/en/cmd/');
	});

	test('maps a leaf file to its served URL', () => {
		expect(pageUrlForOutputFile('en/cmd/csv/align_center.html')).toBe(
			'https://help.emeditor.com/en/cmd/csv/align_center',
		);
	});
});

describe('outputFileForUrl', () => {
	test('resolves the site root', () => {
		createFile('index.html');
		expect(resolve('/', 'https://help.emeditor.com/en/')).toEqual({ status: 'found', file: 'index.html' });
	});

	test('resolves a language home and a section page', () => {
		createFile('en/index.html');
		createFile('en/cmd/index.html');
		expect(resolve('/en/')).toEqual({ status: 'found', file: 'en/index.html' });
		expect(resolve('/en/cmd/')).toEqual({ status: 'found', file: 'en/cmd/index.html' });
	});

	test('prefers the leaf file over a directory index', () => {
		createFile('en/cmd/csv/align_center.html');
		createFile('en/cmd/csv/align_center/index.html');
		expect(resolve('/en/cmd/csv/align_center')).toEqual({
			status: 'found',
			file: 'en/cmd/csv/align_center.html',
		});
	});

	test('falls back to a directory index', () => {
		createFile('en/cmd/csv/index.html');
		expect(resolve('/en/cmd/csv')).toEqual({ status: 'found', file: 'en/cmd/csv/index.html' });
	});

	test('falls back to an exact file', () => {
		createFile('en/asset.html.txt');
		expect(resolve('/en/asset.html.txt')).toEqual({ status: 'found', file: 'en/asset.html.txt' });
	});

	test('resolves a legacy .html path exactly', () => {
		createFile('en/cmd_bookmarks_index.html');
		expect(resolve('/en/cmd_bookmarks_index.html')).toEqual({
			status: 'found',
			file: 'en/cmd_bookmarks_index.html',
		});
	});

	test('resolves an asset path exactly', () => {
		createFile('en/_images/foo.png');
		createFile('en/_static/style.css');
		expect(resolve('/en/_images/foo.png')).toEqual({ status: 'found', file: 'en/_images/foo.png' });
		expect(resolve('/en/_static/style.css')).toEqual({ status: 'found', file: 'en/_static/style.css' });
	});

	test('resolves a page-relative URL', () => {
		createFile('en/cmd/index.html');
		expect(resolve('../')).toEqual({ status: 'found', file: 'en/cmd/index.html' });
	});

	test('percent-decodes path segments', () => {
		createFile('en/café/index.html');
		expect(resolve('/en/caf%C3%A9/')).toEqual({ status: 'found', file: 'en/café/index.html' });
	});

	test('strips the query string and fragment', () => {
		createFile('en/cmd/csv/align_center.html');
		expect(resolve('/en/cmd/csv/align_center?x=1#top')).toEqual({
			status: 'found',
			file: 'en/cmd/csv/align_center.html',
		});
		expect(resolve('#top')).toEqual({ status: 'external' });
	});

	test('reports a missing internal target', () => {
		expect(resolve('/en/no-such-page')).toEqual({ status: 'missing' });
	});

	test('skips external origins, opaque schemes, protocol-relative URLs, and /mcp', () => {
		expect(resolve('https://example.com/page')).toEqual({ status: 'external' });
		expect(resolve('mailto:help@example.com')).toEqual({ status: 'external' });
		expect(resolve('tel:+1234567890')).toEqual({ status: 'external' });
		expect(resolve('javascript:void(0)')).toEqual({ status: 'external' });
		expect(resolve('data:image/png;base64,AAAA')).toEqual({ status: 'external' });
		expect(resolve('//example.com/page')).toEqual({ status: 'external' });
		expect(resolve('/mcp')).toEqual({ status: 'external' });
		expect(resolve('/mcp/stream')).toEqual({ status: 'external' });
	});
});
