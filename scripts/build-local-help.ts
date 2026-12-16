import { Glob } from 'bun';
import { zipSync, type Zippable } from 'fflate';
import { copyFileSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parse } from 'node-html-parser';
import { mapConcurrent } from '../src/lib/concurrency';
import { describeError } from '../src/lib/errors';
import { isExternalHref, servedHref } from '../src/lib/help-url';
import { LANGS, type Lang } from '../src/lib/langs';
import { loadAllowlist } from '../src/lib/link-allowlist';
import { filterSidebarNavSource, parseSidebarNavSource } from '../src/lib/sidebar-nav';
import {
	type OfflineContext,
	type OfflineProblem,
	CHROME_SCRIPT_NAME,
	CHROME_SLOTS,
	THEME_SCRIPT_NAME,
	THEME_SCRIPT_SOURCE,
	bundleModuleChunk,
	chromeScript,
	inlineSvgUrls,
	minifyPageHtml,
	minifyScript,
	minifySidebarNavSource,
	rewriteCss,
	rewriteHtml,
	URL_ATTRIBUTE_BY_TAG,
	URL_SELECTOR,
} from './lib/offline';
import { toPosixPath } from './lib/paths';
import { buildDataScript, buildRuntimeScript, injectSearchScripts, isIndexFile } from './lib/search-offline';

const ROOT = resolve(import.meta.dir, '..');
const DIST_ROOT = join(ROOT, 'dist', 'web');
const OUT_ROOT = join(ROOT, 'dist', 'local-help');
const HELP_ROOT = join(OUT_ROOT, 'Help');
const MAX_REPORTED = 100;
const ZIP_LEVEL = 9;
const COPY_CONCURRENCY = 8;

/** One written page, kept so the link validator can read it before minification. */
interface OfflinePage {
	/** The file that was written, used to resolve its relative links. */
	file: string;
	/** The page path reported in problems, e.g. `en/cmd/index.html`. */
	sourceRel: string;
	/** The rewritten markup before minification, which the validator reads. */
	html: string;
}

const fail: (message: string) => never = (message: string): never => {
	console.error(`local-help: ${message}`);
	process.exit(1);
};

const isExcluded = (relative: string): boolean => {
	if (relative === 'pagefind' || relative.startsWith('pagefind/')) {
		// The archive ships the embedded runtime and index instead.
		return true;
	}
	if (relative === 'about/thirdPartyLicenses.html' || relative === 'about/thirdPartyLicenses.md') {
		// The license page stays on the website; the archive does not carry it
		// or its Markdown copy.
		return true;
	}
	return relative === '404.html' || relative === 'sitemap.xml';
};

const targetPath = (lang: Lang, relative: string): string => {
	return join(HELP_ROOT, lang, relative);
};

const ensureParent = (path: string): void => {
	mkdirSync(dirname(path), { recursive: true });
};

const copyLanguage = async (
	lang: Lang,
	problems: OfflineProblem[],
	ctx: OfflineContext,
	pages: OfflinePage[],
): Promise<void> => {
	const sourceRoot = join(DIST_ROOT, lang);
	const files: string[] = [];
	for await (const relative of new Glob('**/*').scan({ cwd: sourceRoot, onlyFiles: true })) {
		files.push(relative);
	}
	await mapConcurrent(files, COPY_CONCURRENCY, async (relative) => {
		const withinLanguage = toPosixPath(relative);
		if (isExcluded(withinLanguage)) {
			return;
		}
		const source = join(sourceRoot, relative);
		const target = targetPath(lang, withinLanguage);
		ensureParent(target);
		if (!withinLanguage.endsWith('.html')) {
			copyFileSync(source, target);
			return;
		}
		const html = await Bun.file(source).text();
		const rewritten = rewriteHtml(html, `${lang}/${withinLanguage}`, ctx, problems);
		// Inject after rewriting: the generated scripts do not exist in the
		// build output, so the rewriter must not try to resolve them.
		let output = rewritten;
		if (withinLanguage === 'search.html') {
			output = injectSearchScripts(rewritten);
		}
		await Bun.write(target, minifyPageHtml(output));
		// The shipped page omits optional end tags, which node-html-parser
		// mis-parses, so the link validator reads this markup instead of the file.
		pages.push({ file: target, sourceRel: `${lang}/${withinLanguage}`, html: output });
	});
};

/**
 * Write the embedded search scripts beside `search.html`: the Pagefind runtime
 * as a classic script and this language's index bytes.
 */
