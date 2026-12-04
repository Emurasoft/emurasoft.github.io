/** Docutils identifier characters, applied after the translation tables. */
const NON_ID_CHARS = /[^a-z0-9]+/g;
const NON_ID_AT_ENDS = /^[-0-9]+|-+$/g;

// Ported from docutils.nodes._non_id_translate_digraphs.
const DIGRAPHS = new Map<number, string>([
	[0x00df, 'sz'],
	[0x00e6, 'ae'],
	[0x0153, 'oe'],
	[0x0238, 'db'],
	[0x0239, 'qp'],
]);

// Ported from docutils.nodes._non_id_translate.
const SINGLE_CHARACTERS = new Map<number, string>([
	[0x00f8, 'o'],
	[0x0111, 'd'],
	[0x0127, 'h'],
	[0x0131, 'i'],
	[0x0142, 'l'],
	[0x0167, 't'],
	[0x0180, 'b'],
	[0x0183, 'b'],
	[0x0188, 'c'],
	[0x018c, 'd'],
	[0x0192, 'f'],
	[0x0199, 'k'],
	[0x019a, 'l'],
	[0x019e, 'n'],
	[0x01a5, 'p'],
	[0x01ab, 't'],
	[0x01ad, 't'],
	[0x01b4, 'y'],
	[0x01b6, 'z'],
	[0x01e5, 'g'],
	[0x0225, 'z'],
	[0x0234, 'l'],
	[0x0235, 'n'],
	[0x0236, 't'],
	[0x0237, 'j'],
	[0x023c, 'c'],
	[0x023f, 's'],
	[0x0240, 'z'],
	[0x0247, 'e'],
	[0x0249, 'j'],
	[0x024b, 'q'],
	[0x024d, 'r'],
	[0x024f, 'y'],
]);

/** A rendered heading, in document order. */
export interface PageHeading {
	level: number;
	text: string;
	id: string;
}

export const makeHeadingId = (text: string): string => {
	const translated = translate(text.toLowerCase());
	const ascii = translated.normalize('NFKD').replaceAll(/[^\p{ASCII}]/gu, '');
	const normalized = ascii.trim().split(/\s+/).join(' ');
	return normalized.replaceAll(NON_ID_CHARS, '-').replaceAll(NON_ID_AT_ENDS, '');
};

/**
 * Assign IDs in document order with one shared fallback counter, mirroring
 * docutils' set_id() with Sphinx's auto_id_prefix of "id".
 */
export const assignHeadingIds = (texts: readonly string[]): string[] => {
	const used = new Set<string>();
	const ids: string[] = [];
	let counter = 0;
	for (const text of texts) {
		let id = makeHeadingId(text);
		if (id === '' || used.has(id)) {
			let candidate: string;
			do {
				counter += 1;
				candidate = `id${counter}`;
			} while (used.has(candidate));
			id = candidate;
		}
		used.add(id);
		ids.push(id);
	}
	return ids;
};

export interface HeadingTargetItem {
	text: string;
	/** An explicit target normalized with makeHeadingId, or null when absent. */
	target: string | null;
}

export interface HeadingTargetAssignment {
	id: string;
	/** A generated `idN` span emitted before the heading. */
	spanId: string | null;
	/** An explicit target span emitted before the heading. */
	targetId: string | null;
}

/**
 * Assign IDs to headings that may carry an explicit MyST target. The rules
 * mirror docutils: a target with the same normalized name becomes the heading
 * ID and still consumes an `idN` fallback, and so does any target when the
 * heading text yields no identifier; otherwise the target gets a span and the
 * heading keeps its generated ID.
 */
export const assignHeadingIdsWithTargets = (items: readonly HeadingTargetItem[]): HeadingTargetAssignment[] => {
	const used = new Set<string>();
	const assignments: HeadingTargetAssignment[] = [];
	let counter = 0;
	const fallback = (): string => {
		let candidate: string;
		do {
			counter += 1;
			candidate = `id${counter}`;
		} while (used.has(candidate));
		used.add(candidate);
		return candidate;
	};
	for (const item of items) {
		const auto = makeHeadingId(item.text);
		const target = item.target === null ? '' : makeHeadingId(item.target);
		// An equal target names the section; so does any target when the heading
		// text itself yields no identifier. Docutils then keeps the generated
		// idN as an extra span.
		if (target !== '' && (auto === '' || target === auto)) {
			used.add(target);
			assignments.push({ id: target, spanId: fallback(), targetId: null });
			continue;
		}
		let id = auto;
		if (id === '' || used.has(id)) {
			id = fallback();
		} else {
			used.add(id);
		}
		let targetId: string | null = null;
		if (target !== '') {
			used.add(target);
			targetId = target;
		}
		assignments.push({ id, spanId: null, targetId });
	}
	return assignments;
};

const translate = (text: string): string => {
	let out = '';
	for (const character of text) {
		const code = character.codePointAt(0);
		if (code === undefined) {
			continue;
		}
		const digraph = DIGRAPHS.get(code);
		if (digraph !== undefined) {
			out += digraph;
			continue;
		}
		const single = SINGLE_CHARACTERS.get(code);
		if (single !== undefined) {
			out += single;
			continue;
		}
		out += character;
	}
	return out;
};
