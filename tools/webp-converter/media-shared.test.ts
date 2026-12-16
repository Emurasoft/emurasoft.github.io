import { describe, expect, test } from 'bun:test';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { findSymlinkUnder } from './media-shared';

const createDirectoryLink = (target: string, path: string): void => {
	try {
		symlinkSync(target, path, 'dir');
	} catch (error) {
		if (process.platform !== 'win32' || (error as NodeJS.ErrnoException).code !== 'EPERM') {
			throw error;
		}
		symlinkSync(target, path, 'junction');
	}
};

const linksAvailable = (() => {
	const root = mkdtempSync(join(tmpdir(), 'webp-links-'));
	try {
		mkdirSync(join(root, 'target'));
		createDirectoryLink(join(root, 'target'), join(root, 'link'));
		return true;
	} catch {
		return false;
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
})();

const fileLinksAvailable = (() => {
	const root = mkdtempSync(join(tmpdir(), 'webp-file-links-'));
	try {
		writeFileSync(join(root, 'target'), '');
		symlinkSync(join(root, 'target'), join(root, 'link'), 'file');
		return true;
	} catch {
		return false;
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
})();

const withRoot = (run: (root: string) => void): void => {
	const root = mkdtempSync(join(tmpdir(), 'webp-shared-'));
	try {
		run(root);
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
};

describe('findSymlinkUnder', () => {
	test('allows a path made of ordinary directories and files', () => {
		withRoot((root) => {
			mkdirSync(join(root, 'public', 'en'), { recursive: true });
			const file = join(root, 'public', 'en', 'image.png');
			writeFileSync(file, '');
			expect(findSymlinkUnder(root, file)).toBeNull();
		});
	});

	test('allows a destination whose final component does not exist yet', () => {
		withRoot((root) => {
			mkdirSync(join(root, 'public', 'en'), { recursive: true });
			expect(findSymlinkUnder(root, join(root, 'public', 'en', 'new.webp'))).toBeNull();
		});
	});

	test.skipIf(!linksAvailable)('finds a link in an intermediate component', () => {
		withRoot((root) => {
			mkdirSync(join(root, 'outside'));
			mkdirSync(join(root, 'public'));
			const link = join(root, 'public', 'en');
			createDirectoryLink(join(root, 'outside'), link);
			expect(findSymlinkUnder(root, join(link, '_images', 'image.png'))).toBe(link);
		});
	});

	test.skipIf(!linksAvailable)('rejects a link to a directory inside the root too', () => {
		withRoot((root) => {
			mkdirSync(join(root, 'public', 'real'), { recursive: true });
			const link = join(root, 'public', 'linked');
			createDirectoryLink(join(root, 'public', 'real'), link);
			expect(findSymlinkUnder(root, link)).toBe(link);
		});
	});

	test.skipIf(!fileLinksAvailable)('rejects a final component that is a link', () => {
		withRoot((root) => {
			mkdirSync(join(root, 'public'));
			writeFileSync(join(root, 'outside.png'), '');
			const link = join(root, 'public', 'image.png');
			symlinkSync(join(root, 'outside.png'), link, 'file');
			expect(findSymlinkUnder(root, link)).toBe(link);
		});
	});
});