const writeOfflineSearch = async (lang: Lang): Promise<void> => {
	const bundleRoot = join(DIST_ROOT, lang, 'pagefind');
	if (!existsSync(bundleRoot)) {
		fail(`missing Pagefind bundle: dist/web/${lang}/pagefind (run bun run build)`);
	}
	const runtimeSource = join(bundleRoot, 'pagefind.js');
	if (!existsSync(runtimeSource)) {
		fail(`missing Pagefind runtime: dist/web/${lang}/pagefind/pagefind.js (run bun run build)`);
	}
	let runtime: string;
	try {
		runtime = minifyScript(buildRuntimeScript(await Bun.file(runtimeSource).text()));
	} catch (error) {
		fail(describeError(error).replace(/^local-help: /, ''));
	}
	const files: Record<string, string> = {};
	for await (const relative of new Glob('**/*').scan({ cwd: bundleRoot, onlyFiles: true })) {
		const within = toPosixPath(relative);
		if (!isIndexFile(within)) {
			continue;
		}
		const bytes = await Bun.file(join(bundleRoot, relative)).arrayBuffer();
		files[within] = Buffer.from(bytes).toString('base64');
	}
	const names = Object.keys(files);
	if (!names.includes('pagefind-entry.json')) {
		fail(`missing Pagefind index file pagefind-entry.json in dist/web/${lang}/pagefind (run bun run build)`);
	}
	if (!names.some((name) => name.startsWith('wasm.') && name.endsWith('.pagefind'))) {
		fail(`missing Pagefind WebAssembly module in dist/web/${lang}/pagefind (run bun run build)`);
	}
	if (!names.some((name) => name.endsWith('.pf_meta'))) {
		fail(`missing Pagefind metadata in dist/web/${lang}/pagefind (run bun run build)`);
	}
	await writeLanguageFile(lang, 'pagefind-runtime.js', runtime);
	await writeLanguageFile(lang, 'pagefind-offline-data.js', buildDataScript(lang, files));
};

const writeLanguageFile = async (lang: Lang, name: string, content: string): Promise<void> => {
	const target = targetPath(lang, name);
	ensureParent(target);
	await Bun.write(target, content);
};

const copySharedAssets = async (problems: OfflineProblem[], allowlist: ReadonlySet<string>): Promise<void> => {
	// Every page draws its theme from this one pre-paint script instead of
	// carrying a copy of it inline.
	for (const lang of LANGS) {
		await writeLanguageFile(lang, `_astro/${THEME_SCRIPT_NAME}`, THEME_SCRIPT_SOURCE);
	}
	// The icons are copied before the stylesheets that reference them, so the
	// SVG inlining below finds its targets.
	for (const directory of ['_static', '_astro']) {
		const sourceRoot = join(DIST_ROOT, directory);
		if (!existsSync(sourceRoot)) {
			fail(`missing build directory: dist/web/${directory}`);
		}
		for (const lang of LANGS) {
			const ctx: OfflineContext = {
				distRoot: DIST_ROOT,
				lang,
				allowlist,
				chromeVariants: new Map(),
				chromeCache: new Map(),
			};
			for await (const relative of new Glob('**/*').scan({ cwd: sourceRoot, onlyFiles: true })) {
				const within = toPosixPath(relative);
				const source = join(sourceRoot, relative);
				const target = targetPath(lang, `${directory}/${within}`);
				ensureParent(target);
				if (within.endsWith('.css')) {
					const css = await Bun.file(source).text();
					const rewritten = rewriteCss(css, `${lang}/${directory}/${within}`, ctx, problems);
					await Bun.write(target, inlineSvgUrls(rewritten, target));
				} else if (within.endsWith('.js')) {
					const sidebarLang = /^sidebar-nav-([^.]+)\./.exec(within);
					if (sidebarLang !== null && sidebarLang[1] !== lang) {
						// Pages load only their own language's sidebar script, so
						// the other languages' copies would never be requested.
						continue;
					}
					if (within.startsWith('sidebar-nav-')) {
						// Drop the license page the archive does not carry, or the
						// offline sidebar would link to a missing file. Only the
						// runtime is minified; the payload line stays as generated.
						const js = await Bun.file(source).text();
						const removed = servedHref(lang, 'about/thirdPartyLicenses');
						await Bun.write(target, minifySidebarNavSource(filterSidebarNavSource(js, removed)));
					} else {
						// The HTML rewrite turns each module script into a classic
						// deferred script, so the chunk's imports must be bundled in.
						await Bun.write(target, await bundleModuleChunk(source));
					}
				} else {
					copyFileSync(source, target);
				}
			}
		}
	}
};

/**
 * Check every relative link in the rewritten pages against the files on disk.
 * The validator reads the markup the minifier receives rather than the written
 * file, because the shipped pages omit optional end tags that node-html-parser
 * cannot parse. Shared assets are written before this runs, so every target
 * exists by now.
 */
const validateOfflineTree = (pages: readonly OfflinePage[], allowlist: ReadonlySet<string>): OfflineProblem[] => {
	const problems: OfflineProblem[] = [];
	for (const page of pages) {
		const root = parse(page.html);
		for (const element of root.querySelectorAll(URL_SELECTOR)) {
			const attribute = URL_ATTRIBUTE_BY_TAG[element.tagName];
			if (attribute === undefined) {
				continue;
			}
			const value = element.getAttribute(attribute);
			if (value === undefined || !isInternalRelative(value, allowlist)) {
				continue;
			}
			const path = value.split('#')[0].split('?')[0];
			let target = page.file;
			if (path !== '') {
				target = resolve(dirname(page.file), path);
			}
			if (!existsSync(target) || !statSync(target).isFile()) {
				problems.push({ file: page.sourceRel, url: value, reason: 'unresolved' });
			}
		}
	}
	return problems;
};

