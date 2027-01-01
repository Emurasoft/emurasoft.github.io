import { Glob } from 'bun';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mapConcurrent } from '../../src/lib/concurrency';
import { extractTitle } from '../../src/lib/content-index';
import { describeError } from '../../src/lib/errors';
import { LANGS } from '../../src/lib/langs';
import { toPosixPath } from './paths';

// AI Search indexes, and bills for, every file it receives, even one it already
// holds. Each upload therefore stores the page's hash in the item's metadata,
// and a later run uploads only the pages whose hash differs. The index is the
// only record of what it holds, so an interrupted run is completed by the next.

/** Changing this name, or the instance's metadata schema, re-indexes every page. */
const HASH_FIELD = 'content_hash';
/** The help MCP server ranks pages by this field and shows it in the results. */
const TITLE_FIELD = 'title';

/** Pages left out of the index, relative to the language folder. Other pages have all that these say. */
const EXCLUDED_PAGES = new Set([
	'about/thirdPartyLicenses.md',
	'howto/view/view_toolbarlist.md',
	'plugin/cmdid/list.md',
]);
/** The announcements of the features that were new in versions 4 to 14. The current pages replace them. */
const EXCLUDED_FOLDER = 'features/';
/**
 * The pages that only list links. They hold the words of every page they link
 * to, so in a search they take the place of the page that has the answer. Many
 * section pages have text of their own, such as `howto/mcp.md` and the objects
 * of the macro reference, so each page to leave out is named here.
 */
const INDEX_PAGE_PATTERNS = [
	/^(?:index|cmd|dlg|glossary|history|howto|link|macro|notice|plugin)\.md$/,
	/^cmd\/(?!all_keyboard_shortcuts|common_keyboard_shortcuts)[^/]+\.md$/,
	/^dlg\/(?:combine_files|customize|macro_customize|properties|split_to_files)\.md$/,
	/^howto\/(?:ai|customize|edit|file|macro|plugin|search|view|window)\.md$/,
	/^macro\/(?:const|tutorial)\.md$/,
	/^plugin\/(?:const|macro|message|plugin_message|structure|tutorial)\.md$/,
];
/**
 * A glossary entry with a link and at most this many letters besides it only
 * says "see" another entry. Which entries do so differs between the languages.
 * These have up to 9 letters, and the shortest definition with a link has 21.
 */
const MAX_REFERENCE_LETTERS = 15;

const INSTANCE = 'emeditor-search';
/**
 * The folder of the index that this script owns. The website repository uploads
 * its pages to another folder, and this script must never change those.
 */
const KEY_PREFIX = 'help-pages/';
const MAX_KEY_LENGTH = 128;
const LIST_PAGE_SIZE = 50;
const LIST_ATTEMPTS = 3;
const CONCURRENCY = 4;
// Cloudflare allows about 1,200 API requests in five minutes.
const REQUESTS_PER_SECOND = 3.5;
const REQUEST_TIMEOUT_MS = 60_000;
const MAX_ATTEMPTS = 5;
const SETTLE_CHECKS = 20;
const SETTLE_INTERVAL_MS = 30_000;
/** How often an upload that Cloudflare failed to index is indexed again. */
const MAX_INDEX_RETRIES = 3;
// A shortage of capacity at Cloudflare lasts a while, so each retry waits longer.
const INDEX_RETRY_DELAY_MS = 60_000;
// A release can change thousands of pages, which take long to index.
const INDEX_RETRY_CHECKS = 60;
const BULK_LIMIT = 0.5;
// A long outage would otherwise retry every remaining page in turn.
const MAX_FAILED_PAGES = 20;
const PREVIEW_KEYS = 20;
const PROGRESS_INTERVAL = 500;

