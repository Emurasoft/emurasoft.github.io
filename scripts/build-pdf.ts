import { spawnSync } from 'node:child_process';
import { existsSync, rmSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Lang } from '../src/lib/langs';
import { clearSiteCache } from '../src/lib/site';
import { buildBookStructure, writeBookHtml } from './lib/pdf-book';
import { toPosixPath } from './lib/paths';

const ROOT = resolve(import.meta.dir, '..');
const STYLESHEET_PATH = 'pdf/print.css';
const DOCKER_IMAGE = 'emeditor-help-pdf';
const PDF_LANGS = ['en', 'ja', 'zh-cn', 'zh-tw'] as const satisfies readonly Lang[];
const PDF_LANGUAGE_LIST = 'en, ja, zh-cn, and zh-tw';
const USAGE = 'Usage: bun run pdf -- [en|ja|zh-cn|zh-tw ...] [--limit N] [--html-only] [--docker]';
const WEASYPRINT_MISSING =
	'PDF generation needs WeasyPrint. Install it from pdf/requirements.txt, or start Docker Desktop for the local fallback. Use "bun run pdf:html" to assemble the print HTML without rendering.';

type PdfLang = (typeof PDF_LANGS)[number];

interface Options {
	langs: readonly PdfLang[];
	limit: number | null;
	htmlOnly: boolean;
	docker: boolean;
}

const isPdfLang = (value: string): value is PdfLang => {
	return PDF_LANGS.some((lang) => lang === value);
};

const outputDirectory = (lang: PdfLang): string => `dist/pdf/${lang}`;
const htmlPath = (lang: PdfLang): string => `${outputDirectory(lang)}/book.html`;
const pdfPath = (lang: PdfLang): string => `${outputDirectory(lang)}/emeditor-${lang}.pdf`;

const fail: (message: string) => never = (message: string): never => {
	console.error(message);
	process.exit(1);
};

const parseArgs = (args: readonly string[]): Options => {
	let limit: number | null = null;
	let htmlOnly = false;
	let docker = false;
	const positional: string[] = [];
	for (let index = 0; index < args.length; index++) {
		const arg = args[index];
		if (arg === '--limit') {
			if (index + 1 >= args.length) {
				fail(`Invalid --limit value. ${USAGE}`);
			}
			index++;
			const value = args[index];
			if (!/^\d+$/.test(value) || Number(value) < 1) {
				fail(`Invalid --limit value. ${USAGE}`);
			}
			limit = Number(value);
		} else if (arg === '--html-only') {
			htmlOnly = true;
		} else if (arg === '--docker') {
			docker = true;
		} else if (arg.startsWith('-')) {
			fail(`Unknown option ${arg}. ${USAGE}`);
		} else {
			positional.push(arg);
		}
	}
	if (positional.length === 0) {
		return { langs: PDF_LANGS, limit, htmlOnly, docker };
	}
	const langs: PdfLang[] = [];
	for (const value of positional) {
		if (!isPdfLang(value)) {
			fail(`PDF builds support ${PDF_LANGUAGE_LIST}. Unsupported language: ${value}.`);
		}
		if (!langs.includes(value)) {
			langs.push(value);
		}
	}
	return { langs, limit, htmlOnly, docker };
};

const succeeds = (command: string, args: readonly string[]): boolean => {
	const result = spawnSync(command, args, { stdio: 'ignore', cwd: ROOT });
	return result.error === undefined && result.status === 0;
};

const run = (command: string, args: readonly string[]): number => {
	const result = spawnSync(command, args, { stdio: 'inherit', cwd: ROOT });
	if (result.error !== undefined) {
		fail(`${command}: ${result.error.message}`);
	}
	return result.status ?? 1;
};

const selectRenderer = (forceDocker: boolean): 'native' | 'docker' => {
	if (forceDocker) {
		if (!succeeds('docker', ['info'])) {
			fail(WEASYPRINT_MISSING);
		}
		return 'docker';
	}
	if (succeeds('weasyprint', ['--version'])) {
		return 'native';
	}
	if (succeeds('docker', ['info'])) {
		return 'docker';
	}
	fail(WEASYPRINT_MISSING);
};

const renderWithNative = (lang: PdfLang): void => {
	const status = run('weasyprint', ['-s', STYLESHEET_PATH, htmlPath(lang), pdfPath(lang)]);
	if (status !== 0) {
		fail(`WeasyPrint exited with exit code ${status} for ${lang}.`);
	}
};

const renderWithDocker = (lang: PdfLang): void => {
	if (!succeeds('docker', ['image', 'inspect', DOCKER_IMAGE])) {
		console.log(`pdf: building the ${DOCKER_IMAGE} image`);
		const status = run('docker', ['build', '-t', DOCKER_IMAGE, '-f', 'pdf/Dockerfile', 'pdf']);
		if (status !== 0) {
			fail(`Docker image build failed with exit code ${status}.`);
		}
	}
	const source = toPosixPath(ROOT);
	const mount = `type=bind,source=${source},target=/work`;
	const status = run('docker', [
		'run',
		'--rm',
		'--mount',
		mount,
		'-w',
		'/work',
		DOCKER_IMAGE,
		'-s',
		STYLESHEET_PATH,
		htmlPath(lang),
		pdfPath(lang),
	]);
	if (status !== 0) {
		fail(`WeasyPrint exited with exit code ${status} for ${lang}.`);
	}
};

const verifyPdf = (lang: PdfLang): void => {
	const path = resolve(ROOT, pdfPath(lang));
	if (!existsSync(path)) {
		fail(`WeasyPrint did not write ${pdfPath(lang)}.`);
	}
	if (statSync(path).size === 0) {
		fail(`WeasyPrint wrote an empty ${pdfPath(lang)}.`);
	}
	const info = spawnSync('pdfinfo', [path], { encoding: 'utf8' });
	if (info.error === undefined && info.status === 0) {
		const pages = /^Pages:\s+(\d+)/m.exec(info.stdout);
		if (pages !== null) {
			console.log(`pdf[${lang}]: ${pages[1]} PDF pages`);
		}
	}
	console.log(`pdf[${lang}]: wrote ${pdfPath(lang)}`);
};

const main = (): void => {
	const options = parseArgs(process.argv.slice(2));
	const startedAt = performance.now();
	let renderer: 'native' | 'docker' | null = null;
	if (!options.htmlOnly) {
		renderer = selectRenderer(options.docker);
		let rendererName = 'Docker';
		if (renderer === 'native') {
			rendererName = 'WeasyPrint';
		}
		console.log(`pdf: rendering with ${rendererName}`);
	}
	for (const lang of options.langs) {
		const structure = buildBookStructure({ lang, limit: options.limit });
		writeBookHtml(structure, resolve(ROOT, outputDirectory(lang)));
		console.log(`pdf[${lang}]: ${structure.pages.length} Help pages, ${structure.chapters.length} chapters`);
		console.log(`pdf[${lang}]: wrote ${htmlPath(lang)}`);
		if (renderer !== null) {
			rmSync(resolve(ROOT, pdfPath(lang)), { force: true });
			const renderStartedAt = performance.now();
			if (renderer === 'native') {
				renderWithNative(lang);
			} else {
				renderWithDocker(lang);
			}
			verifyPdf(lang);
			const renderSeconds = ((performance.now() - renderStartedAt) / 1000).toFixed(1);
			console.log(`pdf[${lang}]: rendered in ${renderSeconds}s`);
		}
		clearSiteCache();
	}
	const totalSeconds = ((performance.now() - startedAt) / 1000).toFixed(1);
	console.log(`pdf: total ${totalSeconds}s`);
};

main();
