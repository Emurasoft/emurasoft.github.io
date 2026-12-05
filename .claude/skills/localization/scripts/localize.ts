#!/usr/bin/env bun
// Read-only helper for the localization skill. It resolves a Help page, lists
// its language variants, compares their structure with English, and finds the
// pages that link to one. It never writes to the repository.
import { execFileSync } from 'node:child_process';
import { access, readFile, readdir } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import { describeError } from '../../../../src/lib/errors';
import { consumeFrontmatter } from '../../../../src/lib/frontmatter';
import { isExternalHref, servedHref } from '../../../../src/lib/help-url';
import { isLang, LANGS, type Lang } from '../../../../src/lib/langs';
import { resolveToctreeTarget } from '../../../../src/lib/toctree';
import { toPosixPath } from '../../../../scripts/lib/paths';

const REPO_ROOT = resolve(import.meta.dir, '../../../..');
const CONTENT_ROOT = join(REPO_ROOT, 'src/content/help');
const DEFAULT_LANGUAGE: Lang = 'en';

const repoPath = (path: string): string => toPosixPath(relative(REPO_ROOT, path));

const pagePath = (lang: Lang, docname: string): string => join(CONTENT_ROOT, lang, `${docname}.md`);

const exists = async (path: string): Promise<boolean> => {
	try {
		await access(path);
		return true;
	} catch {
		return false;
	}
};

const decodeSegment = (segment: string): string => {
	try {
		return decodeURIComponent(segment);
	} catch {
		return segment;
	}
};

interface PageLocation {
	lang: Lang;
	docname: string;
}

/** A `.md` path under `src/content/help`, or undefined for any other input. */
const locationFromPath = (input: string): PageLocation | undefined => {
	if (!input.toLowerCase().endsWith('.md')) {
		return undefined;
	}
	const absolute = resolve(REPO_ROOT, input);
	const inside = toPosixPath(relative(CONTENT_ROOT, absolute));
	if (inside === '' || inside.startsWith('..') || inside.startsWith('/')) {
		throw new Error(`"${input}" is not a Markdown file under src/content/help`);
	}
	const parts = inside.split('/');
	const lang = parts[0];
	if (!isLang(lang)) {
		throw new Error(`"${input}" is not under a known language folder`);
	}
	const docname = parts.slice(1).join('/').replace(/\.md$/i, '');
	if (docname === '') {
		throw new Error(`"${input}" names no page`);
	}
	return { lang, docname };
};

