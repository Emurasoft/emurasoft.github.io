import {
	HTML_LANG,
	SEARCH_STATUS_LOADING,
	SEARCH_STATUS_NO_RESULTS,
	SEARCH_STATUS_RESULTS,
	SEARCH_STATUS_TRUNCATED,
	SEARCH_UNAVAILABLE,
} from '../i18n/ui';
import { isLang, type Lang } from '../lib/langs';
import { localSearchHref, webSearchHref } from '../lib/search-links';

interface ResultData {
	url: string;
	excerpt: string;
	meta: Partial<Record<string, string>>;
}

interface Result {
	data(): Promise<ResultData>;
}

interface SearchResponse {
	results: Result[];
	unfilteredResultCount: number;
}

interface RankingOptions {
	termFrequency?: number;
	termSimilarity?: number;
	pageLength?: number;
	termSaturation?: number;
	diacriticSimilarity?: number;
	metaWeights?: Record<string, number>;
}

interface Instance {
	init(): Promise<void>;
	options(options: { ranking?: RankingOptions }): Promise<void>;
	search(query: string): Promise<SearchResponse>;
}

interface Runtime {
	createInstance(options: { basePath: string; baseUrl: string; noWorker: boolean }): Instance;
}

declare global {
	interface Window {
		__pagefindRuntime?: Runtime;
		__PAGEFIND_LOCAL_FILES?: Record<string, Record<string, string>>;
	}
}

const DEBOUNCE_MS = 250;
const RESULT_LIMIT = 20;
/** A host Pagefind never fetches from the network; the compiled index answers it. */
const LOCAL_ORIGIN = 'https://help-local.invalid/';
/**
 * Pagefind's defaults favor short pages and count a title match at 5. Command
 * pages are short, so an unrelated command can outrank the page a query names.
 * Doubling the title weight and lowering `pageLength` reduce that bias;
 * command-page boilerplate headings are left out of the index at build time.
 */
const SEARCH_RANKING: RankingOptions = {
	metaWeights: { title: 10 },
	pageLength: 0.4,
};

interface PageState {
	lang: Lang;
	form: HTMLFormElement;
	input: HTMLInputElement;
	status: HTMLElement;
	list: HTMLElement;
}

let page: PageState | null = null;
let environment: Promise<Instance> | null = null;
let currentRequest = 0;
let debounceTimer: number | null = null;
let fetchPatched = false;

const start = (): void => {
	const form = document.getElementById('search-form');
	const input = document.getElementById('search-page-input');
	const status = document.getElementById('search-status');
	const list = document.getElementById('search-results');
	if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement) || status === null || list === null) {
		return;
	}
	const rawLang = form.dataset.lang;
	let lang: Lang = 'en';
	if (rawLang !== undefined && isLang(rawLang)) {
		lang = rawLang;
	}
	page = { lang, form, input, status, list };

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		cancelDebounce();
		const query = input.value.trim();
		updateUrl(query);
		void search(query);
	});
	input.addEventListener('input', () => {
		cancelDebounce();
		const query = input.value.trim();
		if (query === '') {
			currentRequest += 1;
			clearResults();
			status.textContent = '';
			updateUrl('');
			return;
		}
		debounceTimer = window.setTimeout(() => {
			debounceTimer = null;
			void search(query);
		}, DEBOUNCE_MS);
	});

	const initial = initialQuery();
	if (initial !== '') {
		input.value = initial;
		void search(initial.trim());
	}
};

const cancelDebounce = (): void => {
	if (debounceTimer !== null) {
		clearTimeout(debounceTimer);
		debounceTimer = null;
	}
};

const initialQuery = (): string => {
	const fromSearch = new URLSearchParams(location.search).get('q');
	if (fromSearch !== null && fromSearch.trim() !== '') {
		return fromSearch;
	}
	const fromHash = new URLSearchParams(location.hash.slice(1)).get('q');
	if (fromHash !== null && fromHash.trim() !== '') {
		return fromHash;
	}
	return '';
};

const isLocal = (): boolean => {
	return location.protocol === 'file:';
};

const updateUrl = (query: string): void => {
	if (isLocal()) {
		// History on file:// is unreliable in Chromium, and the page reads the
		// query from the input once it is open.
		return;
	}
	const url = new URL(location.href);
	if (query === '') {
		url.searchParams.delete('q');
	} else {
		url.searchParams.set('q', query);
	}
	history.replaceState(null, '', url);
};

const search = async (query: string): Promise<void> => {
	if (page === null) {
		return;
	}
	if (query === '') {
		clearResults();
		page.status.textContent = '';
		return;
	}
	currentRequest += 1;
	const requestId = currentRequest;
	page.status.textContent = SEARCH_STATUS_LOADING[page.lang];
	clearResults();
	try {
		const instance = await getEnvironment(page.lang);
		if (requestId !== currentRequest) {
			return;
		}
		const response = await instance.search(query);
		if (requestId !== currentRequest) {
			return;
		}
		await renderResults(response.results.slice(0, RESULT_LIMIT), query, response.unfilteredResultCount, requestId);
	} catch {
		if (requestId !== currentRequest) {
			return;
		}
		clearResults();
		page.status.textContent = SEARCH_UNAVAILABLE[page.lang];
	}
};

const getEnvironment = (lang: Lang): Promise<Instance> => {
	if (environment === null) {
		environment = createEnvironment(lang).catch((error: unknown) => {
			environment = null;
			throw error;
		});
	}
	return environment;
};

