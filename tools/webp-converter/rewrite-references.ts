/**
 * Points Markdown image destinations under `src/content/help` at the WebP
 * files the converter wrote beside them.
 *
 * Usage:
 *   bun tools/webp-converter/rewrite-references.ts
 *
 * Every destination whose last path segment ends in `.png`, `.jpg`, or `.jpeg`
 * is looked up, case-insensitively, by stem in the same language's
 * `public/<lang>/_images` folder and rewritten to the `.webp` file that is
 * there. External and root-absolute destinations, SVG references, page links,
 * and every other byte of the file stay untouched.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { LANGS } from '../../src/lib/langs';
import type { Diagnostic } from './media-key';
import { compareText, describeError, walkFiles } from './media-shared';

const USAGE_LINE = 'usage: bun tools/webp-converter/rewrite-references.ts';

const HELP = [
	USAGE_LINE,
	'',
	'Rewrites the file extension in every Markdown destination under',
	'src/content/help that names a raster image, using the .webp file with the',
	'same stem in public/<lang>/_images.',
	'',
	'stderr  a per-language summary, the total, and every unmatched reference',
	'exit    0 when every reference was rewritten or left alone, 1 when a raster',
	'        reference has no WebP counterpart or a file cannot be read or',
	'        written, 2 for a usage error',
].join('\n');

/** The destination part of `](...)`, with an optional angle-bracketed form. */
const DESTINATION = /\]\(\s*(<[^>\n]*>|[^)\s]+)/g;

/** A file name the converter would have turned into `.webp`. */
const RASTER_NAME = /^(.+)\.(png|jpe?g)$/i;

const EXTERNAL = /^[a-z][a-z0-9+.-]*:/i;

class UsageError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'UsageError';
	}
}

export interface UnmatchedReference {
	/** The content file relative to the repository root. */
	file: string;
	/** The destination that has no WebP counterpart. */
	url: string;
}

export interface LanguageSummary {
	lang: string;
	files: number;
	references: number;
}

export interface ReferenceResult {
	filesChanged: number;
	referencesChanged: number;
	unmatched: UnmatchedReference[];
	failed: number;
	perLanguage: LanguageSummary[];
}

export interface RewriteOptions {
	root: string;
	onDiagnostic?: Diagnostic;
}

/** The WebP file names in a directory, keyed by lowercase stem. */
const webpMap = (imageDir: string): Map<string, string> => {
	const map = new Map<string, string>();
	if (!existsSync(imageDir) || !statSync(imageDir).isDirectory()) {
		return map;
	}
	const entries = readdirSync(imageDir, { withFileTypes: true }).toSorted((left, right) =>
		compareText(left.name, right.name),
	);
	for (const entry of entries) {
		if (!entry.isFile()) {
			continue;
		}
		const extension = extname(entry.name);
		if (extension.toLowerCase() !== '.webp') {
			continue;
		}
		const stem = entry.name.slice(0, entry.name.length - extension.length);
		const key = stem.toLowerCase();
		if (!map.has(key)) {
			map.set(key, entry.name);
		}
	}
	return map;
};

const decodeStem = (stem: string): string => {
	try {
		return decodeURIComponent(stem);
	} catch {
		return stem;
	}
};

