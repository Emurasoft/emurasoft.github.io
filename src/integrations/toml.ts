import { readFile } from 'node:fs/promises';

interface TomlPlugin {
	name: string;
	enforce: 'pre';
	load: (id: string) => Promise<{ code: string; map: null } | null>;
}

/**
 * Import `.toml` files as ES modules so `src/i18n/messages.ts` can read the
 * message catalogs. The Astro CLI runs under Bun, so `Bun.TOML.parse` is
 * available without a parser dependency.
 */
export const tomlPlugin = (): TomlPlugin => ({
	name: 'help-toml',
	enforce: 'pre',
	async load(id: string) {
		const file = id.split('?')[0];
		if (!file.endsWith('.toml')) {
			return null;
		}
		const source = await readFile(file, 'utf8');
		return {
			code: `export default ${JSON.stringify(parseToml(source, file))};`,
			map: null,
		};
	},
});

const parseToml = (source: string, file: string): unknown => {
	if (typeof Bun === 'undefined') {
		throw new Error(`Cannot load ${file}: TOML imports require the Bun runtime. Start Astro with \`bun run\`.`);
	}
	try {
		return Bun.TOML.parse(source.replace(/^﻿/, ''));
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		throw new Error(`Invalid TOML in ${file}: ${message}`, { cause: error });
	}
};