/** Turn a Help URL or a bare docname into a docname. */
const docnameFromInput = (input: string): string => {
	let path = input.trim();
	path = path.replace(/^https?:\/\/[^/]+/i, '');
	path = path.replace(/[?#].*$/, '');
	path = path.replace(/\.html$/i, '');
	const trailingSlash = path.endsWith('/');
	let segments = path.split('/').filter((segment) => segment !== '');
	if (segments.length > 0 && isLang(segments[0])) {
		segments = segments.slice(1);
	}
	const docname = segments.map(decodeSegment).join('/');
	if (docname === '') {
		return 'index';
	}
	if (trailingSlash) {
		return `${docname}/index`;
	}
	return docname;
};

/** Resolve a docname against the English source, accepting a section path for its index. */
const normalizeDocname = async (docname: string): Promise<string> => {
	if (await exists(pagePath(DEFAULT_LANGUAGE, docname))) {
		return docname;
	}
	if (!docname.endsWith('/index') && (await exists(pagePath(DEFAULT_LANGUAGE, `${docname}/index`)))) {
		return `${docname}/index`;
	}
	throw new Error(`no English page at src/content/help/en/${docname}.md`);
};

const resolveInput = async (input: string): Promise<string> => {
	const location = locationFromPath(input);
	if (location !== undefined) {
		return normalizeDocname(location.docname);
	}
	return normalizeDocname(docnameFromInput(input));
};

interface Commit {
	commit: string;
	committedAt: string;
}

const git = (args: string[]): string | undefined => {
	try {
		return execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
	} catch {
		return undefined;
	}
};

const lastCommit = (path: string): Commit | undefined => {
	const output = git(['log', '-1', '--format=%h %cI', '--', repoPath(path)]);
	if (output === undefined) {
		return undefined;
	}
	const trimmed = output.trim();
	const space = trimmed.indexOf(' ');
	if (space === -1) {
		return undefined;
	}
	return { commit: trimmed.slice(0, space), committedAt: trimmed.slice(space + 1) };
};

const variantsCommand = async (input: string): Promise<number> => {
	const docname = await resolveInput(input);
	const sourcePath = pagePath(DEFAULT_LANGUAGE, docname);
	const variants: Record<string, unknown> = {};
	for (const lang of LANGS) {
		const path = pagePath(lang, docname);
		if (await exists(path)) {
			variants[lang] = {
				found: true,
				path: repoPath(path),
				url: servedHref(lang, docname),
				lastCommit: lastCommit(path) ?? null,
			};
			continue;
		}
		variants[lang] = { found: false };
	}
	console.log(
		JSON.stringify(
			{
				input,
				docname,
				url: servedHref(DEFAULT_LANGUAGE, docname),
				source: repoPath(sourcePath),
				sourceLastCommit: lastCommit(sourcePath) ?? null,
				variants,
			},
			null,
			2,
		),
	);
	return 0;
};

interface Signature {
	headings: string;
	paragraphs: number;
	listItems: number;
	tables: number;
	tableRows: number;
	images: number;
	codeBlocks: number;
	externalLinks: number;
	codeInfo: string[];
	internalLinks: string[];
	imageSources: string[];
	substitutions: string[];
	includes: string[];
	toctrees: string[];
	headingIds: string[];
}

interface Divergence {
	field: string;
	english: string | number | string[];
	variant: string | number | string[];
}

interface FenceState {
	marker: string;
	info: string;
	content: string[];
}

interface ScanState {
	signature: Signature;
	levels: number[];
	fence: FenceState | null;
	inTable: boolean;
	inParagraph: boolean;
	inListItem: boolean;
}

const FENCE_OPEN = /^ {0,3}(`{3,}|~{3,})\s*(\S*)\s*(.*)$/;
const FENCE_CLOSE = /^ {0,3}(`{3,}|~{3,})\s*$/;
const HEADING = /^(#{1,6})\s+\S/;
const LIST_ITEM = /^\s*(?:[-*+–—]|\d+[.)])\s+/;
const TABLE_ROW = /^\s*\|/;
const SUBSTITUTION = /\{\{([A-Za-z0-9_-]+)\}\}/g;
const HEADING_ID = /\{#([A-Za-z0-9_-]+)\}\s*$/;
const TOCTREE_OPTION = /^:[A-Za-z0-9_-]+:/;
const TOCTREE_EXPLICIT = /^(.*?)\s*<([^<>]+)>$/;

const emptySignature = (): Signature => ({
	headings: '',
	paragraphs: 0,
	listItems: 0,
	tables: 0,
	tableRows: 0,
	images: 0,
	codeBlocks: 0,
	externalLinks: 0,
	codeInfo: [],
	internalLinks: [],
	imageSources: [],
	substitutions: [],
	includes: [],
	toctrees: [],
	headingIds: [],
});

const collectLinks = (line: string, signature: Signature): void => {
	for (const match of line.matchAll(/!\[[^\]]*\]\(\s*([^)\s]+)/g)) {
		signature.imageSources.push(match[1]);
	}
	// Remove each image so a linked image `[![alt](src)](href)` reports only its
	// destination as a link.
	const withoutImages = line.replaceAll(/!\[[^\]]*\]\(\s*[^)\s]+[^)]*\)/g, '');
	for (const match of withoutImages.matchAll(/\[[^\]]*\]\(\s*([^)\s]+)/g)) {
		const href = match[1];
		if (isExternalHref(href)) {
			signature.externalLinks += 1;
			continue;
		}
		signature.internalLinks.push(href);
	}
	for (const match of line.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) {
		const href = match[1];
		if (isExternalHref(href)) {
			signature.externalLinks += 1;
			continue;
		}
		signature.internalLinks.push(href);
	}
	for (const match of line.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/gi)) {
		signature.imageSources.push(match[1]);
	}
	const autolinks = line.match(/<https?:\/\/[^>\s]+>/g);
	if (autolinks !== null) {
		signature.externalLinks += autolinks.length;
	}
	for (const match of line.matchAll(SUBSTITUTION)) {
		signature.substitutions.push(match[1]);
	}
};

