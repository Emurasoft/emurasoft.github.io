import { describe, expect, test } from 'bun:test';
import worker from './index';

interface StubEnv {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

interface StubOptions {
	/** Paths that answer 304 with the Markdown asset's ETag. */
	notModified?: string[];
	/** Paths whose body differs from the default. */
	bodies?: Record<string, string>;
	/** Paths that carry an ETag of their own, as the local asset layer does for HTML. */
	etagged?: string[];
}

const createEnv = (calls: Request[], missing: string[] = [], options: StubOptions = {}): StubEnv => {
	const { notModified = [], bodies = {}, etagged = [] } = options;
	return {
		ASSETS: {
			fetch: (request: Request): Promise<Response> => {
				calls.push(request);
				const path = new URL(request.url).pathname;
				const body = bodies[path] ?? 'asset';
				if (notModified.includes(path)) {
					return Promise.resolve(new Response(null, { status: 304, headers: { ETag: '"md-etag"' } }));
				}
				if (missing.includes(path)) {
					return Promise.resolve(new Response('missing', { status: 404 }));
				}
				if (path.endsWith('.md')) {
					return Promise.resolve(
						new Response('markdown', {
							headers: { 'Content-Type': 'text/markdown; charset=utf-8', ETag: '"asset-etag"' },
						}),
					);
				}
				if (etagged.includes(path)) {
					return Promise.resolve(new Response(body, { headers: { ETag: '"asset-etag"' } }));
				}
				return Promise.resolve(new Response(body));
			},
		},
	};
};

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
			createEnv(calls, [], { notModified: ['/en/cmd/file/file_new.md'] }),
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

	test('keeps the asset ETag on a negotiated Markdown response', async () => {
		const response = await worker.fetch(markdownRequest('/en/cmd/file/file_new'), createEnv([]));
		expect(response.headers.get('etag')).toBe('"asset-etag"');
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

describe('HTML entity tags', () => {
	const page = '/en/cmd/file/file_new';

	const pageEtag = async (bodies: Record<string, string> = {}): Promise<string> => {
		const response = await worker.fetch(request(page), createEnv([], [], { bodies }));
		return response.headers.get('etag') ?? '';
	};

	test('adds a strong ETag to a page response', async () => {
		const response = await worker.fetch(request(page), createEnv([]));
		expect(response.status).toBe(200);
		expect(await response.text()).toBe('asset');
		expect(response.headers.get('etag')).toMatch(/^"[0-9a-f]{64}"$/);
		expect(response.headers.get('vary')).toContain('Accept');
	});

	test('replaces an ETag from the asset layer with the body hash', async () => {
		const response = await worker.fetch(request(page), createEnv([], [], { etagged: [page] }));
		expect(response.headers.get('etag')).toMatch(/^"[0-9a-f]{64}"$/);
		expect(response.headers.get('etag')).not.toBe('"asset-etag"');
	});

	test('derives the ETag from the body', async () => {
		const first = await pageEtag();
		expect(await pageEtag()).toBe(first);
		expect(await pageEtag({ [page]: 'another asset' })).not.toBe(first);
	});

	test('answers 304 when If-None-Match matches', async () => {
		const etag = await pageEtag();
		for (const header of [etag, `W/${etag}`, '*']) {
			const response = await worker.fetch(
				request(page, 'http://127.0.0.1:8787', { headers: { 'If-None-Match': header } }),
				createEnv([]),
			);
			expect(response.status).toBe(304);
			expect(await response.text()).toBe('');
			expect(response.headers.get('etag')).toBe(etag);
			expect(response.headers.get('vary')).toContain('Accept');
		}
	});

	test('serves the page when If-None-Match does not match', async () => {
		const response = await worker.fetch(
			request(page, 'http://127.0.0.1:8787', { headers: { 'If-None-Match': '"other"' } }),
			createEnv([]),
		);
		expect(response.status).toBe(200);
		expect(await response.text()).toBe('asset');
		expect(response.headers.get('etag')).toMatch(/^"[0-9a-f]{64}"$/);
	});

	test('tags the HTML page when the markdown asset is missing', async () => {
		const response = await worker.fetch(markdownRequest('/en/search'), createEnv([], ['/en/search.md']));
		expect(await response.text()).toBe('asset');
		expect(response.headers.get('etag')).toMatch(/^"[0-9a-f]{64}"$/);
	});

	test('leaves a 404 page without an ETag', async () => {
		const response = await worker.fetch(
			markdownRequest('/en/no-such-page'),
			createEnv([], ['/en/no-such-page', '/en/no-such-page.md']),
		);
		expect(response.status).toBe(404);
		expect(response.headers.get('etag')).toBeNull();
	});

	test('asks the asset server for the stored bytes on a page GET', async () => {
		const calls: Request[] = [];
		await worker.fetch(request(page), createEnv(calls));
		expect(calls[0].headers.get('accept-encoding')).toBe('identity');
	});

	test('leaves the encoding alone for HEAD and direct .md requests', async () => {
		const headCalls: Request[] = [];
		const head = await worker.fetch(request(page, 'http://127.0.0.1:8787', { method: 'HEAD' }), createEnv(headCalls));
		expect(head.headers.get('etag')).toBeNull();
		expect(headCalls[0].headers.get('accept-encoding')).toBeNull();

		const markdownCalls: Request[] = [];
		await worker.fetch(request('/en/cmd/file/file_new.md'), createEnv(markdownCalls));
		expect(markdownCalls[0].headers.get('accept-encoding')).toBeNull();
	});
});
