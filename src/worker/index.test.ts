import { describe, expect, test } from 'bun:test';
import worker from './index';

interface StubEnv {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

const createEnv = (calls: Request[], missing: string[] = [], notModified: string[] = []): StubEnv => ({
	ASSETS: {
		fetch: (request: Request): Promise<Response> => {
			calls.push(request);
			const path = new URL(request.url).pathname;
			if (notModified.includes(path)) {
				return Promise.resolve(new Response(null, { status: 304, headers: { ETag: '"md-etag"' } }));
			}
			if (missing.includes(path)) {
				return Promise.resolve(new Response('missing', { status: 404 }));
			}
			if (path.endsWith('.md')) {
				return Promise.resolve(
					new Response('markdown', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } }),
				);
			}
			return Promise.resolve(new Response('asset'));
		},
	},
});

const request = (path: string, origin = 'http://127.0.0.1:8787', init?: RequestInit): Request =>
	new Request(`${origin}${path}`, init);

const markdownRequest = (path: string): Request =>
	request(path, 'http://127.0.0.1:8787', { headers: { Accept: 'text/markdown' } });

const paths = (calls: Request[]): string[] => calls.map((call) => new URL(call.url).pathname);

describe('redirect worker', () => {
	test('keeps the production host in production', async () => {
		const response = await worker.fetch(
			request('/en/cmd_csv_align_center.html', 'https://help.emeditor.com'),
			createEnv([]),
		);
		expect(response.status).toBe(301);
		expect(response.headers.get('location')).toBe('https://help.emeditor.com/en/cmd/csv/align_center');
	});

	test('keeps an external target absolute', async () => {
		const response = await worker.fetch(request('/en/features_index.html'), createEnv([]));
		expect(response.status).toBe(301);
		expect(response.headers.get('location')).toBe('https://www.emeditor.com/#features');
	});

	test('drops the request query string', async () => {
		const response = await worker.fetch(request('/en/cmd_csv_align_center.html?highlight=x'), createEnv([]));
		expect(response.headers.get('location')).toBe('http://127.0.0.1:8787/en/cmd/csv/align_center');
	});

	test('serves the asset when the path is not in the map', async () => {
		const calls: Request[] = [];
		const incoming = request('/en/no-such-page.html');
		const response = await worker.fetch(incoming, createEnv(calls));
		expect(await response.text()).toBe('asset');
		expect(calls).toEqual([incoming]);
	});

	test('serves the asset for a removed legacy URL', async () => {
		const calls: Request[] = [];
		const incoming = request('/en/cmd_edit_right_word_end.html');
		const response = await worker.fetch(incoming, createEnv(calls));
		expect(await response.text()).toBe('asset');
		expect(calls).toEqual([incoming]);
	});

	test('serves the asset for a path without .html', async () => {
		const calls: Request[] = [];
		const incoming = request('/en/cmd/csv/align_center');
		const response = await worker.fetch(incoming, createEnv(calls));
		expect(await response.text()).toBe('asset');
		expect(calls).toEqual([incoming]);
	});
});

