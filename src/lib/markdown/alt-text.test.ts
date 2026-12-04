import { describe, expect, test } from 'bun:test';
import { scanEmptyAltImages } from './alt-text';

describe('scanEmptyAltImages', () => {
	test('finds an inline image and records its position', () => {
		const images = scanEmptyAltImages('First ![](../../images/a.webp) here');
		expect(images).toHaveLength(1);
		expect(images[0].start).toBe(6);
		expect(images[0].end).toBe(30);
		expect(images[0].line).toBe(1);
		expect(images[0].column).toBe(7);
		expect(images[0].src).toBe('../../images/a.webp');
		expect(images[0].decorative).toBe(false);
	});

	test('finds a whitespace-only alt', () => {
		const images = scanEmptyAltImages('![](a.png) and ![ \t ](b.png)');
		expect(images.map((image) => image.src)).toEqual(['a.png', 'b.png']);
	});

	test('marks an image immediately before a link as decorative', () => {
		const row = '| ![](../../images/filenew.webp)[New Text](../../cmd/file/file_new) |';
		const images = scanEmptyAltImages(row);
		expect(images).toHaveLength(1);
		expect(images[0].decorative).toBe(true);
	});

	test('leaves a standalone image non-decorative', () => {
		const images = scanEmptyAltImages('![](../../images/filenew.webp)');
		expect(images).toHaveLength(1);
		expect(images[0].decorative).toBe(false);
	});

	test('ignores non-empty alt, including a bracketed one', () => {
		expect(scanEmptyAltImages('![Alt text](a.png)')).toEqual([]);
		expect(scanEmptyAltImages('![[折り返さない]](../../images/wrapnone.webp)')).toEqual([]);
	});

	test('ignores an escaped exclamation mark', () => {
		expect(scanEmptyAltImages('\\![](a.png)')).toEqual([]);
	});

	test('ignores images inside a fenced code block', () => {
		const source = '```\n![](a.png)\n```\n![](b.png)';
		const images = scanEmptyAltImages(source);
		expect(images).toHaveLength(1);
		expect(images[0].src).toBe('b.png');
		expect(images[0].line).toBe(4);
	});

	test('ignores images inside a tilde fence', () => {
		const source = '~~~\n![](a.png)\n~~~\n![](b.png)';
		expect(scanEmptyAltImages(source).map((image) => image.src)).toEqual(['b.png']);
	});

	test('ignores an image inside an unclosed fence to the end of the file', () => {
		expect(scanEmptyAltImages('```\n![](a.png)\n')).toEqual([]);
	});

	test('ignores images inside inline code', () => {
		const source = 'Use `![](a.png)` here.\n![](b.png)';
		const images = scanEmptyAltImages(source);
		expect(images).toHaveLength(1);
		expect(images[0].src).toBe('b.png');
	});

	test('ignores images inside a multi-line HTML comment', () => {
		const source = '<!--\n![](a.png)\n-->\n![](b.png)';
		const images = scanEmptyAltImages(source);
		expect(images).toHaveLength(1);
		expect(images[0].src).toBe('b.png');
	});

	test('returns several images on one line with distinct offsets', () => {
		const images = scanEmptyAltImages('![](a.png) ![](b.png)');
		expect(images).toHaveLength(2);
		expect(images[0].start).not.toBe(images[1].start);
		expect(images[0].line).toBe(1);
		expect(images[1].line).toBe(1);
	});

	test('keeps line numbers correct with CRLF input', () => {
		const images = scanEmptyAltImages('# Title\r\n\r\n![](a.png)\r\n');
		expect(images).toHaveLength(1);
		expect(images[0].line).toBe(3);
		expect(images[0].column).toBe(1);
	});

	test('returns a reference-style image with an empty alt', () => {
		const images = scanEmptyAltImages('![][ref]\n\n[ref]: a.png');
		expect(images).toHaveLength(1);
		expect(images[0].src).toBe('ref');
		expect(images[0].decorative).toBe(false);
	});
});
