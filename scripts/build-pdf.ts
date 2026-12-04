import { spawnSync } from 'node:child_process';
import { existsSync, rmSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildBookStructure, writeBookHtml } from './lib/pdf-book';

const ROOT = resolve(import.meta.dir, '..');
const OUTPUT_DIRECTORY = 'dist/pdf/en';
const HTML_PATH = `${OUTPUT_DIRECTORY}/book.html`;
const PDF_PATH = `${OUTPUT_DIRECTORY}/emeditor-en.pdf`;
const STYLESHEET_PATH = 'pdf/print.css';
const DOCKER_IMAGE = 'emeditor-help-pdf';
const USAGE = 'Usage: bun run pdf -- [en] [--limit N] [--html-only] [--docker]';
const WEASYPRINT_MISSING =
	'PDF generation needs WeasyPrint. Install it from pdf/requirements.txt, or start Docker Desktop for the local fallback. Use "bun run pdf:html" to assemble the print HTML without rendering.';

interface Options {
	lang: 'en';
	limit: number | null;
	htmlOnly: boolean;
	docker: boolean;
}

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
	if (positional.length > 1 || (positional.length === 1 && positional[0] !== 'en')) {
		fail('PDF generation supports only English (en) for now.');
	}
	return { lang: 'en', limit, htmlOnly, docker };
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

const renderWithNative = (): void => {
	const status = run('weasyprint', ['-s', STYLESHEET_PATH, HTML_PATH, PDF_PATH]);
	if (status !== 0) {
		fail(`WeasyPrint exited with exit code ${status}.`);
	}
};

const renderWithDocker = (): void => {
	if (!succeeds('docker', ['image', 'inspect', DOCKER_IMAGE])) {
		console.log(`pdf: building the ${DOCKER_IMAGE} image`);
		const status = run('docker', ['build', '-t', DOCKER_IMAGE, '-f', 'pdf/Dockerfile', 'pdf']);
		if (status !== 0) {
			fail(`Docker image build failed with exit code ${status}.`);
		}
	}
	const source = ROOT.split('\\').join('/');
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
		HTML_PATH,
		PDF_PATH,
	]);
	if (status !== 0) {
		fail(`WeasyPrint exited with exit code ${status}.`);
	}
};

const verifyPdf = (): void => {
	const path = resolve(ROOT, PDF_PATH);
	if (!existsSync(path)) {
		fail(`WeasyPrint did not write ${PDF_PATH}.`);
	}
	if (statSync(path).size === 0) {
		fail(`WeasyPrint wrote an empty ${PDF_PATH}.`);
	}
	const info = spawnSync('pdfinfo', [path], { encoding: 'utf8' });
	if (info.error === undefined && info.status === 0) {
		const pages = /^Pages:\s+(\d+)/m.exec(info.stdout);
		if (pages !== null) {
			console.log(`pdf: ${pages[1]} PDF pages`);
		}
	}
	console.log(`pdf: wrote ${PDF_PATH}`);
};

const main = (): void => {
	const options = parseArgs(process.argv.slice(2));
	const startedAt = performance.now();
	const structure = buildBookStructure({ lang: options.lang, limit: options.limit });
	writeBookHtml(structure, resolve(ROOT, OUTPUT_DIRECTORY));
	console.log(`pdf: ${structure.pages.length} Help pages, ${structure.chapters.length} chapters`);
	console.log(`pdf: wrote ${HTML_PATH}`);
	if (options.htmlOnly) {
		return;
	}
	const renderer = selectRenderer(options.docker);
	rmSync(resolve(ROOT, PDF_PATH), { force: true });
	console.log(`pdf: rendering with ${renderer === 'native' ? 'WeasyPrint' : 'Docker'}`);
	const renderStartedAt = performance.now();
	if (renderer === 'native') {
		renderWithNative();
	} else {
		renderWithDocker();
	}
	verifyPdf();
	const renderSeconds = ((performance.now() - renderStartedAt) / 1000).toFixed(1);
	const totalSeconds = ((performance.now() - startedAt) / 1000).toFixed(1);
	console.log(`pdf: rendered in ${renderSeconds}s (total ${totalSeconds}s)`);
};

main();