const collectToctree = (fence: FenceState, signature: Signature): void => {
	for (const line of fence.content) {
		const trimmed = line.trim();
		if (trimmed === '' || trimmed.startsWith('#') || TOCTREE_OPTION.test(trimmed)) {
			continue;
		}
		// An explicit title before `<target>` is prose and may be translated; only
		// the target must stay identical across languages.
		const explicit = TOCTREE_EXPLICIT.exec(trimmed);
		if (explicit === null) {
			signature.toctrees.push(trimmed);
			continue;
		}
		signature.toctrees.push(explicit[2].trim());
	}
};

const clearBlockState = (state: ScanState): void => {
	state.inParagraph = false;
	state.inListItem = false;
	state.inTable = false;
};

const scanFencedLine = (line: string, state: ScanState): void => {
	if (state.fence === null) {
		return;
	}
	const close = FENCE_CLOSE.exec(line);
	if (close !== null && close[1][0] === state.fence.marker[0] && close[1].length >= state.fence.marker.length) {
		if (state.fence.info === '{toctree}') {
			collectToctree(state.fence, state.signature);
		}
		state.fence = null;
		clearBlockState(state);
		return;
	}
	if (state.fence.info === '{toctree}') {
		state.fence.content.push(line);
	}
};

/** Open a fence when the line starts one; false when it does not. */
const openFence = (line: string, state: ScanState): boolean => {
	const open = FENCE_OPEN.exec(line);
	if (open === null) {
		return false;
	}
	const info = open[2];
	const meta = open[3].trim();
	state.signature.codeBlocks += 1;
	state.signature.codeInfo.push(info);
	if (info === '{include}' && meta !== '') {
		state.signature.includes.push(meta);
	}
	state.fence = { marker: open[1], info, content: [] };
	clearBlockState(state);
	return true;
};

const scanHeading = (line: string, state: ScanState): boolean => {
	const heading = HEADING.exec(line);
	if (heading === null) {
		return false;
	}
	state.levels.push(heading[1].length);
	const id = HEADING_ID.exec(line);
	if (id !== null) {
		state.signature.headingIds.push(id[1]);
	}
	clearBlockState(state);
	return true;
};

const scanTable = (line: string, state: ScanState): boolean => {
	if (!TABLE_ROW.test(line)) {
		return false;
	}
	if (!state.inTable) {
		state.signature.tables += 1;
		state.inTable = true;
	}
	state.signature.tableRows += 1;
	state.inParagraph = false;
	state.inListItem = false;
	return true;
};

const scanLine = (line: string, state: ScanState): void => {
	if (state.fence !== null) {
		scanFencedLine(line, state);
		return;
	}
	if (openFence(line, state)) {
		return;
	}
	if (line.trim() === '') {
		clearBlockState(state);
		return;
	}
	collectLinks(line, state.signature);
	if (scanHeading(line, state)) {
		return;
	}
	if (scanTable(line, state)) {
		return;
	}
	state.inTable = false;
	if (LIST_ITEM.test(line)) {
		state.signature.listItems += 1;
		state.inParagraph = false;
		state.inListItem = true;
		return;
	}
	// A wrapped list item continues on the next line without a list marker.
	if (state.inListItem) {
		return;
	}
	if (!state.inParagraph) {
		state.signature.paragraphs += 1;
		state.inParagraph = true;
	}
};

const signatureOf = (text: string): Signature => {
	const normalized = text.replaceAll('\r\n', '\n').replaceAll('\r', '\n');
	const lines = normalized.split('\n');
	const state: ScanState = {
		signature: emptySignature(),
		levels: [],
		fence: null,
		inTable: false,
		inParagraph: false,
		inListItem: false,
	};
	for (let index = consumeFrontmatter(lines); index < lines.length; index += 1) {
		scanLine(lines[index], state);
	}
	if (state.fence !== null && state.fence.info === '{toctree}') {
		collectToctree(state.fence, state.signature);
	}
	const signature = state.signature;
	signature.headings = state.levels.join(',');
	signature.codeInfo.sort();
	signature.internalLinks.sort();
	signature.imageSources.sort();
	signature.substitutions.sort();
	signature.includes.sort();
	signature.toctrees.sort();
	signature.headingIds.sort();
	signature.images = signature.imageSources.length;
	return signature;
};

type ScalarField =
	| 'headings'
	| 'paragraphs'
	| 'listItems'
	| 'tables'
	| 'tableRows'
	| 'images'
	| 'codeBlocks'
	| 'externalLinks';

type ListField =
	| 'codeInfo'
	| 'internalLinks'
	| 'imageSources'
	| 'substitutions'
	| 'includes'
	| 'toctrees'
	| 'headingIds';

