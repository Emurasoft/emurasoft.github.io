import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildPageToc, removeEmptyTocEntries, type PageTocItem } from '../page-toc';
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
	test('matches every English page in the baseline', () => {
		const mismatches: string[] = [];
		for (const record of records) {
			const { headings } = renderHelpPageFile(resolve(contentRoot, record.sourcePath));
			const toc = buildPageToc(headings);
			// Sphinx rendered a heading for a `##` line with no text and listed it
			// in the page contents; the pipeline drops both, so the expected list is
			// compared with the empty entries removed and the levels recomputed.
			let expectedToc = record.pageToc;
			if (expectedToc !== null) {
				expectedToc = removeEmptyTocEntries(expectedToc);
			}
			if (expectedToc === null) {
				if (headings.length > 1) {
					mismatches.push(`${record.docname}: expected no page contents, got ${JSON.stringify(toc)}`);
				}
			} else if (JSON.stringify(toc) !== JSON.stringify(expectedToc)) {
				mismatches.push(`${record.docname}: expected ${JSON.stringify(expectedToc)}, got ${JSON.stringify(toc)}`);
			}
			if (headings.some((heading) => heading.text.trim() === '')) {
				mismatches.push(`${record.docname}: rendered an empty heading`);
			}
			if (toc.some((item) => item.text === '')) {
				mismatches.push(`${record.docname}: page contents has an empty entry`);
			}
			if (mismatches.length >= 5) {
				break;
			}
		}
		expect(mismatches).toEqual([]);
	}, 180_000);
});