const KEY_EXISTS = 7042;
/** Errors that every other page would meet too, with what to do about them. */
const FATAL_CODES = new Map([
	[7002, `The instance ${INSTANCE} does not exist.`],
	[7032, `The instance ${INSTANCE} is paused, and a paused instance refuses uploads.`],
	[7053, `The instance ${INSTANCE} has no built-in storage.`],
	[7112, 'A monthly AI Search quota is used up.'],
	[7116, 'A monthly AI Search quota is used up.'],
]);

export interface BuiltPage {
	key: string;
	file: string;
	title: string;
	hash: string;
}

export interface IndexedItem {
	id: string;
	key: string;
	status: string;
	hash: string | null;
}

export interface SyncPlan {
	upload: BuiltPage[];
	/** How many of the uploads are pages the index does not hold yet. */
	added: number;
	remove: IndexedItem[];
	unchanged: number;
	/** Pages whose item is still being indexed, so its hash is not known yet. */
	pending: string[];
	/** Unchanged pages that AI Search declined to index. */
	skipped: string[];
}

export interface SyncOptions {
	dryRun: boolean;
	allowBulk: boolean;
	/** Upload at most this many pages, and delete nothing. */
	limit: number | null;
}

export interface SyncResult {
	uploaded: number;
	deleted: number;
	failed: string[];
}

/** An error that stops the run, because no other page would succeed either. */
export class FatalSyncError extends Error {}

class ApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly codes: readonly number[],
	) {
		super(message);
	}
}

/**
 * The item key of a built Markdown file. The build writes a section page as
 * `cmd.md`, but the help MCP server turns a key back into a page URL, and only
 * `cmd/index.md` gives it the section's trailing slash.
 */
const itemKey = (root: string, file: string): string => {
	const base = file.slice(0, -'.md'.length);
	if (existsSync(join(root, base, 'index.html'))) {
		return `${KEY_PREFIX}${base}/index.md`;
	}
	return `${KEY_PREFIX}${file}`;
};

/** The hash covers the title too, so a change to how titles are read uploads the pages it affects. */
const hashPage = (title: string, content: Buffer): string =>
	createHash('sha256').update(`${title}\n`).update(content).digest('hex');

/** Whether the page is a glossary entry that only refers to another one. */
const isGlossaryReference = (path: string, markdown: string): boolean => {
	if (!path.startsWith('glossary/') || !markdown.includes('](')) {
		return false;
	}
	const letters = markdown
		.replaceAll(/^#.*$/gm, '')
		.replaceAll(/\[[^\]]*\]\([^)]*\)/g, '')
		.replaceAll(/[^\p{L}\p{N}]/gu, '');
	return letters.length <= MAX_REFERENCE_LETTERS;
};

const isExcluded = (path: string, markdown: string): boolean =>
	EXCLUDED_PAGES.has(path) ||
	path.startsWith(EXCLUDED_FOLDER) ||
	INDEX_PAGE_PATTERNS.some((pattern) => pattern.test(path)) ||
	isGlossaryReference(path, markdown);

/** Every page of the built site that belongs in the index. */
export const collectPages = async (root: string): Promise<{ pages: BuiltPage[]; excluded: number }> => {
	const pages: BuiltPage[] = [];
	let excluded = 0;
	for (const lang of LANGS) {
		const directory = join(root, lang);
		const countBefore = pages.length;
		if (existsSync(directory)) {
			for await (const relative of new Glob('**/*.md').scan({ cwd: directory })) {
				const path = toPosixPath(relative);
				const file = join(directory, relative);
				const content = await readFile(file);
				const markdown = content.toString('utf8');
				if (isExcluded(path, markdown)) {
					excluded++;
					continue;
				}
				const key = itemKey(root, `${lang}/${path}`);
				if (key.length > MAX_KEY_LENGTH) {
					throw new Error(`The key is longer than ${MAX_KEY_LENGTH} characters: ${key}`);
				}
				const title = extractTitle(markdown, key);
				pages.push({ key, file, title, hash: hashPage(title, content) });
			}
		}
		// A missing language would otherwise look like thousands of removed pages.
		if (pages.length === countBefore) {
			throw new Error(`No Markdown pages found in ${directory}. Run \`bun run build\` first.`);
		}
	}
	return { pages, excluded };
};

