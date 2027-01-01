import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describeError } from '../../src/lib/errors';
import { LANGS } from '../../src/lib/langs';
import {
	bulkProblem,
	collectPages,
	planSync,
	runSync,
	SearchClient,
	type BuiltPage,
	type IndexedItem,
	type SyncOptions,
	type SyncResult,
} from './search-sync';

let root: string;

const write = (relative: string, content = '# Page\n'): string => {
	const path = join(root, relative);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, content);
	return path;
};

beforeEach(() => {
	root = mkdtempSync(join(tmpdir(), 'search-sync-'));
});

afterEach(() => {
	rmSync(root, { recursive: true, force: true });
});

/** A built site with one page in every language. */
const writeLanguages = (): void => {
	for (const lang of LANGS) {
		write(`${lang}/about.md`, `# ${lang} \\[about\\]\n`);
	}
};

/** The message a promise fails with. */
const failureOf = async (promise: Promise<unknown>): Promise<string> => {
	try {
		await promise;
	} catch (error) {
		return describeError(error);
	}
	throw new Error('expected the promise to fail');
};

const page = (key: string, hash = 'same'): BuiltPage => ({
	key,
	file: write(key, `# ${key}\n`),
	title: key,
	hash,
});

const item = (key: string, hash: string | null = 'same', status = 'completed'): IndexedItem => ({
	id: `id-${key}`,
	key,
	status,
	hash,
});

interface Call {
	method: string;
	url: URL;
	body: FormData | null;
}

const fileOf = (call: Call): File => {
	const file = call.body?.get('file');
	if (!(file instanceof File)) {
		throw new Error('expected an uploaded file');
	}
	return file;
};

type Reply = (call: Call) => Response | null;

const errorResponse = (status: number, code: number, headers: Record<string, string> = {}): Response =>
	Response.json({ success: false, errors: [{ code, message: 'failed' }] }, { status, headers });

/** An Items API that holds `items`. A `reply` answers a call before it does. */
const createApi = (
	items: IndexedItem[],
	reply: Reply = () => null,
): { client: SearchClient; calls: Call[]; sleeps: number[] } => {
	const calls: Call[] = [];
	const sleeps: number[] = [];
	const answer = (call: Call): Response => {
		if (call.method === 'POST') {
			const file = fileOf(call);
			return Response.json({ result: { id: 'new', key: file.name, status: 'queued', metadata: null } });
		}
		if (call.method === 'DELETE') {
			return Response.json({ result: {} });
		}
		const status = call.url.searchParams.get('status');
		const key = call.url.searchParams.get('key');
		const matches = items.filter(
			(entry) => (status === null || entry.status === status) && (key === null || entry.key === key),
		);
		const size = Number(call.url.searchParams.get('per_page') ?? 20);
		const start = (Number(call.url.searchParams.get('page') ?? 1) - 1) * size;
		return Response.json({
			result: matches.slice(start, start + size).map((entry) => ({
				id: entry.id,
				key: entry.key,
				status: entry.status,
				metadata: { filename: entry.key, content_hash: entry.hash },
			})),
			result_info: { total_count: matches.length },
		});
	};
	const client = new SearchClient({
		accountId: 'account',
		token: 'secret',
		fetch: (url, init) => {
			let body: FormData | null = null;
			if (init.body instanceof FormData) {
				body = init.body;
			}
			const call = { method: init.method ?? 'GET', url: new URL(url), body };
			calls.push(call);
			return Promise.resolve(reply(call) ?? answer(call));
		},
		sleep: (milliseconds) => {
			sleeps.push(milliseconds);
			return Promise.resolve();
		},
	});
	return { client, calls, sleeps };
};

const run = (
	client: SearchClient,
	pages: BuiltPage[],
	options: Partial<SyncOptions> = {},
	log: string[] = [],
): Promise<SyncResult> =>
	runSync({
		client,
		pages,
		options: { dryRun: false, allowBulk: false, limit: null, ...options },
		log: (message) => log.push(message),
		sleep: () => Promise.resolve(),
	});

const uploadedKeys = (calls: Call[]): string[] =>
	calls.filter((call) => call.method === 'POST').map((call) => fileOf(call).name);

const deletedPaths = (calls: Call[]): string[] =>
	calls.filter((call) => call.method === 'DELETE').map((call) => decodeURIComponent(call.url.pathname));

const changes = (calls: Call[]): Call[] => calls.filter((call) => call.method !== 'GET');

