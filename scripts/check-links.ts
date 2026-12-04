import { Glob } from 'bun';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse } from 'node-html-parser';
import allowlistData from '../src/data/link-allowlist.json';
import { outputFileForUrl, pageUrlForOutputFile } from './lib/served-output';

const DEFAULT_ROOT = 'dist/web';
const MAX_REPORTED = 100;
const META_REFRESH = /<meta[^>]*http-equiv=["']?refresh["']?[^>]*>/i;

interface Problem {
	file: string;
	url: string;
}

interface ScanResult {
	htmlFiles: number;
	links: number;
	problems: Problem[];
}

const normalize = (path: string): string => {
	return path.split('\\').join('/');
};

const loadAllowlist = (): ReadonlySet<string> => {
	if (!Array.isArray(allowlistData) || !allowlistData.every((item) => typeof item === 'string')) {
		throw new Error('Invalid link allowlist');
	}
	return new Set(allowlistData);
};

const scan = async (rootDir: string): Promise<ScanResult> => {
	const allowlist = loadAllowlist();
	const problems: Problem[] = [];
	let htmlFiles = 0;
	let links = 0;
	for await (const relative of new Glob('**/*.html').scan({ cwd: rootDir })) {
		const file = normalize(relative);
		const text = await Bun.file(join(rootDir, relative)).text();
		if (META_REFRESH.test(text)) {
			continue;
		}
		htmlFiles++;
		if (!text.includes('href') && !text.includes('src')) {
			continue;
		}
		const pageUrl = pageUrlForOutputFile(file);
		for (const element of parse(text).querySelectorAll('a[href], img[src]')) {
			const url = element.getAttribute('href') ?? element.getAttribute('src');
			if (url === undefined) {
				continue;
			}
			links++;
			if (allowlist.has(url) || allowlist.has(url.trim())) {
				continue;
			}
			if (outputFileForUrl(rootDir, url, pageUrl).status === 'missing') {
				problems.push({ file, url });
			}
		}
	}
	return { htmlFiles, links, problems };
};

const main = async (): Promise<void> => {
	const rootArg = process.argv[2] ?? DEFAULT_ROOT;
	const rootDir = resolve(process.cwd(), rootArg);
	if (!existsSync(rootDir)) {
		console.error(`check-links: ${rootArg} does not exist`);
		process.exitCode = 1;
		return;
	}
	const { htmlFiles, links, problems } = await scan(rootDir);
	for (const problem of problems.slice(0, MAX_REPORTED)) {
		console.error(`check-links: ${problem.file}: unresolved ${problem.url}`);
	}
	if (problems.length > MAX_REPORTED) {
		console.error(`check-links: ... ${problems.length - MAX_REPORTED} more unresolved targets`);
	}
	console.log(`Checked ${htmlFiles} HTML pages and ${links} links and images: ${problems.length} unresolved.`);
	if (problems.length > 0) {
		process.exitCode = 1;
	}
};

void main();
