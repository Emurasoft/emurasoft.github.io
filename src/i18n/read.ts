import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'smol-toml';
import { LANGS, type Lang } from '../lib/langs';
import type { Messages } from './types';

/**
 * Read one catalog from disk. Server-only modules reachable from
 * `astro.config.ts` must use this instead of importing `messages.ts`: Astro
 * loads the config with a Vite instance that does not include the project's
 * TOML plugin, so a `.toml` import there fails to parse.
 */
export const readMessages = (lang: Lang): Messages => {
	const path = resolve(process.cwd(), 'src/i18n', `${lang}.toml`);
	return parse(readFileSync(path, 'utf8')) as unknown as Messages;
};

/** Build a per-language record by reading each catalog from disk. */
export const readByLang = <T>(pick: (messages: Messages) => T): Record<Lang, T> => {
	const record = {} as Record<Lang, T>;
	for (const lang of LANGS) {
		record[lang] = pick(readMessages(lang));
	}
	return record;
};
