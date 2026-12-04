/**
 * In-place conversion of the images in one or more `_images` directories.
 *
 * Every file is prepared with `prepareImage`, which applies the same encoding
 * rules as the original converter. The WebP is written beside its source and
 * the source is deleted, so a served image keeps its name. Two files that would
 * write the same destination stop the run before anything is written.
 *
 * The pixel-key deduplication of the out-dir pipeline is not used here: two
 * files with identical pixels may both be referenced by name, so each one has
 * to convert.
 */
import { existsSync, readFileSync, statSync, unlinkSync } from 'node:fs';
import { basename, dirname, extname, join, resolve, sep } from 'node:path';
import type { Diagnostic } from './media-key';
import { mapPool, mediaPoolLimit, writeFileAtomic } from './media-key';
import type { PreparedImage } from './media-encode';
import { prepareImage } from './media-encode';
import { compareText, describeError, formatBytes, isInside, walkFiles } from './media-shared';

export interface ConvertDirectoryOptions {
	/** The repository root. */
	root: string;
	/** Absolute directories to convert; each must be inside `<root>/public`. */
	directories: string[];
	onDiagnostic?: Diagnostic;
}

export interface DirectoryResult {
	/** The directory relative to the repository root, with forward slashes. */
	directory: string;
	converted: number;
	unchanged: number;
	failed: number;
}

export interface ConvertResult {
	directories: DirectoryResult[];
	failed: number;
}

/** A problem that stops the whole run before anything is written. */
export class ConvertError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'ConvertError';
	}
}

interface PreparedOutcome {
	ok: boolean;
	source: string;
	sourceBytes: number;
	image?: PreparedImage;
	error?: string;
}

interface FilePlan {
	directory: string;
	source: string;
	target: string;
	targetKey: string;
	prepared: PreparedImage;
	sourceBytes: number;
}

/** Windows compares paths case-insensitively, so `Hero.webp` and `hero.webp` are one file. */
const pathKey = (path: string): string => {
	if (process.platform === 'win32') {
		return path.toLowerCase();
	}
	return path;
};

/** Shows a path relative to the repository root when it lives inside it. */
const displayPath = (root: string, path: string): string => {
	if (isInside(root, path)) {
		return relativeToRoot(root, path);
	}
	return path;
};

const relativeToRoot = (root: string, path: string): string => {
	const relativePath = path.slice(root.length);
	const trimmed = relativePath.startsWith(sep) ? relativePath.slice(1) : relativePath;
	return trimmed.split(sep).join('/');
};

/** The destination beside the source: the same stem with the prepared extension. */
const targetFor = (source: string, prepared: PreparedImage): string => {
	const name = basename(source);
	const extension = extname(name);
	return join(dirname(source), `${name.slice(0, name.length - extension.length)}.${prepared.outputFormat}`);
};

/** The summary a run prints after writing, naming the 256-color rule when it applied. */
const wroteLine = (display: string, sourceSize: number, prepared: PreparedImage): string => {
	let outputLabel = 'WebP';
	if (prepared.outputFormat === 'svg') {
		outputLabel = 'SVG';
	}
	let quantizationNote = '';
	if (prepared.quantized === true) {
		const fraction = prepared.changedFraction ?? 0;
		quantizationNote = `, 256 colors, ${(fraction * 100).toFixed(1)}% of pixels changed`;
	}
	const sourceSizeText = formatBytes(sourceSize);
	const outputSizeText = formatBytes(prepared.bytes.length);
	return `convert: wrote ${display} (${prepared.format.toUpperCase()} ${sourceSizeText} -> ${outputLabel} ${outputSizeText}${quantizationNote})`;
};

/** Reads and encodes one file, turning every failure into an outcome. */
const prepareOne = async (root: string, source: string, onDiagnostic: Diagnostic): Promise<PreparedOutcome> => {
	const display = displayPath(root, source);
	let bytes: Buffer;
	try {
		bytes = readFileSync(source);
	} catch (error) {
		return { ok: false, source, sourceBytes: 0, error: `cannot read source file: ${display}: ${describeError(error)}` };
	}
	try {
		const image = await prepareImage(bytes, display, onDiagnostic);
		return { ok: true, source, sourceBytes: bytes.length, image };
	} catch (error) {
		return { ok: false, source, sourceBytes: bytes.length, error: describeError(error) };
	}
};

