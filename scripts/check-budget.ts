import { Glob } from 'bun';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const DEFAULT_ROOT = 'dist/web';
const DEFAULT_MAX_ASSETS = 25000;
const IMAGE_EXTENSIONS = new Set(['.png', '.svg', '.ico', '.webp']);
const REFRESH_PATTERN = /<meta[^>]+http-equiv\s*=\s*["']?refresh/i;

interface Counts {
	contentPages: number;
	redirectPages: number;
	images: number;
	otherAssets: number;
	htmlBytes: number;
}

interface Timing {
	elapsed: string | null;
	maxRssKb: number | null;
}

interface Options {
	root: string;
	timeFile: string | null;
}

const parseArgs = (argv: string[]): Options | null => {
	let root = DEFAULT_ROOT;
	let timeFile: string | null = null;
	for (let index = 0; index < argv.length; index++) {
		const arg = argv[index];
		if (arg === '--time-file') {
			const value = argv.at(index + 1);
			if (value === undefined) {
				console.error('check-budget: --time-file needs a path');
				return null;
			}
			timeFile = value;
			index++;
			continue;
		}
		root = arg;
	}
	return { root, timeFile };
};

const readCeiling = (): number | null => {
	const raw = process.env.HELP_MAX_ASSETS;
	if (raw === undefined || raw === '') {
		return DEFAULT_MAX_ASSETS;
	}
	const value = Number.parseInt(raw, 10);
	if (!Number.isInteger(value) || value <= 0) {
		console.error(`check-budget: HELP_MAX_ASSETS must be a positive integer, got "${raw}"`);
		return null;
	}
	return value;
};

/** Read the fields GNU `time -v` writes, when the file contains them. */
const parseTiming = (text: string): Timing => {
	const elapsed = /Elapsed \(wall clock\) time \([^)]*\):\s*(.+)$/m.exec(text)?.[1].trim() ?? null;
	const rss = /Maximum resident set size \(kbytes\):\s*(\d+)/.exec(text)?.[1];
	let maxRssKb: number | null = null;
	if (rss !== undefined) {
		maxRssKb = Number.parseInt(rss, 10);
	}
	return { elapsed, maxRssKb };
};

const countFiles = async (rootDir: string): Promise<Counts> => {
	const counts: Counts = { contentPages: 0, redirectPages: 0, images: 0, otherAssets: 0, htmlBytes: 0 };
	for await (const relative of new Glob('**/*').scan({ cwd: rootDir, onlyFiles: true })) {
		if (relative.toLowerCase().endsWith('.html')) {
			const path = join(rootDir, relative);
			counts.htmlBytes += statSync(path).size;
			const text = await Bun.file(path).text();
			if (REFRESH_PATTERN.test(text)) {
				counts.redirectPages++;
			} else {
				counts.contentPages++;
			}
			continue;
		}
		if (IMAGE_EXTENSIONS.has(extname(relative).toLowerCase())) {
			counts.images++;
			continue;
		}
		counts.otherAssets++;
	}
	return counts;
};

const main = async (): Promise<void> => {
	const options = parseArgs(process.argv.slice(2));
	if (options === null) {
		process.exitCode = 1;
		return;
	}
	const rootDir = resolve(process.cwd(), options.root);
	if (!existsSync(rootDir)) {
		console.error(`check-budget: ${options.root} does not exist`);
		process.exitCode = 1;
		return;
	}
	const ceiling = readCeiling();
	if (ceiling === null) {
		process.exitCode = 1;
		return;
	}
	let timing: Timing = { elapsed: null, maxRssKb: null };
	if (options.timeFile !== null) {
		const timePath = resolve(process.cwd(), options.timeFile);
		if (!existsSync(timePath)) {
			console.error(`check-budget: ${options.timeFile} does not exist`);
			process.exitCode = 1;
			return;
		}
		timing = parseTiming(readFileSync(timePath, 'utf8'));
	}
	const counts = await countFiles(rootDir);
	const total = counts.contentPages + counts.redirectPages + counts.images + counts.otherAssets;
	console.log(`Content pages: ${counts.contentPages}`);
	console.log(`Redirect pages: ${counts.redirectPages}`);
	console.log(`Images: ${counts.images}`);
	console.log(`Other assets: ${counts.otherAssets}`);
	console.log(`HTML bytes: ${counts.htmlBytes}`);
	if (counts.contentPages > 0) {
		console.log(`Average HTML bytes per content page: ${Math.round(counts.htmlBytes / counts.contentPages)}`);
	}
	console.log(`Total files: ${total} (ceiling ${ceiling})`);
	if (timing.elapsed !== null) {
		console.log(`Build time: ${timing.elapsed}`);
	}
	if (timing.maxRssKb !== null) {
		console.log(`Peak memory: ${timing.maxRssKb} kB`);
	}
	if (total > ceiling) {
		console.error(
			`check-budget: ${total} assets exceed HELP_MAX_ASSETS=${ceiling}; confirm the Cloudflare Workers static asset limit or choose a supported redirect mechanism. Do not drop pages.`,
		);
		process.exitCode = 1;
	}
};

void main();
