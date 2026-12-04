import { readFile } from 'node:fs/promises';
// Astro is launched through its Node shebang by `bun run build`, so
// `Bun.TOML` is not available in this transform. `smol-toml` is installed as
// a dependency of Astro; the same files are parsed by `Bun.TOML` in
// `scripts/check-i18n.ts` and `bun test`.
import { parse } from 'smol-toml';

interface TomlPlugin {
	name: string;
	enforce: 'pre';
	load: (id: string) => Promise<{ code: string; map: null } | null>;
}

/**
 * Import `.toml` files as ES modules so `src/i18n/messages.ts` can read the
 * message catalogs.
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
	try {
		return parse(source.replace(/^﻿/, ''));
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		throw new Error(`Invalid TOML in ${file}: ${message}`, { cause: error });
	}
};