/** The WebP files in a directory keyed by lowercase stem, so a look-up ignores case. */
const convertOneDirectory = async (
	root: string,
	directory: string,
	onDiagnostic: Diagnostic,
	result: DirectoryResult,
): Promise<FilePlan[]> => {
	const files: string[] = [];
	walkFiles(
		directory,
		(path) => {
			files.push(path);
		},
		(line) => {
			onDiagnostic(`warning: cannot scan ${displayPath(root, directory)}: ${line}`);
		},
	);
	const outcomes = await mapPool(files, mediaPoolLimit, (source) => prepareOne(root, source, onDiagnostic));
	const plans: FilePlan[] = [];
	for (const outcome of outcomes) {
		if (!outcome.ok || outcome.image === undefined) {
			onDiagnostic(`error: ${outcome.error ?? 'unknown conversion failure'}`);
			result.failed += 1;
			continue;
		}
		const target = targetFor(outcome.source, outcome.image);
		plans.push({
			directory,
			source: outcome.source,
			target,
			targetKey: pathKey(target),
			prepared: outcome.image,
			sourceBytes: outcome.sourceBytes,
		});
	}
	return plans;
};

/** Returns the bytes already at the destination, or null when there are none. */
const readExisting = (source: string, target: string): Buffer | null => {
	const path = pathKey(source) === pathKey(target) ? source : target;
	if (!existsSync(path)) {
		return null;
	}
	try {
		return readFileSync(path);
	} catch {
		return null;
	}
};

const writePlans = async (
	root: string,
	plans: FilePlan[],
	results: Map<string, DirectoryResult>,
	onDiagnostic: Diagnostic,
): Promise<void> => {
	for (const plan of plans) {
		const result = results.get(plan.directory);
		if (result === undefined) {
			continue;
		}
		const existing = readExisting(plan.source, plan.target);
		if (existing !== null && existing.equals(plan.prepared.bytes)) {
			result.unchanged += 1;
			continue;
		}
		const shownTarget = displayPath(root, plan.target);
		try {
			await writeFileAtomic(plan.target, plan.prepared.bytes);
		} catch (error) {
			onDiagnostic(`error: ${shownTarget}: ${describeError(error)}`);
			result.failed += 1;
			continue;
		}
		onDiagnostic(wroteLine(shownTarget, plan.sourceBytes, plan.prepared));
		if (pathKey(plan.source) !== plan.targetKey) {
			try {
				unlinkSync(plan.source);
			} catch (error) {
				onDiagnostic(`error: cannot remove source: ${displayPath(root, plan.source)}: ${describeError(error)}`);
				result.failed += 1;
				continue;
			}
		}
		result.converted += 1;
	}
};

/**
 * Converts every image in the given directories. A destination collision is the
 * only fatal problem; every other failure is reported and the remaining files
 * still convert.
 */
export const convertDirectories = async (options: ConvertDirectoryOptions): Promise<ConvertResult> => {
	const onDiagnostic = options.onDiagnostic ?? ((): void => {});
	const root = resolve(options.root);
	const publicRoot = join(root, 'public');
	const directories = [...new Set(options.directories.map((directory) => resolve(directory)))];
	for (const directory of directories) {
		const shown = displayPath(root, directory);
		if (!isInside(publicRoot, directory)) {
			throw new ConvertError(`directory must stay inside public/: ${shown}`);
		}
		if (!existsSync(directory) || !statSync(directory).isDirectory()) {
			throw new ConvertError(`directory not found: ${shown}`);
		}
	}

	const results = new Map<string, DirectoryResult>();
	const plans: FilePlan[] = [];
	for (const directory of directories) {
		const result: DirectoryResult = {
			directory: displayPath(root, directory),
			converted: 0,
			unchanged: 0,
			failed: 0,
		};
		results.set(directory, result);
		plans.push(...(await convertOneDirectory(root, directory, onDiagnostic, result)));
	}

	const byTarget = new Map<string, FilePlan>();
	const collisions: string[] = [];
	for (const plan of plans) {
		const first = byTarget.get(plan.targetKey);
		if (first === undefined) {
			byTarget.set(plan.targetKey, plan);
			continue;
		}
		collisions.push(
			`two inputs would write the same destination: ${displayPath(root, plan.target)} (${displayPath(root, first.source)}, ${displayPath(root, plan.source)})`,
		);
	}
	if (collisions.length > 0) {
		throw new ConvertError(collisions.join('\n'));
	}

	const ordered = plans.toSorted((left, right) => compareText(left.source, right.source));
	await writePlans(root, ordered, results, onDiagnostic);
	let failed = 0;
	for (const result of results.values()) {
		failed += result.failed;
	}
	return { directories: [...results.values()], failed };
};