const unchangedPages = (count: number): BuiltPage[] =>
	Array.from({ length: count }, (_, index) => page(`help-pages/en/page_${index}.md`));

const itemsFor = (pages: BuiltPage[]): IndexedItem[] => pages.map((entry) => item(entry.key));

const reindexed = (calls: Call[]): string[] =>
	calls.filter((call) => call.method === 'PATCH').map((call) => decodeURIComponent(call.url.pathname));

/** An index with one changed page, which fails to index `failures` times. */
const createFailingApi = (failures: number): ReturnType<typeof createApi> & { pages: BuiltPage[] } => {
	const pages = unchangedPages(3);
	const items = itemsFor(pages);
	pages[1].hash = 'after';
	let attempts = 0;
	const api = createApi(items, (call) => {
		if (call.method === 'POST' || call.method === 'PATCH') {
			attempts++;
			items[1] = item(pages[1].key, 'after', 'error');
			if (attempts > failures) {
				items[1] = item(pages[1].key, 'after');
			}
		}
		return null;
	});
	return { ...api, pages };
};

describe('collectPages', () => {
	test('names leaf pages and section pages', async () => {
		writeLanguages();
		write('en/howto/mcp.md');
		write('en/howto/mcp/index.html');
		write('en/cmd/file/file_new.md');
		write('en/cmd/file/file_new.html');

		const { pages } = await collectPages(root);
		const keys = pages.map((entry) => entry.key).filter((key) => key.startsWith('help-pages/en/'));

		expect(keys.toSorted()).toEqual([
			'help-pages/en/about.md',
			'help-pages/en/cmd/file/file_new.md',
			'help-pages/en/howto/mcp/index.md',
		]);
	});

	test('reads the title, and hashes it with the bytes of the file', async () => {
		writeLanguages();

		const { pages } = await collectPages(root);

		expect(pages.find((entry) => entry.key === 'help-pages/ja/about.md')).toMatchObject({
			title: 'ja [about]',
			hash: createHash('sha256').update('ja [about]\n# ja \\[about\\]\n').digest('hex'),
		});
	});

	test('rejects a page without a title', async () => {
		writeLanguages();
		write('en/broken.md', 'No heading');

		expect(await failureOf(collectPages(root))).toContain('help-pages/en/broken.md has no level-1 heading');
	});

	test('leaves out the third-party licenses', async () => {
		writeLanguages();
		write('en/about/thirdPartyLicenses.md');
		write('ja/about/thirdPartyLicenses.md');

		const { pages, excluded } = await collectPages(root);

		expect(excluded).toBe(2);
		expect(pages).toHaveLength(LANGS.length);
	});

	test('leaves out the pages that only list other pages, and the old feature pages', async () => {
		writeLanguages();
		const expected = await collectPages(root);
		const paths = [
			'index.md',
			'cmd.md',
			'cmd/edit.md',
			'dlg/customize.md',
			'howto/edit.md',
			'plugin/message.md',
			'features/narrowing.md',
			'plugin/cmdid/list.md',
		];
		for (const path of paths) {
			write(`en/${path}`);
		}

		expect(await collectPages(root)).toEqual({ pages: expected.pages, excluded: paths.length });
	});

	test('keeps the pages with text of their own in the same folders', async () => {
		writeLanguages();
		const paths = [
			'cmd/all_keyboard_shortcuts.md',
			'cmd/edit/edit_copy.md',
			'dlg/replace.md',
			'howto/mcp.md',
			'macro/document.md',
			'plugin/cmdid.md',
		];
		for (const path of paths) {
			write(`en/${path}`);
		}

		const { pages, excluded } = await collectPages(root);

		expect(excluded).toBe(0);
		expect(pages).toHaveLength(LANGS.length + paths.length);
	});

	test('leaves out the glossary entries that only refer to another one', async () => {
		writeLanguages();
		write('en/glossary/bom.md', '# BOM\n\nsee [Byte Order Mark](/en/glossary/byteordermark)\n');
		write('ja/glossary/dll.md', '# DLL\n\n[ダイナミック リンク](/ja/glossary/dynamic) を参照してください。\n');
		write(
			'ja/glossary/meta.md',
			'# メタ文字\n\n[正規表現](/ja/glossary/re) の中で使用される特別な意味を持った記号です。\n',
		);
		write('en/glossary/toggle.md', '# Toggle\n\nSwitch.\n');

		const { pages, excluded } = await collectPages(root);
		const keys = pages.map((entry) => entry.key).filter((key) => key.includes('/glossary/'));

		expect(excluded).toBe(2);
		expect(keys.toSorted()).toEqual(['help-pages/en/glossary/toggle.md', 'help-pages/ja/glossary/meta.md']);
	});

	test('rejects a key that Cloudflare would refuse', async () => {
		writeLanguages();
		write(`en/${'a'.repeat(60)}/${'b'.repeat(70)}.md`);

		expect(await failureOf(collectPages(root))).toContain('longer than 128 characters');
	});

	test('rejects a build that lacks a language', async () => {
		writeLanguages();
		rmSync(join(root, 'ko'), { recursive: true });

		expect(await failureOf(collectPages(root))).toContain('No Markdown pages found');
	});
});