describe('root redirect', () => {
	test('redirects the root by Accept-Language', async () => {
		const calls: Request[] = [];
		const response = await worker.fetch(
			request('/', 'http://127.0.0.1:8787', { headers: { 'Accept-Language': 'ja-JP' } }),
			createEnv(calls),
		);
		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('http://127.0.0.1:8787/ja/');
		expect(response.headers.get('vary')).toContain('Accept-Language');
		expect(calls).toEqual([]);
	});

	test('keeps the production host', async () => {
		const response = await worker.fetch(
			request('/', 'https://help.emeditor.com', { headers: { 'Accept-Language': 'zh-Hant-HK' } }),
			createEnv([]),
		);
		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('https://help.emeditor.com/zh-tw/');
	});

	test('falls back to English without a usable language', async () => {
		const noHeader = await worker.fetch(request('/'), createEnv([]));
		expect(noHeader.headers.get('location')).toBe('http://127.0.0.1:8787/en/');
		const unsupported = await worker.fetch(
			request('/', 'http://127.0.0.1:8787', { headers: { 'Accept-Language': 'fr-FR' } }),
			createEnv([]),
		);
		expect(unsupported.headers.get('location')).toBe('http://127.0.0.1:8787/en/');
	});

	test('answers HEAD with the redirect', async () => {
		const response = await worker.fetch(
			request('/', 'http://127.0.0.1:8787', {
				method: 'HEAD',
				headers: { 'Accept-Language': 'ko' },
			}),
			createEnv([]),
		);
		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('http://127.0.0.1:8787/ko/');
	});

	test('falls through for other methods', async () => {
		const calls: Request[] = [];
		const incoming = request('/', 'http://127.0.0.1:8787', { method: 'POST' });
		const response = await worker.fetch(incoming, createEnv(calls));
		expect(await response.text()).toBe('asset');
		expect(calls).toEqual([incoming]);
	});
});

describe('markdown negotiation', () => {
	test('serves the .md sibling for a markdown preference', async () => {
		const calls: Request[] = [];
		const response = await worker.fetch(markdownRequest('/en/cmd/file/file_new'), createEnv(calls));
		expect(response.headers.get('content-type')).toBe('text/markdown; charset=utf-8');
		expect(response.headers.get('vary')).toContain('Accept');
		expect(await response.text()).toBe('markdown');
		expect(paths(calls)).toEqual(['/en/cmd/file/file_new.md']);
	});

	test('maps a language root to index.md', async () => {
		const calls: Request[] = [];
		await worker.fetch(markdownRequest('/en/'), createEnv(calls));
		expect(paths(calls)).toEqual(['/en/index.md']);
	});

	test('maps a section page to its .md file', async () => {
		const calls: Request[] = [];
		await worker.fetch(markdownRequest('/en/cmd/'), createEnv(calls));
		expect(paths(calls)).toEqual(['/en/cmd.md']);
	});

	test('falls back to the page when the .md sibling is missing', async () => {
		const calls: Request[] = [];
		const response = await worker.fetch(markdownRequest('/en/search'), createEnv(calls, ['/en/search.md']));
		expect(await response.text()).toBe('asset');
		expect(response.headers.get('vary')).toContain('Accept');
		expect(paths(calls)).toEqual(['/en/search.md', '/en/search']);
	});

	test('passes through a 304 from the markdown asset', async () => {
		const calls: Request[] = [];
		const response = await worker.fetch(
			request('/en/cmd/file/file_new', 'http://127.0.0.1:8787', {
				headers: { Accept: 'text/markdown', 'If-None-Match': '"md-etag"' },
			}),
			createEnv(calls, [], ['/en/cmd/file/file_new.md']),
		);
		expect(response.status).toBe(304);
		expect(await response.text()).toBe('');
		expect(response.headers.get('vary')).toContain('Accept');
		expect(response.headers.get('etag')).toBe('"md-etag"');
		expect(paths(calls)).toEqual(['/en/cmd/file/file_new.md']);
		expect(calls[0].headers.get('if-none-match')).toBe('"md-etag"');
	});

	test('serves the page for an HTML preference and marks it', async () => {
		const calls: Request[] = [];
		const response = await worker.fetch(
			request('/en/cmd/file/file_new', 'http://127.0.0.1:8787', { headers: { Accept: 'text/html' } }),
			createEnv(calls),
		);
		expect(await response.text()).toBe('asset');
		expect(response.headers.get('vary')).toContain('Accept');
		expect(paths(calls)).toEqual(['/en/cmd/file/file_new']);
	});

	test('serves a direct .md request without negotiating', async () => {
		const calls: Request[] = [];
		const incoming = request('/en/cmd/file/file_new.md');
		const response = await worker.fetch(incoming, createEnv(calls));
		expect(await response.text()).toBe('markdown');
		expect(response.headers.get('vary')).toBeNull();
		expect(calls).toEqual([incoming]);
	});
});