const isBeingIndexed = (item: IndexedItem): boolean => item.status === 'queued' || item.status === 'running';

/** Compare the built pages with the index. */
export const planSync = (pages: readonly BuiltPage[], items: readonly IndexedItem[]): SyncPlan => {
	const plan: SyncPlan = { upload: [], added: 0, remove: [], unchanged: 0, pending: [], skipped: [] };
	const itemsByKey = new Map(items.map((item) => [item.key, item]));
	for (const page of pages) {
		const item = itemsByKey.get(page.key);
		itemsByKey.delete(page.key);
		if (item === undefined) {
			plan.upload.push(page);
			plan.added++;
			continue;
		}
		if (item.hash === null && isBeingIndexed(item)) {
			plan.pending.push(page.key);
			continue;
		}
		if (item.status === 'error' || item.hash !== page.hash) {
			plan.upload.push(page);
			continue;
		}
		if (item.status === 'skipped') {
			plan.skipped.push(page.key);
		}
		plan.unchanged++;
	}
	plan.remove = [...itemsByKey.values()];
	return plan;
};

interface BulkCounts {
	uploads: number;
	pages: number;
	removals: number;
	items: number;
}

/** Why a run is too large to be an ordinary release, or null when it is not. */
export const bulkProblem = ({ uploads, pages, removals, items }: BulkCounts): string | null => {
	const limit = `(limit ${BULK_LIMIT * 100}%). Check the build, then rerun with --allow-bulk.`;
	if (uploads > pages * BULK_LIMIT) {
		return `Refusing to upload ${uploads} of ${pages} pages ${limit}`;
	}
	if (removals > items * BULK_LIMIT) {
		return `Refusing to delete ${removals} of ${items} indexed pages ${limit}`;
	}
	return null;
};

interface ApiItem {
	id: string;
	key: string;
	status: string;
	metadata: Record<string, unknown> | null;
}

interface ApiResponse<T> {
	result: T;
	result_info?: { total_count: number };
	errors?: { code: number; message: string }[];
}

interface ClientOptions {
	accountId: string;
	token: string;
	fetch?: (url: string, init: RequestInit) => Promise<Response>;
	sleep?: (milliseconds: number) => Promise<void>;
}

const toIndexedItem = (item: ApiItem): IndexedItem => {
	const hash = item.metadata?.[HASH_FIELD];
	if (typeof hash === 'string') {
		return { id: item.id, key: item.key, status: item.status, hash };
	}
	return { id: item.id, key: item.key, status: item.status, hash: null };
};

const toApiError = async (response: Response): Promise<ApiError> => {
	let errors: { code: number; message: string }[] = [];
	try {
		const body = (await response.json()) as Partial<ApiResponse<unknown>>;
		errors = body.errors ?? [];
	} catch {
		// A gateway error has an HTML body; the status still says what happened.
	}
	const details = errors.map((error) => `${error.message} (${error.code})`).join(', ');
	return new ApiError(
		`Cloudflare answered ${response.status}: ${details || response.statusText}`,
		response.status,
		errors.map((error) => error.code),
	);
};

const throwIfFatal = (error: ApiError): void => {
	if (error.status === 401 || error.status === 403) {
		throw new FatalSyncError(`Check the permissions of CLOUDFLARE_AI_SEARCH_API_TOKEN. ${error.message}`);
	}
	for (const code of error.codes) {
		const advice = FATAL_CODES.get(code);
		if (advice !== undefined) {
			throw new FatalSyncError(`${advice} ${error.message}`);
		}
	}
};

/** Wait 2, 4, 8, then 16 seconds, unless the server names a delay. */
const retryDelay = (attempt: number, response: Response | null): number => {
	const seconds = Number.parseInt(response?.headers.get('retry-after') ?? '', 10);
	if (seconds > 0) {
		return seconds * 1000;
	}
	return 2 ** attempt * 1000;
};

