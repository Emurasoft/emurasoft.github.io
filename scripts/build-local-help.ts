import { Glob } from 'bun';
import { zipSync, type Zippable } from 'fflate';
import { copyFileSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parse } from 'node-html-parser';
import allowlistData from '../src/data/link-allowlist.json';
import legacyRedirectsData from '../src/data/legacy-redirects.json';
import { isExternalHref } from '../src/lib/help-url';
import { LANGS, type Lang } from '../src/lib/langs';
import { redirectOutputFile, type LegacyRedirect } from '../src/lib/legacy-redirects';
import {
	type OfflineContext,
	type OfflineProblem,
	inlineSvgUrls,
	rewriteCss,
	rewriteHtml,
	URL_ATTRIBUTES,
} from './lib/offline';

const ROOT = resolve(import.meta.dir, '..');
const DIST_ROOT = join(ROOT, 'dist', 'web');
const OUT_ROOT = join(ROOT, 'dist', 'local-help');
const HELP_ROOT = join(OUT_ROOT, 'Help');
const MAX_REPORTED = 100;
const ZIP_LEVEL = 6;

const REDIRECTS = new Set((legacyRedirectsData as LegacyRedirect[]).map(redirectOutputFile));

function normalize(path: string): string {
	return path.split('\\').join('/');
}

function loadAllowlist(): ReadonlySet<string> {
	if (!Array.isArray(allowlistData) || !allowlistData.every((item) => typeof item === 'string')) {
		throw new Error('Invalid link allowlist');
	}
	return new Set(allowlistData);
}

function fail(message: string): never {
	console.error(`local-help: ${message}`);
	process.exit(1);
}

function isExcluded(lang: Lang, relative: string): boolean {
	return REDIRECTS.has(`${lang}/${relative}`) || relative === '404.html' || relative === 'sitemap.xml';
}

function targetPath(lang: Lang, relative: string): string {
	return join(HELP_ROOT, lang, relative);
}

function ensureParent(path: string): void {
	mkdirSync(dirname(path), { recursive: true });
}

async function copyLanguage(lang: Lang, problems: OfflineProblem[], ctx: OfflineContext): Promise<void> {
	const sourceRoot = join(DIST_ROOT, lang);
	for await (const relative of new Glob('**/*').scan({ cwd: sourceRoot, onlyFiles: true })) {
		const withinLanguage = normalize(relative);
		if (isExcluded(lang, withinLanguage)) {
			continue;
		}
		const source = join(sourceRoot, relative);
		const target = targetPath(lang, withinLanguage);
		ensureParent(target);
		if (withinLanguage.endsWith('.html')) {
			const html = await Bun.file(source).text();
			const rewritten = rewriteHtml(html, `${lang}/${withinLanguage}`, ctx, problems);
			await Bun.write(target, rewritten);
		} else {
			copyFileSync(source, target);
		}
	}
}

async function copySharedAssets(problems: OfflineProblem[], allowlist: ReadonlySet<string>): Promise<void> {
	// The icons are copied before the stylesheets that reference them, so the
	// SVG inlining below finds its targets.
	for (const directory of ['_static', '_astro']) {
		const sourceRoot = join(DIST_ROOT, directory);
		if (!existsSync(sourceRoot)) {
			fail(`missing build directory: dist/web/${directory}`);
		}
		for (const lang of LANGS) {
			const ctx: OfflineContext = { distRoot: DIST_ROOT, lang, allowlist };
			for await (const relative of new Glob('**/*').scan({ cwd: sourceRoot, onlyFiles: true })) {
				const within = normalize(relative);
				const source = join(sourceRoot, relative);
				const target = targetPath(lang, `${directory}/${within}`);
				ensureParent(target);
				if (within.endsWith('.css')) {
					const css = await Bun.file(source).text();
					const rewritten = rewriteCss(css, `${lang}/${directory}/${within}`, ctx, problems);
					await Bun.write(target, inlineSvgUrls(rewritten, target));
				} else {
					copyFileSync(source, target);
				}
			}
		}
	}
}

