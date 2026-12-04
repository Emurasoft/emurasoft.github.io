import {
	HTML_LANG,
	LANGUAGE_NAMES,
	SEARCH_STATUS_LOADING,
	SEARCH_STATUS_NO_RESULTS,
	SEARCH_STATUS_RESULTS,
	SEARCH_STATUS_TRUNCATED,
	SEARCH_UNAVAILABLE,
} from '../i18n/ui';
import { LANGS, isLang, type Lang } from '../lib/langs';
import { localSearchHref, webSearchHref } from '../lib/search-links';

interface ResultData {
	url: string;
	excerpt: string;
	meta: Partial<Record<string, string>>;
}

interface Result {
	score: number;
	data(): Promise<ResultData>;
}

interface SearchResponse {
	results: Result[];
	unfilteredResultCount: number;
}

interface Instance {
	init(): Promise<void>;
	search(query: string): Promise<SearchResponse>;
}

interface Runtime {
	createInstance(options: { basePath: string; baseUrl: string; noWorker: boolean }): Instance;
}

declare global {
	interface Window {
		__pagefindRuntime?: Runtime;
		__PAGEFIND_LOCAL_FILES?: Record<string, Record<string, string>>;
		__PAGEFIND_LOCAL_LANGUAGES?: string[];
	}
}

const DEBOUNCE_MS = 250;
const RESULT_LIMIT = 20;
/** A host Pagefind never fetches from the network; the compiled index answers it. */
const LOCAL_ORIGIN = 'https://help-local.invalid/';

interface PageState {
	lang: Lang;
	form: HTMLFormElement;
	input: HTMLInputElement;
	status: HTMLElement;
	list: HTMLElement;
}

interface Initialized {
	lang: Lang;
	instance: Instance;
}

interface RankedResult {
	lang: Lang;
	result: Result;
}

let page: PageState | null = null;
let environment: Promise<Initialized[]> | null = null;
let currentRequest = 0;
let debounceTimer: number | null = null;
let fetchPatched = false;

function start(): void {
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
}

function cancelDebounce(): void {
	if (debounceTimer !== null) {
		clearTimeout(debounceTimer);
		debounceTimer = null;
	}
}

function initialQuery(): string {
	const fromSearch = new URLSearchParams(location.search).get('q');
	if (fromSearch !== null && fromSearch.trim() !== '') {
		return fromSearch;
	}
	const fromHash = new URLSearchParams(location.hash.slice(1)).get('q');
	if (fromHash !== null && fromHash.trim() !== '') {
		return fromHash;
	}
	return '';
}

function isLocal(): boolean {
	return location.protocol === 'file:';
}

function updateUrl(query: string): void {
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
}

async function search(query: string): Promise<void> {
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
		const instances = await getEnvironment(page.lang);
		if (requestId !== currentRequest) {
			return;
		}
		const responses = await Promise.all(instances.map((item) => item.instance.search(query)));
		if (requestId !== currentRequest) {
			return;
		}
		const ranked: RankedResult[] = [];
		let total = 0;
		for (let index = 0; index < responses.length; index += 1) {
			const response = responses[index];
			total += response.unfilteredResultCount;
			for (const result of response.results) {
				ranked.push({ lang: instances[index].lang, result });
			}
		}
		ranked.sort((left, right) => right.result.score - left.result.score);
		await renderResults(ranked.slice(0, RESULT_LIMIT), query, total, requestId);
	} catch {
		if (requestId !== currentRequest) {
			return;
		}
		clearResults();
		page.status.textContent = SEARCH_UNAVAILABLE[page.lang];
	}
}

function getEnvironment(lang: Lang): Promise<Initialized[]> {
	if (environment === null) {
		environment = createEnvironment(lang).catch((error: unknown) => {
			environment = null;
			throw error;
		});
	}
	return environment;
}

async function createEnvironment(pageLang: Lang): Promise<Initialized[]> {
	const runtime = await loadRuntime(pageLang);
	if (runtime === null) {
		throw new Error('Pagefind runtime is unavailable');
	}
	let languages: Lang[];
	if (isLocal()) {
		languages = await loadLocalData(pageLang);
		installFetchShim();
	} else {
		languages = [...LANGS];
	}
	// Initialization must run one language at a time: Pagefind's instances share
	// a single WASM module, and concurrent first loads each create their own
	// WebAssembly instance, leaving earlier indexes pointing into a replaced
	// memory. Creating an instance starts that load immediately, and `init()`
	// resolves before it finishes, so wait for the instance to answer an empty
	// query before creating the next one. Searches may run in parallel once
	// every instance is initialized.
	const initialized: Initialized[] = [];
	for (const lang of languages) {
		try {
			const instance = createInstance(runtime, lang);
			await instance.init();
			await instance.search('');
			initialized.push({ lang, instance });
		} catch {
			// Skip a language that failed; the others still search.
		}
	}
	if (initialized.length === 0) {
		throw new Error('No Pagefind language initialized');
	}
	const list = document.getElementById('search-results');
	if (list !== null) {
		list.dataset.searchLanguages = initialized.map((item) => item.lang).join(',');
	}
	return initialized;
}

