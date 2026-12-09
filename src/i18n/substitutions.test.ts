import { describe, expect, test } from 'bun:test';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getSubstitutionLabels, readVersion } from './substitutions';

describe('getSubstitutionLabels', () => {
	test('reads the Mac and Windows labels from the catalog', () => {
		const labels = getSubstitutionLabels('en');
		expect(labels.mac).toEqual({ title: 'EmEditor for Mac only', label: '[M]' });
		expect(labels.win).toEqual({ title: 'EmEditor for Windows only', label: '[W]' });
	});
});

describe('readVersion', () => {
	test('reads and trims a version file', () => {
		const directory = mkdtempSync(join(tmpdir(), 'emeditor-help-version-'));
		const file = join(directory, 'version');
		try {
			writeFileSync(file, '﻿ 26.4.1 \n');
			expect(readVersion(file)).toBe('26.4.1');
		} finally {
			rmSync(directory, { recursive: true, force: true });
		}
	});

	test('falls back to dev when the file is missing', () => {
		expect(readVersion(join(tmpdir(), 'emeditor-help-missing-version'))).toBe('dev');
	});

	test('fails a release build when the file is missing', () => {
		expect(() => readVersion(join(tmpdir(), 'emeditor-help-missing-version'), { release: true })).toThrow(
			'Missing required version file',
		);
	});
});