async function validateOfflineTree(allowlist: ReadonlySet<string>): Promise<OfflineProblem[]> {
	const problems: OfflineProblem[] = [];
	for (const lang of LANGS) {
		const base = join(HELP_ROOT, lang);
		for await (const relative of new Glob('**/*.html').scan({ cwd: base, onlyFiles: true })) {
			const file = join(base, relative);
			const sourceRel = `${lang}/${normalize(relative)}`;
			const text = await Bun.file(file).text();
			const root = parse(text);
			for (const { selector, attribute } of URL_ATTRIBUTES) {
				for (const element of root.querySelectorAll(selector)) {
					const value = element.getAttribute(attribute);
					if (value === undefined || !isInternalRelative(value, allowlist)) {
						continue;
					}
					const path = value.split('#')[0].split('?')[0];
					const target = path === '' ? file : resolve(dirname(file), path);
					if (!existsSync(target) || !statSync(target).isFile()) {
						problems.push({ file: sourceRel, url: value, reason: 'unresolved' });
					}
				}
			}
		}
	}
	return problems;
}

function isInternalRelative(value: string, allowlist: ReadonlySet<string>): boolean {
	const trimmed = value.trim();
	if (trimmed === '' || trimmed.startsWith('#') || trimmed.startsWith('/')) {
		return false;
	}
	if (allowlist.has(value) || allowlist.has(trimmed)) {
		return false;
	}
	return !isExternalHref(trimmed);
}

function reportProblems(problems: OfflineProblem[]): void {
	for (const problem of problems.slice(0, MAX_REPORTED)) {
		if (problem.reason === 'inline-module') {
			console.error(`local-help: ${problem.file}: inline module script cannot run from file://`);
		} else if (problem.reason === 'unshipped') {
			console.error(`local-help: ${problem.file}: target is not shipped: ${problem.url}`);
		} else {
			console.error(`local-help: ${problem.file}: unresolved ${problem.url}`);
		}
	}
	if (problems.length > MAX_REPORTED) {
		console.error(`local-help: ... ${problems.length - MAX_REPORTED} more problems`);
	}
}

async function languageEntries(lang: Lang): Promise<Zippable> {
	const entries: Zippable = {};
	const base = join(HELP_ROOT, lang);
	for await (const relative of new Glob('**/*').scan({ cwd: base, onlyFiles: true })) {
		const within = normalize(relative);
		entries[`Help/${lang}/${within}`] = new Uint8Array(await Bun.file(join(base, relative)).arrayBuffer());
	}
	return entries;
}

async function writeArchive(name: string, entries: Zippable): Promise<void> {
	const data = zipSync(entries, { level: ZIP_LEVEL });
	await Bun.write(join(OUT_ROOT, `${name}.zip`), data);
	const size = (data.byteLength / 1024 / 1024).toFixed(1);
	console.log(`local-help: ${name}.zip (${size} MiB)`);
}

async function main(): Promise<void> {
	if (!existsSync(DIST_ROOT)) {
		fail('dist/web does not exist; run bun run build first');
	}
	const allowlist = loadAllowlist();
	const problems: OfflineProblem[] = [];
	rmSync(OUT_ROOT, { recursive: true, force: true });
	mkdirSync(HELP_ROOT, { recursive: true });

	for (const lang of LANGS) {
		const ctx: OfflineContext = { distRoot: DIST_ROOT, lang, allowlist };
		await copyLanguage(lang, problems, ctx);
	}
	await copySharedAssets(problems, allowlist);
	problems.push(...(await validateOfflineTree(allowlist)));
	if (problems.length > 0) {
		reportProblems(problems);
		console.error(`local-help: ${problems.length} problem(s); no archives written`);
		process.exitCode = 1;
		return;
	}

	const combined: Zippable = {};
	for (const lang of LANGS) {
		const entries = await languageEntries(lang);
		Object.assign(combined, entries);
		await writeArchive(lang, entries);
	}
	await writeArchive('archive', combined);
}

void main();
