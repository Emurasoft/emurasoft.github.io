/**
 * Helpers for the offline search page. Pagefind cannot fetch its index from
 * `file://`, so the local Help build embeds the runtime and the index bytes in
 * classic scripts that the Search page loads with `<script src>`.
 */

const RUNTIME_URL = 'https://help-local.invalid/pagefind.js';

/**
 * Turn Pagefind's ESM runtime into a classic script that publishes its
 * exports on `globalThis.__pagefindRuntime`. The runtime has one top-level
 * `export` statement and uses `import.meta`, which is a syntax error in a
 * classic script, so both must be rewritten.
 */
export function buildRuntimeScript(source: string): string {
	const exports = [...source.matchAll(/export\s*\{([^}]*)\}/g)];
	if (exports.length !== 1) {
		throw new Error('local-help: unsupported Pagefind runtime (expected one export statement)');
	}
	const entries = exports[0][1]
		.split(',')
		.map((entry) => entry.trim())
		.filter((entry) => entry !== '')
		.map((entry) => {
			const parts = entry.split(/\s+as\s+/);
			if (parts.length === 1) {
				return `${parts[0]}:${parts[0]}`;
			}
			return `${parts[1]}:${parts[0]}`;
		});
	let body = source.replace(exports[0][0], `globalThis.__pagefindRuntime={${entries.join(',')}};`);
	body = body.replaceAll('import.meta.url', `"${RUNTIME_URL}"`);
	if (body.includes('import.meta')) {
		throw new Error('local-help: unsupported Pagefind runtime (import.meta remains)');
	}
	if (/(?:^|[;}\n])import[\w{*"']/.test(body)) {
		throw new Error('local-help: unsupported Pagefind runtime (static import remains)');
	}
	if (!body.includes('__pagefindRuntime')) {
		throw new Error('local-help: unsupported Pagefind runtime (exports were not rewritten)');
	}
	return `(function(){"use strict";\n${body}\n})();\n`;
}

/** Whether one file in a Pagefind bundle must be embedded for offline search. */
export function isIndexFile(relative: string): boolean {
	const path = relative.split('\\').join('/');
	if (path === 'pagefind-entry.json') {
		return true;
	}
	if (/^wasm\.[^.]+\.pagefind$/.test(path)) {
		return true;
	}
	if (/^pagefind\.[^.]+\.pf_meta$/.test(path)) {
		return true;
	}
	if (path.startsWith('index/') && path.endsWith('.pf_index')) {
		return true;
	}
	if (path.startsWith('fragment/') && path.endsWith('.pf_fragment')) {
		return true;
	}
	return false;
}

/** One classic script holding a language's index bytes, keyed by path. */
export function buildDataScript(lang: string, files: Record<string, string>): string {
	return `globalThis.__PAGEFIND_LOCAL_FILES=Object.assign(globalThis.__PAGEFIND_LOCAL_FILES||{},${JSON.stringify({ [lang]: files })});\n`;
}

/** One classic script listing the languages this archive can search. */
export function buildConfigScript(langs: readonly string[]): string {
	return `globalThis.__PAGEFIND_LOCAL_LANGUAGES=${JSON.stringify(langs)};\n`;
}

/** Load the offline runtime, the current language's data, and the config first. */
export function injectSearchScripts(html: string): string {
	const match = /<\/head>/i.exec(html);
	if (match === null) {
		throw new Error('local-help: search page has no </head>');
	}
	const tags = [
		'<script defer src="pagefind-runtime.js"></script>',
		'<script defer src="pagefind-offline-data.js"></script>',
		'<script defer src="local-search-config.js"></script>',
	].join('\n');
	return `${html.slice(0, match.index)}${tags}\n${html.slice(match.index)}`;
}