/** The AI Search Items API, for the instance the help MCP server searches. */
export class SearchClient {
	readonly #baseUrl: string;
	readonly #token: string;
	readonly #fetch: (url: string, init: RequestInit) => Promise<Response>;
	readonly #sleep: (milliseconds: number) => Promise<void>;
	#nextStart = 0;

	constructor({ accountId, token, fetch: fetchUrl = fetch, sleep = Bun.sleep }: ClientOptions) {
		this.#baseUrl = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai-search/namespaces/default/instances/${INSTANCE}/items`;
		this.#token = token;
		this.#fetch = fetchUrl;
		this.#sleep = sleep;
	}

	/**
	 * Every item in this script's folder. Fails rather than return a list with
	 * gaps, which only the total of the whole index can show.
	 */
	async listItems(): Promise<IndexedItem[]> {
		for (let attempt = 1; attempt <= LIST_ATTEMPTS; attempt++) {
			const first = await this.#listPage(1);
			const total = first.total;
			const items = new Map(first.items.map((item) => [item.key, item]));
			const pageNumbers: number[] = [];
			for (let page = 2; page <= Math.ceil(total / LIST_PAGE_SIZE); page++) {
				pageNumbers.push(page);
			}
			await mapConcurrent(pageNumbers, CONCURRENCY, async (page) => {
				const next = await this.#listPage(page);
				for (const item of next.items) {
					items.set(item.key, item);
				}
			});
			if (items.size === total) {
				return [...items.values()].filter((item) => item.key.startsWith(KEY_PREFIX));
			}
		}
		// A page missing from the list would be uploaded and indexed again.
		throw new FatalSyncError(`The list of indexed pages was incomplete ${LIST_ATTEMPTS} times. Nothing was changed.`);
	}

	/** How many uploaded items of the whole index are still being indexed. */
	async countBeingIndexed(): Promise<number> {
		let count = 0;
		for (const status of ['queued', 'running']) {
			const body = await this.#request<ApiItem[]>(`?source=builtin&status=${status}&per_page=5`, () => ({}));
			count += body.result_info?.total_count ?? 0;
		}
		return count;
	}

	/** The pages in this script's folder that Cloudflare failed to index. */
	async listFailed(): Promise<IndexedItem[]> {
		const failed: IndexedItem[] = [];
		for (let page = 1; ; page++) {
			const { items, total } = await this.#listPage(page, '&status=error');
			failed.push(...items.filter((item) => item.key.startsWith(KEY_PREFIX)));
			if (page * LIST_PAGE_SIZE >= total) {
				return failed;
			}
		}
	}

	/** Index a page that Cloudflare already holds, without uploading it again. */
	async reindex(id: string): Promise<void> {
		// The type of the blob becomes the content type of the request.
		const body = new Blob([JSON.stringify({ next_action: 'INDEX' })], { type: 'application/json' });
		await this.#request(`/${encodeURIComponent(id)}`, () => ({ method: 'PATCH', body }));
	}

	async upload(page: BuiltPage): Promise<void> {
		try {
			await this.#post(page);
		} catch (error) {
			if (!(error instanceof ApiError) || !error.codes.includes(KEY_EXISTS)) {
				throw error;
			}
			await this.#deleteKey(page.key);
			await this.#post(page);
		}
	}