describe('planSync', () => {
	test('uploads every page to an empty index', () => {
		const pages = [page('help-pages/en/a.md'), page('help-pages/en/b.md')];

		expect(planSync(pages, [])).toMatchObject({ upload: pages, added: 2, remove: [], unchanged: 0 });
	});

	test('separates new, changed, unchanged, and removed pages', () => {
		const added = page('help-pages/en/new.md');
		const changed = page('help-pages/en/changed.md', 'after');
		const removed = item('help-pages/en/removed.md');

		const plan = planSync(
			[added, changed, page('help-pages/en/same.md')],
			[item('help-pages/en/changed.md', 'before'), item('help-pages/en/same.md'), removed],
		);

		expect(plan).toEqual({
			upload: [added, changed],
			added: 1,
			remove: [removed],
			unchanged: 1,
			pending: [],
			skipped: [],
		});
	});

	test('uploads a page again when indexing it failed or its hash is missing', () => {
		const failed = page('help-pages/en/failed.md');
		const unknown = page('help-pages/en/unknown.md');

		const plan = planSync([failed, unknown], [item(failed.key, 'same', 'error'), item(unknown.key, null)]);

		expect(plan.upload).toEqual([failed, unknown]);
	});

	test('leaves a page alone while it is being indexed without a hash', () => {
		const plan = planSync([page('help-pages/en/a.md')], [item('help-pages/en/a.md', null, 'queued')]);

		expect(plan).toMatchObject({ upload: [], pending: ['help-pages/en/a.md'], unchanged: 0 });
	});

	test('uploads a page that changed again while it was being indexed', () => {
		const plan = planSync([page('help-pages/en/a.md', 'after')], [item('help-pages/en/a.md', 'before', 'running')]);

		expect(plan.upload).toHaveLength(1);
	});

	test('reports a page that AI Search skipped without uploading it again', () => {
		const plan = planSync([page('help-pages/en/a.md')], [item('help-pages/en/a.md', 'same', 'skipped')]);

		expect(plan).toMatchObject({ upload: [], skipped: ['help-pages/en/a.md'], unchanged: 1 });
	});
});

describe('bulkProblem', () => {
	test('accepts exactly half and refuses more', () => {
		expect(bulkProblem({ uploads: 5, pages: 10, removals: 5, items: 10 })).toBeNull();
		expect(bulkProblem({ uploads: 7100, pages: 12265, removals: 0, items: 12265 })).toBe(
			'Refusing to upload 7100 of 12265 pages (limit 50%). Check the build, then rerun with --allow-bulk.',
		);
		expect(bulkProblem({ uploads: 0, pages: 10, removals: 6, items: 10 })).toStartWith('Refusing to delete 6 of 10');
	});
});

