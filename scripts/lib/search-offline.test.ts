import { describe, expect, test } from 'bun:test';
import {
	buildConfigScript,
	buildDataScript,
	buildRuntimeScript,
	injectSearchScripts,
	isIndexFile,
} from './search-offline';

const RUNTIME =
	'const createInstance = () => {};\nconst search = () => {};\nconst url = import.meta.url;\nexport{createInstance,search};\n';

describe('buildRuntimeScript', () => {
	test('publishes the exports and removes module syntax', () => {
		const script = buildRuntimeScript(RUNTIME);
		expect(script).toContain('globalThis.__pagefindRuntime={createInstance:createInstance,search:search};');
		expect(script).toContain('"https://help-local.invalid/pagefind.js"');
		expect(script).not.toContain('import.meta');
		expect(script).not.toContain('export{');
		expect(script.startsWith('(function(){"use strict";')).toBe(true);
		expect(script.trimEnd().endsWith('})();')).toBe(true);
	});

	test('maps renamed exports to their public names', () => {
		const script = buildRuntimeScript('const a = 1;\nexport{a as createInstance};\n');
		expect(script).toContain('globalThis.__pagefindRuntime={createInstance:a};');
	});

	test('rejects a runtime without exactly one export statement', () => {
		expect(() => buildRuntimeScript('const a = 1;\n')).toThrow('expected one export statement');
		expect(() => buildRuntimeScript('export{a};\nexport{b};\n')).toThrow('expected one export statement');
	});

	test('rejects a runtime that still has a static import', () => {
		expect(() => buildRuntimeScript('import{a}from"./x.js";\nexport{a};\n')).toThrow('static import');
	});
});

describe('isIndexFile', () => {
	test('accepts the entry, metadata, wasm, and chunk files', () => {
		for (const file of [
			'pagefind-entry.json',
			'pagefind.en_2a193f4f3c.pf_meta',
			'wasm.en.pagefind',
			'wasm.unknown.pagefind',
			'index/en_1062ba1.pf_index',
			'fragment/en_group_0f17559.pf_fragment',
			'fragment\\en_group_0f17559.pf_fragment',
		]) {
			expect(isIndexFile(file)).toBe(true);
		}
	});

	test('rejects the runtime, UI, and map files', () => {
		for (const file of [
			'pagefind.js',
			'pagefind-worker.js',
			'pagefind-ui.js',
			'pagefind-ui.css',
			'pagefind-modular-ui.js',
			'pagefind-component-ui.js',
			'pagefind-highlight.js',
			'pagefind.en.js.map',
		]) {
			expect(isIndexFile(file)).toBe(false);
		}
	});
});

describe('buildDataScript', () => {
	test('merges the language files into the global object', () => {
		expect(buildDataScript('en', { 'pagefind-entry.json': 'abc' })).toBe(
			'globalThis.__PAGEFIND_LOCAL_FILES=Object.assign(globalThis.__PAGEFIND_LOCAL_FILES||{},{"en":{"pagefind-entry.json":"abc"}});\n',
		);
	});
});

describe('buildConfigScript', () => {
	test('lists the languages as JSON', () => {
		expect(buildConfigScript(['en', 'ja'])).toBe('globalThis.__PAGEFIND_LOCAL_LANGUAGES=["en","ja"];\n');
	});
});

describe('injectSearchScripts', () => {
	test('loads the runtime, data, and config before the page scripts', () => {
		const html = injectSearchScripts('<html><head><title>x</title></head><body></body></html>');
		expect(html).toBe(
			'<html><head><title>x</title><script defer src="pagefind-runtime.js"></script>\n' +
				'<script defer src="pagefind-offline-data.js"></script>\n' +
				'<script defer src="local-search-config.js"></script>\n' +
				'</head><body></body></html>',
		);
	});

	test('rejects a page without a head', () => {
		expect(() => injectSearchScripts('<html><body></body></html>')).toThrow('no </head>');
	});
});