async function loadRuntime(lang: Lang): Promise<Runtime | null> {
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
}

function createInstance(runtime: Runtime, lang: Lang): Instance {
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
}

async function loadLocalData(pageLang: Lang): Promise<Lang[]> {
	const configured = window.__PAGEFIND_LOCAL_LANGUAGES;
	const wanted: Lang[] = [];
	if (Array.isArray(configured)) {
		for (const value of configured) {
			if (isLang(value) && !wanted.includes(value)) {
				wanted.push(value);
			}
		}
	}
	if (!wanted.includes(pageLang)) {
		wanted.push(pageLang);
	}
	const siblings = wanted.filter((lang) => lang !== pageLang);
	await Promise.allSettled(siblings.map((lang) => loadScript(`../${lang}/pagefind-offline-data.js`)));
	const files = window.__PAGEFIND_LOCAL_FILES;
	if (files === undefined) {
		return [pageLang];
	}
	return wanted.filter((lang) => Object.hasOwn(files, lang));
}

function loadScript(src: string): Promise<void> {
	return new Promise((resolve, reject) => {
		const script = document.createElement('script');
		script.src = src;
		script.addEventListener('load', () => {
			resolve();
		});
		script.addEventListener('error', () => {
			reject(new Error(`Could not load ${src}`));
		});
		document.head.appendChild(script);
	});
}

function installFetchShim(): void {
	if (fetchPatched) {
		return;
	}
	fetchPatched = true;
	const original = window.fetch.bind(window);
	const origin = new URL(LOCAL_ORIGIN).origin;
	async function shim(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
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
	}
	window.fetch = Object.assign(shim, { preconnect: window.fetch.preconnect });
}

function decodeBase64(value: string): Uint8Array<ArrayBuffer> {
	const binary = atob(value);
	const bytes = new Uint8Array(binary.length);
	for (let index = 0; index < binary.length; index += 1) {
		bytes[index] = binary.charCodeAt(index);
	}
	return bytes;
}

function clearResults(): void {
	if (page !== null) {
		page.list.replaceChildren();
	}
}

async function renderResults(results: RankedResult[], query: string, total: number, requestId: number): Promise<void> {
	const state = page;
	if (state === null) {
		return;
	}
	state.list.replaceChildren();
	for (const entry of results) {
		const data = await entry.result.data();
		if (requestId !== currentRequest) {
			return;
		}
		state.list.appendChild(renderItem(state.lang, entry.lang, data));
	}
	if (requestId !== currentRequest) {
		return;
	}
	state.status.textContent = statusText(state.lang, query, total);
}

function renderItem(pageLang: Lang, resultLang: Lang, data: ResultData): HTMLElement {
	const item = document.createElement('li');
	item.className = 'border-b border-line py-3';

	const heading = document.createElement('div');
	heading.className = 'flex flex-wrap items-baseline gap-2';

	const link = document.createElement('a');
	link.className = 'font-bold text-link';
	link.href = isLocal() ? localSearchHref(pageLang, resultLang, data.url) : webSearchHref(resultLang, data.url);
	link.textContent = data.meta.title ?? data.url;
	heading.appendChild(link);

	const badge = document.createElement('span');
	// Pair the badge with the same ink as Basecoat's button: `bg-button` stays
	// light in dark mode, so `text-ink-faint` would fade into it.
	badge.className = 'rounded bg-button px-1.5 py-0.5 text-xs text-nav-ink';
	badge.textContent = LANGUAGE_NAMES[resultLang];
	heading.appendChild(badge);

	const excerpt = document.createElement('p');
	excerpt.className = 'm-0 mt-1 text-ink-faint [&_mark]:bg-mark [&_mark]:text-ink';
	// Pagefind escapes the indexed text and emits only `<mark>` elements.
	excerpt.innerHTML = data.excerpt;

	item.append(heading, excerpt);
	return item;
}

function statusText(lang: Lang, query: string, total: number): string {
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
}

/** Fill placeholders with replacement functions so `$&` in a query stays literal. */
function fill(template: string, values: Record<string, string>): string {
	let output = template;
	for (const [key, value] of Object.entries(values)) {
		output = output.replace(`{${key}}`, () => value);
	}
	return output;
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
	start();
}