describe('runSync', () => {
	test('uploads only the changed page, with its hash and title', async () => {
		const pages = unchangedPages(3);
		const { client, calls } = createApi(itemsFor(pages));
		pages[1].hash = 'after';

		const result = await run(client, pages);

		expect(result).toEqual({ uploaded: 1, deleted: 0, failed: [] });
		const [upload] = changes(calls);
		const file = fileOf(upload);
		expect(file.name).toBe('help-pages/en/page_1.md');
		expect(file.type).toStartWith('text/markdown');
		expect(await file.text()).toBe('# help-pages/en/page_1.md\n');
		expect(upload.body?.get('metadata')).toBe('{"content_hash":"after","title":"help-pages/en/page_1.md"}');
	});

	test('changes nothing when the index is up to date', async () => {
		const pages = unchangedPages(120);
		const { client, calls } = createApi(itemsFor(pages));

		expect(await run(client, pages)).toEqual({ uploaded: 0, deleted: 0, failed: [] });
		expect(changes(calls)).toEqual([]);
	});

	test('deletes a removed page, after the uploads', async () => {
		const pages = unchangedPages(3);
		const { client, calls } = createApi([...itemsFor(pages), item('help-pages/en/gone.md')]);
		pages[0].hash = 'after';

		await run(client, pages);

		expect(changes(calls).map((call) => call.method)).toEqual(['POST', 'DELETE']);
		expect(deletedPaths(calls)[0]).toEndWith('/items/id-help-pages/en/gone.md');
	});

	test('leaves the pages of the website alone', async () => {
		const pages = unchangedPages(2);
		const { client, calls } = createApi([...itemsFor(pages), item('emeditor-site/en/faq.md')]);
		const log: string[] = [];

		expect(await run(client, pages, {}, log)).toEqual({ uploaded: 0, deleted: 0, failed: [] });
		expect(changes(calls)).toEqual([]);
		expect(log).toContain('Indexed pages: 2');
	});

	test('stops without changes when the list of indexed pages is incomplete', async () => {
		const pages = unchangedPages(3);
		const { client, calls } = createApi([], (call) => {
			if (call.url.searchParams.has('page')) {
				return Response.json({ result: [], result_info: { total_count: 3 } });
			}
			return null;
		});

		expect(await failureOf(run(client, pages, { allowBulk: true }))).toContain('incomplete 3 times');
		expect(changes(calls)).toEqual([]);
	});

	test('refuses a bulk upload unless it is allowed', async () => {
		const pages = unchangedPages(4);
		const { client, calls } = createApi([]);

		expect(await failureOf(run(client, pages))).toContain('Refusing to upload 4 of 4 pages');
		expect(changes(calls)).toEqual([]);

		expect(await run(client, pages, { allowBulk: true })).toMatchObject({ uploaded: 4 });
	});

	test('caps the uploads and deletes nothing with a limit', async () => {
		const pages = unchangedPages(4);
		const { client, calls } = createApi([item('help-pages/en/gone.md')]);

		expect(await run(client, pages, { limit: 2 })).toEqual({ uploaded: 2, deleted: 0, failed: [] });
		expect(changes(calls)).toHaveLength(2);
	});

	test('changes nothing in a dry run', async () => {
		const pages = unchangedPages(2);
		const { client, calls } = createApi([item('help-pages/en/gone.md')]);
		const log: string[] = [];

		await run(client, pages, { dryRun: true }, log);

		expect(changes(calls)).toEqual([]);
		expect(log).toContain('  help-pages/en/page_0.md');
		expect(log).toContain('  help-pages/en/gone.md');
		expect(log.at(-1)).toStartWith('A real run would stop: Refusing to upload 2 of 2 pages');
	});

	test('waits for earlier uploads to be indexed before comparing', async () => {
		const pages = unchangedPages(1);
		const items = [item(pages[0].key, null, 'queued')];
		let checks = 0;
		const { client, calls } = createApi(items, (call) => {
			if (call.url.searchParams.get('status') === 'queued') {
				checks++;
				if (checks === 3) {
					items[0] = item(pages[0].key);
				}
			}
			return null;
		});

		expect(await run(client, pages)).toEqual({ uploaded: 0, deleted: 0, failed: [] });
		expect(checks).toBe(3);
		expect(changes(calls)).toEqual([]);
	});
});