	async delete(id: string): Promise<void> {
		try {
			await this.#request(`/${encodeURIComponent(id)}`, () => ({ method: 'DELETE' }));
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) {
				return;
			}
			throw error;
		}
	}

	async #listPage(page: number, filter = ''): Promise<{ items: IndexedItem[]; total: number }> {
		const query = `?source=builtin&sort_by=modified_at&per_page=${LIST_PAGE_SIZE}&page=${page}${filter}`;
		const body = await this.#request<ApiItem[]>(query, () => ({}));
		if (body.result_info === undefined) {
			throw new FatalSyncError('Cloudflare did not say how many pages are indexed. Nothing was changed.');
		}
		return { items: body.result.map(toIndexedItem), total: body.result_info.total_count };
	}

	async #post(page: BuiltPage): Promise<void> {
		const content = await Bun.file(page.file).arrayBuffer();
		const body = await this.#request<ApiItem>('', () => {
			const form = new FormData();
			form.append('file', new Blob([content], { type: 'text/markdown' }), page.key);
			form.append('metadata', JSON.stringify({ [HASH_FIELD]: page.hash, [TITLE_FIELD]: page.title }));
			return { method: 'POST', body: form };
		});
		// Under another key the page would look new, and be uploaded, on every run.
		if (body.result.key !== page.key) {
			throw new FatalSyncError(`Cloudflare stored ${page.key} under another key: ${body.result.key}`);
		}
	}

	async #deleteKey(key: string): Promise<void> {
		const body = await this.#request<ApiItem[]>(`?source=builtin&key=${encodeURIComponent(key)}`, () => ({}));
		for (const item of body.result) {
			await this.delete(item.id);
		}
	}

	/** Send a request, and retry it when the failure may pass. */
	async #request<T>(path: string, createInit: () => RequestInit): Promise<ApiResponse<T>> {
		for (let attempt = 1; ; attempt++) {
			await this.#waitForTurn();
			let response: Response | null = null;
			let failure: unknown;
			try {
				response = await this.#fetch(`${this.#baseUrl}${path}`, {
					...createInit(),
					headers: { Authorization: `Bearer ${this.#token}` },
					signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
				});
				if (response.ok) {
					return (await response.json()) as ApiResponse<T>;
				}
			} catch (error) {
				failure = error;
			}
			if (response !== null && !response.ok) {
				const apiError = await toApiError(response);
				throwIfFatal(apiError);
				if (apiError.status !== 429 && apiError.status < 500) {
					throw apiError;
				}
				failure = apiError;
			}
			if (attempt === MAX_ATTEMPTS) {
				throw failure;
			}
			await this.#sleep(retryDelay(attempt, response));
		}
	}

	/** Space out the start of every request, whichever worker sends it. */
	async #waitForTurn(): Promise<void> {
		const now = performance.now();
		const start = Math.max(now, this.#nextStart);
		this.#nextStart = start + 1000 / REQUESTS_PER_SECOND;
		if (start > now) {
			await this.#sleep(start - now);
		}
	}
}

interface SyncInput {
	client: SearchClient;
	pages: readonly BuiltPage[];
	options: SyncOptions;
	log: (message: string) => void;
	sleep?: (milliseconds: number) => Promise<void>;
}

/** Wait until nothing is being indexed, or the checks run out. Returns how many pages are left. */
const waitForIndexing = async ({ client, log, sleep = Bun.sleep }: SyncInput, checks: number): Promise<number> => {
	let count = await client.countBeingIndexed();
	for (let check = 0; check < checks && count > 0; check++) {
		log(`Waiting for ${count} pages that are still being indexed.`);
		await sleep(SETTLE_INTERVAL_MS);
		count = await client.countBeingIndexed();
	}
	return count;
};

const logKeys = (log: (message: string) => void, title: string, keys: readonly string[]): void => {
	if (keys.length === 0) {
		return;
	}
	log(`${title}:`);
	for (const key of keys.slice(0, PREVIEW_KEYS)) {
		log(`  ${key}`);
	}
	if (keys.length > PREVIEW_KEYS) {
		log(`  ... and ${keys.length - PREVIEW_KEYS} more`);
	}
};