const createEnvironment = async (lang: Lang): Promise<Instance> => {
	const runtime = await loadRuntime(lang);
	if (runtime === null) {
		throw new Error('Pagefind runtime is unavailable');
	}
	if (isLocal()) {
		const files = window.__PAGEFIND_LOCAL_FILES;
		if (files === undefined || !Object.hasOwn(files, lang)) {
			throw new Error(`No offline Pagefind data for ${lang}`);
		}
		installFetchShim();
	}
	const instance = createInstance(runtime, lang);
	await instance.init();
	await instance.options({ ranking: SEARCH_RANKING });
	const list = document.getElementById('search-results');
	if (list !== null) {
		list.dataset.searchLanguages = lang;
	}
	return instance;
};

const loadRuntime = async (lang: Lang): Promise<Runtime | null> => {
	if (isLocal()) {
		return window.__pagefindRuntime ?? null;
	}
	try {
		const runtimeUrl = `/${lang}/pagefind/pagefind.js`;
		const loaded = (await import(/* @vite-ignore */ runtimeUrl)) as Runtime;
		return loaded;
	} catch {
		return null;
	}
};

const createInstance = (runtime: Runtime, lang: Lang): Instance => {
	const root = document.documentElement;
	const previous = root.getAttribute('lang');
	root.setAttribute('lang', HTML_LANG[lang]);
	try {
		// The runtime reads `<html lang>` synchronously here; no await may run
		// between setting and restoring it.
		return runtime.createInstance({
			basePath: isLocal() ? `${LOCAL_ORIGIN}${lang}/` : `/${lang}/pagefind/`,
			baseUrl: '/',
			noWorker: true,
		});
	} finally {
		if (previous === null) {
			root.removeAttribute('lang');
		} else {
			root.setAttribute('lang', previous);
		}
	}
};

const installFetchShim = (): void => {
	if (fetchPatched) {
		return;
	}
	fetchPatched = true;
	const original = window.fetch.bind(window);
	const origin = new URL(LOCAL_ORIGIN).origin;
	const shim = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
		let raw = '';
		if (typeof input === 'string') {
			raw = input;
		} else if (input instanceof URL) {
			raw = input.href;
		} else {
			raw = input.url;
		}
		const target = new URL(raw, location.href);
		if (target.origin !== origin) {
			return original(input, init);
		}
		const path = target.pathname.replace(/^\//, '');
		const slash = path.indexOf('/');
		const lang = slash === -1 ? path : path.slice(0, slash);
		const file = slash === -1 ? '' : path.slice(slash + 1);
		const encoded = window.__PAGEFIND_LOCAL_FILES?.[lang]?.[file];
		if (encoded === undefined) {
			return new Response(null, { status: 404 });
		}
		return new Response(decodeBase64(encoded));
	};
	window.fetch = Object.assign(shim, { preconnect: window.fetch.preconnect });
};

const decodeBase64 = (value: string): Uint8Array<ArrayBuffer> => {
	const binary = atob(value);
	const bytes = new Uint8Array(binary.length);
	for (let index = 0; index < binary.length; index += 1) {
		bytes[index] = binary.charCodeAt(index);
	}
	return bytes;
};

const clearResults = (): void => {
	if (page !== null) {
		page.list.replaceChildren();
	}
};

const renderResults = async (results: Result[], query: string, total: number, requestId: number): Promise<void> => {
	const state = page;
	if (state === null) {
		return;
	}
	state.list.replaceChildren();
	for (const result of results) {
		const data = await result.data();
		if (requestId !== currentRequest) {
			return;
		}
		state.list.appendChild(renderItem(state.lang, data));
	}
	if (requestId !== currentRequest) {
		return;
	}
	state.status.textContent = statusText(state.lang, query, total);
};

const renderItem = (lang: Lang, data: ResultData): HTMLElement => {
	const item = document.createElement('li');
	item.className = 'border-b border-line py-3';

	const link = document.createElement('a');
	link.className = 'block font-bold text-link';
	if (isLocal()) {
		link.href = localSearchHref(data.url);
	} else {
		link.href = webSearchHref(lang, data.url);
	}
	link.textContent = data.meta.title ?? data.url;

	const excerpt = document.createElement('p');
	excerpt.className = 'm-0 mt-1 text-ink-faint [&_mark]:bg-mark [&_mark]:text-ink';
	// Pagefind escapes the indexed text and emits only `<mark>` elements.
	excerpt.innerHTML = data.excerpt;

	item.append(link, excerpt);
	return item;
};

const statusText = (lang: Lang, query: string, total: number): string => {
	if (total === 0) {
		return fill(SEARCH_STATUS_NO_RESULTS[lang], { query });
	}
	if (total > RESULT_LIMIT) {
		return fill(SEARCH_STATUS_TRUNCATED[lang], {
			query,
			shown: String(RESULT_LIMIT),
			total: String(total),
		});
	}
	return fill(SEARCH_STATUS_RESULTS[lang], { query, count: String(total) });
};

/** Fill placeholders with replacement functions so `$&` in a query stays literal. */
const fill = (template: string, values: Record<string, string>): string => {
	let output = template;
	for (const [key, value] of Object.entries(values)) {
		output = output.replace(`{${key}}`, () => value);
	}
	return output;
};

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
	start();
}
