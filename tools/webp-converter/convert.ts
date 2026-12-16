/**
 * Converts the images in the Help `_images` folders to WebP in place.
 *
 * Usage:
 *   bun tools/webp-converter/convert.ts [--dir <path>]...
 *
 * Each source is replaced by a WebP with the same stem and the source is
 * deleted. With no `--dir`, every `public/<lang>/_images` folder is converted.
 * Diagnostics go to stderr; stdout stays empty.
 */
import { existsSync } from 'node:fs';
import { isAbsolute, join, resolve } from 'node:path';
import { LANGS } from '../../src/lib/langs';
import { ConvertError, convertDirectories } from './convert-lib';
import { describeError, isInside } from './media-shared';

const USAGE_LINE = 'usage: bun tools/webp-converter/convert.ts [--dir <path>]...';

const HELP = [
	USAGE_LINE,
	'',
	'Converts every image in the given directories to WebP in place and deletes',
	'the source. With no --dir, every public/<lang>/_images folder is converted.',
	'',
	'  --dir <path>   a directory relative to the repository root, inside public/,',
	'                 with no symbolic links below the root; may be repeated',
	'',
	'stderr  one line per image, one summary per directory, and every error',
	'exit    0 when every image was written or was already up to date, 1 when any',
	'        image failed or two inputs would write the same file, 2 for a usage',
	'        error',
	'',
	'PNG, GIF, TIFF, AVIF, and lossless WebP become lossless WebP at effort 6;',
	'JPEG becomes WebP at quality 60; SVG, lossy WebP, and animated WebP are',
	'copied through. Animated GIFs, multi-page TIFFs, BMP, HEIC, and PDF are',
	'rejected.',
].join('\n');

class UsageError extends Error {
	constructor(message: string) {
		super(message);
		this.name = 'UsageError';
	}
}

interface ParsedArguments {
	help: boolean;
	dirs: string[];
}

const parseArguments = (argv: string[]): ParsedArguments => {
	const dirs: string[] = [];
	let help = false;
	let index = 0;
	while (index < argv.length) {
		const argument = argv[index];
		index += 1;
		if (argument === '--') {
			if (index < argv.length) {
				throw new UsageError('unexpected argument after --');
			}
			break;
		}
		if (argument === '-h' || argument === '--help') {
			help = true;
			break;
		}
		if (argument === '--dir') {
			if (index >= argv.length) {
				throw new UsageError('flag needs an argument: --dir');
			}
			dirs.push(argv[index]);
			index += 1;
			continue;
		}
		if (argument.startsWith('--dir=')) {
			dirs.push(argument.slice('--dir='.length));
			continue;
		}
		if (argument.startsWith('-') && argument !== '-') {
			throw new UsageError(`unknown flag: ${argument}`);
		}
		throw new UsageError(`unexpected argument: ${argument}`);
	}
	return { help, dirs };
};

const printUsage = (): void => {
	console.error(USAGE_LINE);
	console.error();
};

/** Resolves `--dir` values to absolute directories, rejecting anything outside public. */
const resolveDirectories = (root: string, dirs: string[]): string[] => {
	const publicRoot = join(root, 'public');
	if (dirs.length === 0) {
		const defaults: string[] = [];
		for (const lang of LANGS) {
			const directory = join(publicRoot, lang, '_images');
			if (existsSync(directory)) {
				defaults.push(directory);
			}
		}
		return defaults;
	}
	const resolved: string[] = [];
	for (const dir of dirs) {
		if (isAbsolute(dir)) {
			throw new UsageError(`--dir must be relative to the repository root: ${dir}`);
		}
		const absolute = resolve(root, dir);
		if (!isInside(publicRoot, absolute)) {
			throw new UsageError(`--dir must stay inside public/: ${dir}`);
		}
		resolved.push(absolute);
	}
	return resolved;
};

export const main = async (argv: string[], root?: string): Promise<number> => {
	let parsed: ParsedArguments;
	try {
		parsed = parseArguments(argv);
	} catch (error) {
		if (error instanceof UsageError) {
			printUsage();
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
	let directories: string[];
	try {
		directories = resolveDirectories(repositoryRoot, parsed.dirs);
	} catch (error) {
		if (error instanceof UsageError) {
			printUsage();
			console.error(`usage: ${error.message}`);
			return 2;
		}
		console.error(`error: ${describeError(error)}`);
		return 1;
	}

	try {
		const result = await convertDirectories({
			root: repositoryRoot,
			directories,
			onDiagnostic: (line) => {
				console.error(line);
			},
		});
		let converted = 0;
		let unchanged = 0;
		let failed = 0;
		for (const directory of result.directories) {
			converted += directory.converted;
			unchanged += directory.unchanged;
			failed += directory.failed;
			console.error(
				`convert: ${directory.directory}: ${directory.converted} converted, ${directory.unchanged} unchanged, ${directory.failed} failed`,
			);
		}
		console.error(`convert: ${converted} converted, ${unchanged} unchanged, ${failed} failed`);
		if (result.failed > 0) {
			return 1;
		}
		return 0;
	} catch (error) {
		if (error instanceof ConvertError) {
			for (const line of error.message.split('\n')) {
				console.error(`error: ${line}`);
			}
			return 1;
		}
		console.error(`error: ${describeError(error)}`);
		return 1;
	}
};

if (import.meta.main) {
	process.exitCode = await main(process.argv.slice(2));
}