/** The file one served nav link points at inside its language folder. */
const servedNavTarget = (lang: Lang, href: string): string | null => {
	const prefix = `/${lang}/`;
	if (!href.startsWith(prefix)) {
		return null;
	}
	const rest = decodeURIComponent(href.slice(prefix.length));
	if (rest === '' || rest.endsWith('/')) {
		return `${rest}index.html`;
	}
	return `${rest}.html`;
};

/**
 * Check every link in the copied sidebar payload. The filter above removes the
 * license page; this catches a link that points at any other absent file, such
 * as one whose page is excluded for a different reason.
 */
const validateSidebarNav = async (problems: OfflineProblem[]): Promise<void> => {
	for (const lang of LANGS) {
		const languageRoot = join(HELP_ROOT, lang);
		for await (const relative of new Glob(`_astro/sidebar-nav-${lang}.*.js`).scan({
			cwd: languageRoot,
			onlyFiles: true,
		})) {
			const within = toPosixPath(relative);
			const source = await Bun.file(join(languageRoot, within)).text();
			for (const nodes of Object.values(parseSidebarNavSource(source))) {
				for (const node of nodes) {
					if (node.length === 3) {
						continue;
					}
					const target = servedNavTarget(lang, node[1]);
					if (target === null || !existsSync(join(languageRoot, target))) {
						problems.push({ file: `${lang}/${within}`, url: node[1], reason: 'unresolved' });
					}
				}
			}
		}
	}
};

const isInternalRelative = (value: string, allowlist: ReadonlySet<string>): boolean => {
	const trimmed = value.trim();
	if (trimmed === '' || trimmed.startsWith('#') || trimmed.startsWith('/')) {
		return false;
	}
	if (allowlist.has(value) || allowlist.has(trimmed)) {
		return false;
	}
	return !isExternalHref(trimmed);
};

const reportProblems = (problems: OfflineProblem[]): void => {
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
};

const languageEntries = async (lang: Lang): Promise<Zippable> => {
	const entries: Zippable = {};
	const base = join(HELP_ROOT, lang);
	for await (const relative of new Glob('**/*').scan({ cwd: base, onlyFiles: true })) {
		const within = toPosixPath(relative);
		entries[`Help/${lang}/${within}`] = new Uint8Array(await Bun.file(join(base, relative)).arrayBuffer());
	}
	return entries;
};

const writeArchive = async (name: string, entries: Zippable): Promise<void> => {
	const data = zipSync(entries, { level: ZIP_LEVEL });
	await Bun.write(join(OUT_ROOT, `${name}.zip`), data);
	const size = (data.byteLength / 1024 / 1024).toFixed(1);
	console.log(`local-help: ${name}.zip (${size} MiB)`);
};

const writeChromeScript = async (
	lang: Lang,
	variants: ReadonlyMap<string, ReadonlyMap<string, string>>,
): Promise<void> => {
	const registry: Record<string, Record<string, string>> = {};
	for (const { slot } of CHROME_SLOTS) {
		const entries = variants.get(slot);
		if (entries === undefined) {
			// A selector no longer matches any page, so the pages would build
			// without their shared chrome. Fail rather than ship a silent regression.
			fail(`no "${slot}" chrome block found in ${lang} pages`);
		}
		const record: Record<string, string> = {};
		for (const [variant, html] of [...entries].toSorted(([left], [right]) => left.localeCompare(right))) {
			record[variant] = html;
		}
		registry[slot] = record;
	}
	await writeLanguageFile(lang, `_astro/${CHROME_SCRIPT_NAME}`, chromeScript(registry));
};

const main = async (): Promise<void> => {
	if (!existsSync(DIST_ROOT)) {
		fail('dist/web does not exist; run bun run build first');
	}
	const allowlist = loadAllowlist();
	const problems: OfflineProblem[] = [];
	const pages: OfflinePage[] = [];
	rmSync(OUT_ROOT, { recursive: true, force: true });
	mkdirSync(HELP_ROOT, { recursive: true });

	for (const lang of LANGS) {
		const chromeVariants = new Map<string, Map<string, string>>();
		const ctx: OfflineContext = {
			distRoot: DIST_ROOT,
			lang,
			allowlist,
			chromeVariants,
			chromeCache: new Map(),
		};
		await copyLanguage(lang, problems, ctx, pages);
		await writeOfflineSearch(lang);
		await writeChromeScript(lang, chromeVariants);
	}
	await copySharedAssets(problems, allowlist);
	await validateSidebarNav(problems);
	problems.push(...validateOfflineTree(pages, allowlist));
	if (problems.length > 0) {
		reportProblems(problems);
		console.error(`local-help: ${problems.length} problem(s); no archives written`);
		process.exitCode = 1;
		return;
	}

	const combined: Zippable = {};
	for (const lang of LANGS) {
		const entries = await languageEntries(lang);
		await writeArchive(lang, entries);
		Object.assign(combined, entries);
	}
	await writeArchive('archive', combined);
};

void main();
