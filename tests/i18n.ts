import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'smol-toml';
import type { Messages } from '../src/i18n/types';
import type { Lang } from '../src/lib/langs';

/**
 * Read one language catalog directly from disk. Playwright runs under Node,
 * whose ESM loader rejects `.toml` imports, so the specs parse the file
 * instead of importing `src/i18n/ui` and its Vite transform.
 */
export const testMessages = (lang: Lang): Messages => {
	const source = readFileSync(resolve('src/i18n', `${lang}.toml`), 'utf8');
	return parse(source) as unknown as Messages;
};