/** Run `action` for every entry, collecting failures until one is fatal. */
const applyToAll = async <T extends { key: string }>(
	entries: readonly T[],
	failed: string[],
	log: (message: string) => void,
	action: (entry: T) => Promise<void>,
): Promise<number> => {
	let done = 0;
	const stop: { error: FatalSyncError | null } = { error: null };
	await mapConcurrent(entries, CONCURRENCY, async (entry) => {
		// The other workers keep taking entries after one of them fails.
		if (stop.error !== null) {
			return;
		}
		try {
			await action(entry);
			done++;
			if (done % PROGRESS_INTERVAL === 0) {
				log(`${done} of ${entries.length} done.`);
			}
		} catch (error) {
			if (error instanceof FatalSyncError) {
				stop.error = error;
				return;
			}
			failed.push(`${entry.key}: ${describeError(error)}`);
			if (failed.length >= MAX_FAILED_PAGES) {
				stop.error = new FatalSyncError(
					`Stopped after ${failed.length} failed pages. The last one was ${failed.at(-1)}`,
				);
			}
		}
	});
	if (stop.error !== null) {
		throw stop.error;
	}
	return done;
};

/**
 * Index the pages again that Cloudflare failed to index, which it does not do
 * by itself. Returns a message for each page that still fails.
 */
const retryFailedPages = async (input: SyncInput): Promise<string[]> => {
	const { client, log, sleep = Bun.sleep } = input;
	for (let retry = 1; ; retry++) {
		// The status of a page changes a moment after the request.
		await sleep(SETTLE_INTERVAL_MS);
		const waiting = await waitForIndexing(input, INDEX_RETRY_CHECKS);
		const items = await client.listFailed();
		if (items.length === 0 || retry > MAX_INDEX_RETRIES) {
			if (waiting > 0) {
				log(`${waiting} pages are still being indexed. The next run uploads a page again if that fails.`);
			}
			return items.map((item) => `${item.key}: Cloudflare failed to index it after ${MAX_INDEX_RETRIES} retries.`);
		}
		log(`Cloudflare failed to index ${items.length} pages. Retry ${retry} of ${MAX_INDEX_RETRIES}.`);
		await sleep(retry * INDEX_RETRY_DELAY_MS);
		// A page whose request fails keeps its status, so the next round finds it again.
		await applyToAll(items, [], log, (item) => client.reindex(item.id));
	}
};

/** Bring the index in line with the built pages. */
export const runSync = async (input: SyncInput): Promise<SyncResult> => {
	const { client, pages, options, log } = input;
	if (!options.dryRun) {
		// The hashes of an earlier run's uploads are known once they are indexed.
		await waitForIndexing(input, SETTLE_CHECKS);
	}
	const items = await client.listItems();
	const plan = planSync(pages, items);
	log(`Indexed pages: ${items.length}`);
	log(
		`Upload: ${plan.upload.length} (${plan.added} new, ${plan.upload.length - plan.added} changed)   Delete: ${plan.remove.length}   Unchanged: ${plan.unchanged}   Pending: ${plan.pending.length}`,
	);
	logKeys(log, 'Not indexed by AI Search', plan.skipped);

	let { upload, remove } = plan;
	if (options.limit !== null) {
		upload = upload.slice(0, options.limit);
		remove = [];
		log(`Limited to ${upload.length} uploads and no deletions.`);
	}
	const problem = bulkProblem({
		uploads: upload.length,
		pages: pages.length,
		removals: remove.length,
		items: items.length,
	});
	const failed: string[] = [];
	if (options.dryRun) {
		logKeys(
			log,
			'To upload',
			upload.map((page) => page.key),
		);
		logKeys(
			log,
			'To delete',
			remove.map((item) => item.key),
		);
		if (problem !== null && !options.allowBulk) {
			log(`A real run would stop: ${problem}`);
		}
		return { uploaded: 0, deleted: 0, failed };
	}
	if (problem !== null && !options.allowBulk) {
		throw new FatalSyncError(problem);
	}

	// Uploads go first: an interrupted run then leaves extra pages, not gaps.
	const uploaded = await applyToAll(upload, failed, log, (page) => client.upload(page));
	const deleted = await applyToAll(remove, failed, log, (item) => client.delete(item.id));
	if (uploaded > 0) {
		failed.push(...(await retryFailedPages(input)));
	}
	return { uploaded, deleted, failed };
};