describe('failed indexing', () => {
	test('indexes a failed page again without uploading it again', async () => {
		const { client, calls, pages } = createFailingApi(2);
		const log: string[] = [];

		expect(await run(client, pages, {}, log)).toEqual({ uploaded: 1, deleted: 0, failed: [] });
		expect(uploadedKeys(calls)).toEqual(['help-pages/en/page_1.md']);
		expect(reindexed(calls)).toHaveLength(2);
		expect(reindexed(calls)[0]).toEndWith('/items/id-help-pages/en/page_1.md');
		expect(log.at(-1)).toBe('Cloudflare failed to index 1 pages. Retry 2 of 3.');
	});

	test('reports a page that still fails after three retries', async () => {
		const { client, calls, pages } = createFailingApi(Infinity);

		const result = await run(client, pages);

		expect(result.failed).toEqual(['help-pages/en/page_1.md: Cloudflare failed to index it after 3 retries.']);
		expect(reindexed(calls)).toHaveLength(3);
	});

	test('leaves the failed pages of the other site alone', async () => {
		const pages = unchangedPages(3);
		const { client, calls } = createApi([...itemsFor(pages), item('emeditor-site/en/faq.md', 'same', 'error')]);
		pages[0].hash = 'after';

		expect(await run(client, pages)).toEqual({ uploaded: 1, deleted: 0, failed: [] });
		expect(reindexed(calls)).toEqual([]);
	});

	test('finds failed pages beyond the first page of the list', async () => {
		const items = Array.from({ length: 70 }, (_, index) => item(`help-pages/en/page_${index}.md`, 'same', 'error'));
		const { client } = createApi(items);

		expect(await client.listFailed()).toHaveLength(70);
	});

	test('stops waiting when the index stays busy', async () => {
		const pages = unchangedPages(3);
		const { client } = createApi([...itemsFor(pages), item('emeditor-site/en/faq.md', null, 'queued')]);
		pages[0].hash = 'after';
		const log: string[] = [];

		expect(await run(client, pages, {}, log)).toMatchObject({ uploaded: 1, failed: [] });
		expect(log.at(-1)).toStartWith('1 pages are still being indexed.');
	});
});

describe('failed requests', () => {
	test('retries after the delay Cloudflare names', async () => {
		let refused = false;
		const { client, calls, sleeps } = createApi([], (call) => {
			if (call.method === 'POST' && !refused) {
				refused = true;
				return errorResponse(429, 7095, { 'Retry-After': '7' });
			}
			return null;
		});

		await client.upload(page('help-pages/en/a.md'));

		expect(uploadedKeys(calls)).toEqual(['help-pages/en/a.md', 'help-pages/en/a.md']);
		expect(sleeps).toContain(7000);
	});

	test('reports a page that keeps failing, and uploads the others', async () => {
		const pages = unchangedPages(3);
		const { client, calls } = createApi([], (call) => {
			if (call.method === 'POST' && uploadedKeys([call])[0] === 'help-pages/en/page_1.md') {
				return errorResponse(500, 7001);
			}
			return null;
		});

		const result = await run(client, pages, { allowBulk: true });

		expect(result.uploaded).toBe(2);
		expect(result.failed).toEqual(['help-pages/en/page_1.md: Cloudflare answered 500: failed (7001)']);
		expect(uploadedKeys(calls).filter((key) => key === 'help-pages/en/page_1.md')).toHaveLength(5);
	});

	test('stops at once when a quota is used up', async () => {
		const pages = unchangedPages(40);
		const { client, calls } = createApi([], (call) => {
			if (call.method === 'POST') {
				return errorResponse(429, 7116);
			}
			return null;
		});

		expect(await failureOf(run(client, pages, { allowBulk: true }))).toContain('quota is used up');
		expect(changes(calls).length).toBeLessThanOrEqual(4);
	});

	test('names the token when Cloudflare refuses it', async () => {
		const { client } = createApi([], () => errorResponse(403, 10000));

		expect(await failureOf(client.listItems())).toContain('Check the permissions of CLOUDFLARE_AI_SEARCH_API_TOKEN');
	});

	test('replaces an item when its key is refused as a duplicate', async () => {
		let refused = false;
		const { client, calls } = createApi([item('help-pages/en/a.md')], (call) => {
			if (call.method === 'POST' && !refused) {
				refused = true;
				return errorResponse(409, 7042);
			}
			return null;
		});

		await client.upload(page('help-pages/en/a.md', 'after'));

		expect(changes(calls).map((call) => call.method)).toEqual(['POST', 'DELETE', 'POST']);
		expect(deletedPaths(calls)[0]).toEndWith('/items/id-help-pages/en/a.md');
	});

	test('stops when Cloudflare stores a page under another key', async () => {
		const { client } = createApi([], (call) => {
			if (call.method === 'POST') {
				return Response.json({ result: { id: 'new', key: 'a.md', status: 'queued', metadata: null } });
			}
			return null;
		});

		expect(await failureOf(client.upload(page('help-pages/en/a.md')))).toContain('under another key: a.md');
	});

	test('treats a page that is already gone as deleted', async () => {
		const { client, calls } = createApi([], () => errorResponse(404, 7003));

		await client.delete('gone');

		expect(calls).toHaveLength(1);
	});
});
