import { describe, expect, test } from 'bun:test';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LANGS } from '../lib/langs';
import { validateI18n } from './validate';

const CATALOG_FILES = ['shared.toml', ...LANGS.map((lang) => `${lang}.toml`)];

const copyCatalogs = (): string => {
	const directory = mkdtempSync(join(tmpdir(), 'emeditor-help-i18n-'));
	for (const file of CATALOG_FILES) {
		copyFileSync(join(import.meta.dir, file), join(directory, file));
	}
	return directory;
};

describe('validateI18n', () => {
	test('accepts the checked-in catalogs', () => {
		expect(validateI18n()).toEqual([]);
	});

	test('reports a key removed from one language file', () => {
		const directory = copyCatalogs();
		try {
			const japanese = join(directory, 'ja.toml');
			const source = readFileSync(japanese, 'utf8');
			expect(source).toContain('home = ');
			writeFileSync(japanese, source.replace(/^home = .*\n/m, ''));
			expect(validateI18n(directory)).toContain('ja.toml: missing "nav.home"');
		} finally {
			rmSync(directory, { recursive: true, force: true });
		}
	});
});
