/**
 * The index of the first line after YAML frontmatter, or 0 when the document
 * has none. A leading byte-order mark is ignored, and the block closes on
 * either `---` or `...`.
 */
export const consumeFrontmatter = (lines: readonly string[]): number => {
	if (lines[0].replace(/^﻿/, '').trim() !== '---') {
		return 0;
	}
	for (let index = 1; index < lines.length; index++) {
		const line = lines[index].trim();
		if (line === '---' || line === '...') {
			return index + 1;
		}
	}
	return 0;
};
