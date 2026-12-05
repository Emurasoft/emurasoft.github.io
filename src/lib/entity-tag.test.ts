import { describe, expect, test } from 'bun:test';
import { entityTagFor, matchesIfNoneMatch } from './entity-tag';

const bytes = (text: string): ArrayBuffer => new TextEncoder().encode(text).buffer;

describe('entityTagFor', () => {
	test('returns a quoted strong SHA-256 digest', async () => {
		const etag = await entityTagFor(bytes('<!doctype html>'));
		expect(etag).toMatch(/^"[0-9a-f]{64}"$/);
	});

	test('is deterministic for one body and differs for another', async () => {
		const first = await entityTagFor(bytes('one'));
		expect(await entityTagFor(bytes('one'))).toBe(first);
		expect(await entityTagFor(bytes('two'))).not.toBe(first);
	});
});

describe('matchesIfNoneMatch', () => {
	test('does not match a missing or empty header', () => {
		expect(matchesIfNoneMatch(null, '"tag"')).toBe(false);
		expect(matchesIfNoneMatch('', '"tag"')).toBe(false);
		expect(matchesIfNoneMatch('   ', '"tag"')).toBe(false);
	});

	test('compares quoted tags', () => {
		expect(matchesIfNoneMatch('"tag"', '"tag"')).toBe(true);
		expect(matchesIfNoneMatch('"other"', '"tag"')).toBe(false);
	});

	test('treats a weak tag as equal to its strong form', () => {
		expect(matchesIfNoneMatch('W/"tag"', '"tag"')).toBe(true);
		expect(matchesIfNoneMatch('"tag"', 'W/"tag"')).toBe(true);
		expect(matchesIfNoneMatch('W/"tag"', 'W/"tag"')).toBe(true);
	});

	test('reads a comma-separated list', () => {
		expect(matchesIfNoneMatch('"other", "tag"', '"tag"')).toBe(true);
		expect(matchesIfNoneMatch(' "other" , W/"tag" ', '"tag"')).toBe(true);
		expect(matchesIfNoneMatch('"one", "two"', '"tag"')).toBe(false);
	});

	test('matches any representation for a star', () => {
		expect(matchesIfNoneMatch('*', '"tag"')).toBe(true);
	});

	test('ignores a malformed entry', () => {
		expect(matchesIfNoneMatch('tag', '"tag"')).toBe(false);
		expect(matchesIfNoneMatch('"tag" garbage', '"tag"')).toBe(false);
		expect(matchesIfNoneMatch('"other", tag', '"tag"')).toBe(false);
	});
});