/** The rewritten destination, or null when it is left alone. */
const rewriteDestination = (
	destination: string,
	map: ReadonlyMap<string, string>,
	onUnmatched: (url: string) => void,
): string | null => {
	const bracketed = destination.startsWith('<') && destination.endsWith('>');
	const inner = bracketed ? destination.slice(1, -1) : destination;
	let path = inner;
	let suffix = '';
	const marker = path.search(/[?#]/);
	if (marker >= 0) {
		suffix = path.slice(marker);
		path = path.slice(0, marker);
	}
	if (path === '' || path.startsWith('/') || path.startsWith('#') || path.startsWith('//') || EXTERNAL.test(path)) {
		return null;
	}
	const slash = path.lastIndexOf('/');
	const name = slash >= 0 ? path.slice(slash + 1) : path;
	const match = RASTER_NAME.exec(name);
	if (match === null) {
		return null;
	}
	const target = map.get(decodeStem(match[1]).toLowerCase());
	if (target === undefined) {
		onUnmatched(inner);
		return null;
	}
	const prefix = slash >= 0 ? path.slice(0, slash + 1) : '';
	const rebuilt = `${prefix}${target}${suffix}`;
	if (bracketed) {
		return `<${rebuilt}>`;
	}
	return rebuilt;
};

const rewriteFile = (path: string, map: ReadonlyMap<string, string>, onUnmatched: (url: string) => void): number => {
	const text = readFileSync(path, 'utf8');
	let references = 0;
	const rewritten = text.replaceAll(DESTINATION, (whole: string, destination: string) => {
		const replaced = rewriteDestination(destination, map, onUnmatched);
		if (replaced === null) {
			return whole;
		}
		references += 1;
		return `${whole.slice(0, whole.length - destination.length)}${replaced}`;
	});
	if (references === 0) {
		return 0;
	}
	writeFileSync(path, rewritten);
	return references;
};

export const rewriteReferences = (options: RewriteOptions): ReferenceResult => {
	const root = resolve(options.root);
	const onDiagnostic = options.onDiagnostic ?? ((): void => {});
	const result: ReferenceResult = {
		filesChanged: 0,
		referencesChanged: 0,
		unmatched: [],
		failed: 0,
		perLanguage: [],
	};
	for (const lang of LANGS) {
		const map = webpMap(join(root, 'public', lang, '_images'));
		const contentRoot = join(root, 'src', 'content', 'help', lang);
		const summary: LanguageSummary = { lang, files: 0, references: 0 };
		if (existsSync(contentRoot)) {
			const files: string[] = [];
			walkFiles(
				contentRoot,
				(path) => {
					if (path.endsWith('.md')) {
						files.push(path);
					}
				},
				(line) => {
					onDiagnostic(`warning: cannot scan ${contentRoot}: ${line}`);
				},
			);
			for (const path of files) {
				const shown = showPath(root, path);
				try {
					const references = rewriteFile(path, map, (url) => {
						result.unmatched.push({ file: shown, url });
						onDiagnostic(`error: no WebP image for "${url}" in ${shown}`);
					});
					if (references > 0) {
						summary.files += 1;
						summary.references += references;
					}
				} catch (error) {
					onDiagnostic(`error: cannot rewrite ${shown}: ${describeError(error)}`);
					result.failed += 1;
				}
			}
		}
		result.filesChanged += summary.files;
		result.referencesChanged += summary.references;
		result.perLanguage.push(summary);
	}
	return result;
};

const showPath = (root: string, path: string): string => {
	const relativePath = path.slice(root.length);
	const trimmed = relativePath.startsWith('\\') || relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
	return trimmed.split('\\').join('/');
};

const parseArguments = (argv: string[]): { help: boolean } => {
	let help = false;
	for (const argument of argv) {
		if (argument === '-h' || argument === '--help') {
			help = true;
			continue;
		}
		throw new UsageError(`unexpected argument: ${argument}`);
	}
	return { help };
};

export const main = (argv: string[], root?: string): number => {
	let parsed: { help: boolean };
	try {
		parsed = parseArguments(argv);
	} catch (error) {
		if (error instanceof UsageError) {
			console.error(USAGE_LINE);
			console.error();
			console.error(`usage: ${error.message}`);
			return 2;
		}
		console.error(`error: ${describeError(error)}`);
		return 1;
	}
	if (parsed.help) {
		console.log(HELP);
		return 0;
	}
	const repositoryRoot = root ?? resolve(import.meta.dir, '..', '..');
	const result = rewriteReferences({
		root: repositoryRoot,
		onDiagnostic: (line) => {
			console.error(line);
		},
	});
	for (const summary of result.perLanguage) {
		console.error(`rewrite: ${summary.lang}: ${summary.references} references in ${summary.files} files`);
	}
	console.error(
		`rewrite: ${result.referencesChanged} references in ${result.filesChanged} files across ${LANGS.length} languages`,
	);
	if (result.unmatched.length > 0 || result.failed > 0) {
		return 1;
	}
	return 0;
};

if (import.meta.main) {
	process.exitCode = main(process.argv.slice(2));
}