const SCALAR_FIELDS: ScalarField[] = [
	'headings',
	'paragraphs',
	'listItems',
	'tables',
	'tableRows',
	'images',
	'codeBlocks',
	'externalLinks',
];

const LIST_FIELDS: ListField[] = [
	'codeInfo',
	'internalLinks',
	'imageSources',
	'substitutions',
	'includes',
	'toctrees',
	'headingIds',
];

const compareSignatures = (english: Signature, variant: Signature): Divergence[] => {
	const divergences: Divergence[] = [];
	for (const field of SCALAR_FIELDS) {
		if (english[field] !== variant[field]) {
			divergences.push({ field, english: english[field], variant: variant[field] });
		}
	}
	for (const field of LIST_FIELDS) {
		if (english[field].join('\u0000') !== variant[field].join('\u0000')) {
			divergences.push({ field, english: english[field], variant: variant[field] });
		}
	}
	return divergences;
};

const summaryOf = (signature: Signature): Record<string, string | number> => ({
	headings: signature.headings,
	paragraphs: signature.paragraphs,
	listItems: signature.listItems,
	tables: signature.tables,
	tableRows: signature.tableRows,
	images: signature.images,
	codeBlocks: signature.codeBlocks,
	externalLinks: signature.externalLinks,
	codeInfo: signature.codeInfo.length,
	internalLinks: signature.internalLinks.length,
	imageSources: signature.imageSources.length,
	substitutions: signature.substitutions.length,
	includes: signature.includes.length,
	toctrees: signature.toctrees.length,
	headingIds: signature.headingIds.length,
});

interface PageReport {
	page: Record<string, unknown>;
	ok: boolean;
}

const comparePage = async (input: string, written: Lang[], strict: boolean): Promise<PageReport> => {
	const docname = await resolveInput(input);
	const sourcePath = pagePath(DEFAULT_LANGUAGE, docname);
	const english = signatureOf(await readFile(sourcePath, 'utf8'));
	const missing: Lang[] = [];
	const divergences: (Divergence & { language: Lang })[] = [];
	const unwritten: { language: Lang; found: boolean; divergences: (Divergence & { language: Lang })[] }[] = [];
	const summaries: Record<string, Record<string, string | number>> = { en: summaryOf(english) };
	let ok = true;
	for (const lang of LANGS) {
		if (lang === DEFAULT_LANGUAGE) {
			continue;
		}
		const path = pagePath(lang, docname);
		const isWritten = written.includes(lang);
		if (!(await exists(path))) {
			if (isWritten) {
				missing.push(lang);
				ok = false;
			} else {
				unwritten.push({ language: lang, found: false, divergences: [] });
			}
			continue;
		}
		const variant = signatureOf(await readFile(path, 'utf8'));
		summaries[lang] = summaryOf(variant);
		const found = compareSignatures(english, variant).map((divergence) => ({ language: lang, ...divergence }));
		if (!isWritten) {
			if (found.length > 0) {
				unwritten.push({ language: lang, found: true, divergences: found });
			}
			continue;
		}
		if (found.length > 0) {
			if (strict) {
				ok = false;
			}
			divergences.push(...found);
		}
	}
	return {
		page: {
			input,
			docname,
			url: servedHref(DEFAULT_LANGUAGE, docname),
			source: repoPath(sourcePath),
			missing,
			divergences,
			unwritten,
			summaries,
		},
		ok,
	};
};

const compareCommand = async (inputs: string[], written: Lang[], strict: boolean): Promise<number> => {
	const pages: Record<string, unknown>[] = [];
	let ok = true;
	for (const input of inputs) {
		const report = await comparePage(input, written, strict);
		pages.push(report.page);
		if (!report.ok) {
			ok = false;
		}
	}
	console.log(JSON.stringify({ ok, strict, written, pages }, null, 2));
	return ok ? 0 : 1;
};

/** A link destination with its fragment and query removed. */
const splitHref = (href: string): string => {
	const withoutHash = href.split('#')[0];
	const withoutQuery = withoutHash.split('?')[0];
	return withoutQuery;
};

