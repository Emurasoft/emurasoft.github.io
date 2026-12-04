import { describe, expect, test } from 'bun:test';
import { execFileSync } from 'node:child_process';
import { formatTimestamp, lastmodFor, parseGitDates, shallowDateFallback, type DateSource } from './git-dates';
import { LANGS } from './langs';
import { getDocnames } from './site';

const source = (key: string, path: string): DateSource => {
	return { key, paths: [path] };
};

describe('parseGitDates', () => {
	test('resolves an added page at its commit', () => {
		const log = 'C 300\nA\tsrc/content/help/en/new.md\n';
		const dates = parseGitDates(log, [source('en/new', 'src/content/help/en/new.md')]);
		expect(dates.get('en/new')).toBe('1970-01-01T00:05:00Z');
	});

	test('keeps the earlier date through a pure rename', () => {
		const log = ['C 400', 'R100\ten/old.md\tsrc/content/help/en/page.md', 'C 300', 'M\ten/old.md', ''].join('\n');
		const dates = parseGitDates(log, [source('en/page', 'src/content/help/en/page.md')]);
		expect(dates.get('en/page')).toBe('1970-01-01T00:05:00Z');
	});

	test('counts a rename with changes as an edit', () => {
		const log = ['C 400', 'R070\ten/old.md\tsrc/content/help/en/page.md', 'C 300', 'M\ten/old.md', ''].join('\n');
		const dates = parseGitDates(log, [source('en/page', 'src/content/help/en/page.md')]);
		expect(dates.get('en/page')).toBe('1970-01-01T00:06:40Z');
	});

	test('follows chained renames', () => {
		const log = ['C 500', 'R100\tb.md\tc.md', 'C 400', 'R100\ta.md\tb.md', 'C 300', 'M\ta.md', ''].join('\n');
		const dates = parseGitDates(log, [source('page', 'c.md')]);
		expect(dates.get('page')).toBe('1970-01-01T00:05:00Z');
	});

	test('treats a copy as an edit at the copy commit', () => {
		const log = ['C 500', 'C080\ta.md\tb.md', 'C 300', 'M\ta.md', ''].join('\n');
		const dates = parseGitDates(log, [source('page', 'b.md')]);
		expect(dates.get('page')).toBe('1970-01-01T00:08:20Z');
	});

	test('ignores deleted paths', () => {
		const log = [
			'C 400',
			'M\tsrc/content/help/en/page.md',
			'C 300',
			'D\tsrc/content/help/en/page.md',
			'C 200',
			'M\tsrc/content/help/en/page.md',
			'',
		].join('\n');
		const dates = parseGitDates(log, [source('en/page', 'src/content/help/en/page.md')]);
		expect(dates.get('en/page')).toBe('1970-01-01T00:06:40Z');
	});

	test('keeps the newest date for each page', () => {
		const log = ['C 500', 'M\ta.md', 'C 400', 'M\ta.md', ''].join('\n');
		const dates = parseGitDates(log, [source('a', 'a.md')]);
		expect(dates.get('a')).toBe('1970-01-01T00:08:20Z');
	});

	test('resolves independent pages at different commits', () => {
		const log = ['C 400', 'M\ta.md', 'C 300', 'M\tb.md', ''].join('\n');
		const dates = parseGitDates(log, [source('a', 'a.md'), source('b', 'b.md')]);
		expect(dates.get('a')).toBe('1970-01-01T00:06:40Z');
		expect(dates.get('b')).toBe('1970-01-01T00:05:00Z');
	});

	test('leaves an untracked path unresolved', () => {
		const log = 'C 300\nM\tother.md\n';
		const dates = parseGitDates(log, [source('page', 'page.md')]);
		expect(dates.size).toBe(0);
	});

	test('handles CRLF line endings and blank lines', () => {
		const log = 'C 300\r\n\r\nM\ta.md\r\n';
		const dates = parseGitDates(log, [source('a', 'a.md')]);
		expect(dates.get('a')).toBe('1970-01-01T00:05:00Z');
	});
});

describe('formatTimestamp', () => {
	test('formats whole seconds in UTC without milliseconds', () => {
		expect(formatTimestamp(0)).toBe('1970-01-01T00:00:00Z');
	});
});

describe('lastmodFor', () => {
	test('resolves every page in every language', async () => {
		for (const lang of LANGS) {
			for (const docname of getDocnames(lang).list) {
				const date = await lastmodFor(lang, docname);
				expect(date).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
			}
		}
	});

	test('dates an included page no earlier than the include file', async () => {
		const includePath = 'src/content/help/thirdPartyLicenses.txt';
		const output = execFileSync(
			'git',
			['log', '--follow', '--pretty=format:C %at', '--name-status', '-M', '--no-color', '--', includePath],
			{ encoding: 'utf8' },
		);
		let includeDate = parseGitDates(output, [source('include', includePath)]).get('include');
		if (includeDate === undefined) {
			const fallback = await shallowDateFallback();
			if (fallback === null) {
				throw new Error(`No Git date for ${includePath}`);
			}
			includeDate = fallback;
		}
		for (const lang of ['en', 'ja', 'zh-cn', 'zh-tw'] as const) {
			const date = await lastmodFor(lang, 'about/thirdPartyLicenses');
			expect(date >= includeDate).toBe(true);
		}
	});

	test('rejects an unknown docname', async () => {
		let message = '';
		try {
			await lastmodFor('en', 'no/such/page');
		} catch (error) {
			message = error instanceof Error ? error.message : String(error);
		}
		expect(message).toBe('Missing Git date for en/no/such/page. Commit the file first.');
	});
});
