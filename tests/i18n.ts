/**
 * Playwright runs under Node, whose ESM loader rejects `.toml` imports, so the
 * specs read the catalogs from disk instead of importing `src/i18n/ui`.
 */
export { readMessages as testMessages } from '../src/i18n/read';