/** The docname a link from `fromDocname` points at, or undefined for an external or empty link. */
const docnameFromHref = (fromDocname: string, href: string): string | undefined => {
	const path = splitHref(href).trim();
	if (path === '' || path.startsWith('#')) {
		return undefined;
	}
	if (isExternalHref(path)) {
		return undefined;
	}
	if (!path.startsWith('/')) {
		return resolveToctreeTarget(fromDocname, path);
	}
	let segments = path
		.split('/')
		.filter((segment) => segment !== '')
		.map(decodeSegment);
	if (segments.length > 0 && isLang(segments[0])) {
		segments = segments.slice(1);
	}
	if (segments.length === 0) {
		return 'index';
	}
	const docname = segments.join('/');
	if (path.endsWith('/')) {
		return `${docname}/index`;
	}
	return docname;
};

const listMarkdownFiles = async (directory: string): Promise<string[]> => {
	const files: string[] = [];
	let entries;
	try {
		entries = await readdir(directory, { withFileTypes: true });
	} catch (error) {
		// A language that has not been translated yet has no folder.
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
			return files;
		}
		throw error;
	}
	for (const entry of entries) {
		const full = join(directory, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await listMarkdownFiles(full)));
			continue;
		}
		if (entry.name.endsWith('.md')) {
			files.push(full);
		}
	}
	return files;
};

const docnameOfFile = (lang: Lang, path: string): string => {
	return toPosixPath(relative(join(CONTENT_ROOT, lang), path)).replace(/\.md$/i, '');
};

const linksCommand = async (input: string): Promise<number> => {
	const target = await resolveInput(input);
	const pages: { language: Lang; docname: string; path: string; hrefs: string[] }[] = [];
	for (const lang of LANGS) {
		for (const file of await listMarkdownFiles(join(CONTENT_ROOT, lang))) {
			const docname = docnameOfFile(lang, file);
			const signature = signatureOf(await readFile(file, 'utf8'));
			const hrefs: string[] = [];
			for (const href of signature.internalLinks) {
				if (docnameFromHref(docname, href) === target && !hrefs.includes(href)) {
					hrefs.push(href);
				}
			}
			if (hrefs.length > 0) {
				pages.push({ language: lang, docname, path: repoPath(file), hrefs });
			}
		}
	}
	console.log(
		JSON.stringify(
			{ input, docname: target, url: servedHref(DEFAULT_LANGUAGE, target), count: pages.length, pages },
			null,
			2,
		),
	);
	return 0;
};

const parseLanguages = (args: string[]): { inputs: string[]; languages: Lang[] } => {
	const flag = args.indexOf('--languages');
	if (flag === -1) {
		return {
			inputs: args,
			languages: LANGS.filter((language) => language !== DEFAULT_LANGUAGE),
		};
	}
	if (args.length <= flag + 1 || args[flag + 1].startsWith('--')) {
		throw new Error('--languages needs a comma-separated list such as ja,zh-cn');
	}
	const languages: Lang[] = [];
	for (const name of args[flag + 1].split(',')) {
		const trimmed = name.trim();
		if (!isLang(trimmed) || trimmed === DEFAULT_LANGUAGE) {
			throw new Error(`--languages named "${trimmed}"; use ja, ko, zh-cn, or zh-tw`);
		}
		languages.push(trimmed);
	}
	if (languages.length === 0) {
		throw new Error('--languages named no language');
	}
	return { inputs: [...args.slice(0, flag), ...args.slice(flag + 2)], languages };
};

const usage = `usage:
  localize.ts variants <page-path|docname|url>
  localize.ts compare <page-path|docname|url>... [--languages ja,ko,zh-cn,zh-tw] [--strict]
  localize.ts links <page-path|docname|url>`;

const main = async (argv: string[]): Promise<number> => {
	const [command, ...rest] = argv;
	if (command === 'variants') {
		if (rest.length !== 1) {
			throw new Error(usage);
		}
		return variantsCommand(rest[0]);
	}
	if (command === 'compare') {
		const strict = rest.includes('--strict');
		const compared = parseLanguages(rest.filter((value) => value !== '--strict'));
		if (compared.inputs.length === 0) {
			throw new Error(usage);
		}
		return compareCommand(compared.inputs, compared.languages, strict);
	}
	if (command === 'links') {
		if (rest.length !== 1) {
			throw new Error(usage);
		}
		return linksCommand(rest[0]);
	}
	throw new Error(usage);
};

try {
	const code = await main(process.argv.slice(2));
	process.exit(code);
} catch (error) {
	const message = describeError(error);
	console.log(JSON.stringify({ error: message }, null, 2));
	process.exit(1);
}
