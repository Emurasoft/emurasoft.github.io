import { Glob } from 'bun';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse } from 'node-html-parser';

const DEFAULT_ROOT = 'dist/web';
const SITE_HOST = 'help.emeditor.com';
const OPAQUE_SCHEMES = ['data', 'javascript', 'mailto'];

interface Problem {
	file: string;
	link: string;
}

const normalize = (path: string): string => {
	return path.split('\\').join('/');
};

/** Match the check in help_urls.py: a served link must not name a `.html` file. */
const isHtmlLink = (value: string): boolean => {
	const trimmed = value.trim();
	if (trimmed.length === 0 || trimmed.startsWith('#')) {
		return false;
	}
	let link: URL;
	try {
		link = new URL(trimmed, `http://${SITE_HOST}/`);
	} catch {
		return false;
	}
	const scheme = link.protocol.slice(0, -1);
	if (OPAQUE_SCHEMES.some((opaque) => opaque === scheme)) {
		return false;
	}
	if (link.hostname !== SITE_HOST) {
		return false;
	}
	return link.pathname.toLowerCase().endsWith('.html');
};

const htmlLinks = (text: string): string[] => {
	const links: string[] = [];
	for (const element of parse(text).querySelectorAll('[href], [action]')) {
		const href = element.getAttribute('href');
		if (href !== undefined) {
			links.push(href);
		}
		const action = element.getAttribute('action');
		if (action !== undefined) {
			links.push(action);
		}
	}
	return links;
};

const findProblems = async (rootDir: string): Promise<{ problems: Problem[]; htmlFiles: number; sitemaps: number }> => {
	const problems: Problem[] = [];
	let htmlFiles = 0;
	for await (const relative of new Glob('**/*.html').scan({ cwd: rootDir })) {
		htmlFiles++;
		const file = normalize(relative);
		const text = await Bun.file(join(rootDir, relative)).text();
		if (!text.toLowerCase().includes('.html')) {
			continue;
		}
		for (const link of htmlLinks(text)) {
			if (isHtmlLink(link)) {
				problems.push({ file, link });
			}
		}
	}
	let sitemaps = 0;
	for await (const relative of new Glob('**/sitemap*.xml').scan({ cwd: rootDir })) {
		sitemaps++;
		const text = await Bun.file(join(rootDir, relative)).text();
		if (text.includes('.html')) {
			problems.push({ file: normalize(relative), link: 'sitemap contains a .html URL' });
		}
	}
	return { problems, htmlFiles, sitemaps };
};

const main = async (): Promise<void> => {
	const rootArg = process.argv[2] ?? DEFAULT_ROOT;
	const rootDir = resolve(process.cwd(), rootArg);
	if (!existsSync(rootDir)) {
		console.error(`check-served-urls: ${rootArg} does not exist`);
		process.exitCode = 1;
		return;
	}
	const { problems, htmlFiles, sitemaps } = await findProblems(rootDir);
	for (const problem of problems) {
		console.error(`${problem.file}: ${problem.link}`);
	}
	console.log(`Checked ${htmlFiles} HTML files and ${sitemaps} sitemaps.`);
	if (problems.length > 0) {
		process.exitCode = 1;
	}
};

void main();
