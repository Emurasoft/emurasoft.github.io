import { describe, expect, test } from 'bun:test';
import worker from './index';

interface StubEnv {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

const createEnv = (calls: Request[]): StubEnv => ({
	ASSETS: {
		fetch: (request: Request): Promise<Response> => {
			calls.push(request);
			return Promise.resolve(new Response('asset'));
		},
	},
});

const request = (path: string, origin = 'http://127.0.0.1:8787'): Request => new Request(`${origin}${path}`);

describe('redirect worker', () => {
	test('redirects a legacy flat URL to its same-origin target', async () => {
		const response = await worker.fetch(request('/en/cmd_csv_align_center.html'), createEnv([]));
		expect(response.status).toBe(301);
		expect(response.headers.get('location')).toBe('http://127.0.0.1:8787/en/cmd/csv/align_center');
	});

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
