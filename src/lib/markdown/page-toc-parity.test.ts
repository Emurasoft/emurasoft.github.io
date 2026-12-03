import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildPageToc, type PageTocItem } from '../page-toc';
import { renderHelpPageFile } from './render';

interface BaselineRecord {
	docname: string;
	sourcePath: string;
	pageToc: PageTocItem[] | null;
}

const fixturePath = resolve(process.cwd(), 'tests/fixtures/baseline/pages/en.jsonl');
const contentRoot = resolve(process.cwd(), 'src/content/help');
const records: BaselineRecord[] = readFileSync(fixturePath, 'utf8')
	.split(/\r?\n/)
	.filter((line) => line.trim() !== '')
	.map((line) => JSON.parse(line) as BaselineRecord);

describe('page contents parity', () => {
	test('matches every English page in the baseline', async () => {
		const mismatches: string[] = [];
		for (const record of records) {
			const { headings } = await renderHelpPageFile(resolve(contentRoot, record.sourcePath));
			const toc = buildPageToc(headings);
			if (record.pageToc === null) {
				if (headings.length > 1) {
					mismatches.push(`${record.docname}: expected no page contents, got ${JSON.stringify(toc)}`);
				}
			} else if (JSON.stringify(toc) !== JSON.stringify(record.pageToc)) {
				mismatches.push(`${record.docname}: expected ${JSON.stringify(record.pageToc)}, got ${JSON.stringify(toc)}`);
			}
			if (mismatches.length >= 5) {
				break;
			}
		}
		expect(mismatches).toEqual([]);
	}, 180_000);
});
