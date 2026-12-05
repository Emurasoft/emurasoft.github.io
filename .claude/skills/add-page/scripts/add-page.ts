#!/usr/bin/env bun
// Scaffolds a new blank Help page in all five site languages and lists it in the
// parent section's {toctree}. The skill translates the titles and this script
// does the exact part: validate the docname and titles, refuse to touch an
// existing page, write one H1 per language, and append the docname to the
// nearest section index. It never updates, renames, or deletes a page.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isReservedRoute, servedHref } from '../../../../src/lib/help-url';
import { isLang, LANGS, type Lang } from '../../../../src/lib/langs';

const REPO_ROOT = resolve(fileURLToPath(new URL('../../../../', import.meta.url)));
const CONTENT_ROOT = join(REPO_ROOT, 'src', 'content', 'help');
const LANGUAGES = LANGS;
const SEGMENT_PATTERN = /^[a-z0-9_-]+$/;
const TITLE_LETTER = /\p{L}/u;
const FENCE = /^ {0,3}(`{3,}|~{3,})\s*\{toctree\}\s*$/;
const CLOSING_FENCE = /^ {0,3}(`{3,}|~{3,})\s*$/;
const EXPLICIT_TARGET = /^(.*?)\s*<([^<>]+)>$/;
const USAGE = 'Usage: bun .claude/skills/add-page/scripts/add-page.ts <plan.json> [--dry-run]';

type Language = Lang;

interface Target {
	/** Language-relative docname with normalized slashes. */
	docname: string;
	titles: Record<Language, string>;
}

interface PlannedPage {
	language: Language;
	file: string;
	url: string;
}

type NavigationStatus = 'inserted' | 'would-insert' | 'unchanged' | 'no-index' | 'no-toctree';

interface NavigationPlan {
	language: Language;
	file: string;
	entry: string;
	status: NavigationStatus;
	/** The rewritten file, or null when the plan does not change it. */
	nextText: string | null;
}

interface Report {
	docname: string;
	dryRun: boolean;
	pages: PlannedPage[];
	navigation: Omit<NavigationPlan, 'nextText'>[];
	warnings: string[];
}

interface ToctreeBlock {
	/** Index of the fence line. */
	start: number;
	/** Index of the closing fence line. */
	end: number;
}

// Files written by this run, reported when a write fails partway through.
const written: string[] = [];

const toPosix = (path: string): string => path.split(sep).join('/');

const repoPath = (path: string): string => toPosix(relative(REPO_ROOT, path));

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

const printJson = (value: unknown): void => {
	console.log(JSON.stringify(value, null, 2));
};

const errorMessage = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	return String(error);
};

const stripCarriageReturn = (line: string): string => line.replace(/\r$/, '');

const targetFile = (language: Language, docname: string): string => {
	const file = join(CONTENT_ROOT, language, ...docname.split('/'));
	return `${file}.md`;
};

const normalizeDocname = (value: string): string => {
	const trimmed = value.trim().replaceAll('\\', '/');
	const withoutSlashes = trimmed.replace(/^\/+/, '').replace(/\/+$/, '');
	const withoutExtension = withoutSlashes.replace(/\.md$/i, '').replace(/\/+$/, '');
	if (withoutExtension === '') {
		throw new Error('The docname is empty.');
	}
	const segments = withoutExtension.split('/');
	for (const segment of segments) {
		if (segment === '' || segment === '.' || segment === '..') {
			throw new Error(`The docname "${value}" has an invalid segment.`);
		}
		if (!SEGMENT_PATTERN.test(segment)) {
			throw new Error(
				`The docname segment "${segment}" is not allowed; use lowercase letters and digits, with underscores and hyphens.`,
			);
		}
	}
	const first = segments[0];
	if (isLang(first)) {
		throw new Error(`The docname must be language-relative; remove the "${first}/" prefix.`);
	}
	const docname = segments.join('/');
	if (isReservedRoute(docname)) {
		throw new Error(`"${docname}" is a reserved Help route and cannot be a page.`);
	}
	return docname;
};

const checkTitle = (language: Language, value: unknown): string => {
	if (typeof value !== 'string') {
		throw new Error(`The ${language} title must be a string.`);
	}
	const title = value.trim();
	if (title === '') {
		throw new Error(`The ${language} title is empty.`);
	}
	if (title.includes('\n') || title.includes('\r')) {
		throw new Error(`The ${language} title must be a single line.`);
	}
	if (!TITLE_LETTER.test(title)) {
		throw new Error(`The ${language} title must contain a letter.`);
	}
	return title;
};

const checkTitles = (value: unknown): Record<Language, string> => {
	if (!isRecord(value)) {
		throw new Error(`The plan needs a "titles" object with one title for each language: ${LANGUAGES.join(', ')}.`);
	}
	const keys = Object.keys(value);
	const missing = LANGUAGES.filter((language) => !keys.includes(language));
	const unexpected = keys.filter((key) => !isLang(key));
	if (missing.length > 0 || unexpected.length > 0) {
		const parts: string[] = [];
		if (missing.length > 0) {
			parts.push(`missing: ${missing.join(', ')}`);
		}
		if (unexpected.length > 0) {
			parts.push(`unexpected: ${unexpected.join(', ')}`);
		}
		throw new Error(`The plan needs exactly the five languages ${LANGUAGES.join(', ')}; ${parts.join('; ')}.`);
	}
	const titles: Partial<Record<Language, string>> = {};
	for (const language of LANGUAGES) {
		titles[language] = checkTitle(language, value[language]);
	}
	return titles as Record<Language, string>;
};

const resolveTarget = (plan: unknown): Target => {
	if (!isRecord(plan)) {
		throw new Error('The plan must be a JSON object.');
	}
	const rawDocname = plan.docname;
	if (typeof rawDocname !== 'string' || rawDocname.trim() === '') {
		throw new Error('The plan needs a non-empty "docname" string.');
	}
	return {
		docname: normalizeDocname(rawDocname),
		titles: checkTitles(plan.titles),
	};
};

const readPlan = (file: string): unknown => {
	let text: string;
	try {
		text = readFileSync(file, 'utf8');
	} catch {
		throw new Error(`The plan file could not be read: ${file}`);
	}
	try {
		return JSON.parse(text);
	} catch {
		throw new Error(`The plan file is not valid JSON: ${file}`);
	}
};

/** Never overwrite a page that is already there, in any language. */
const checkExisting = (target: Target): void => {
	const existing: string[] = [];
	for (const language of LANGUAGES) {
		const file = targetFile(language, target.docname);
		if (existsSync(file)) {
			existing.push(repoPath(file));
		}
	}
	if (existing.length > 0) {
		throw new Error(
			`The page already exists in ${existing.length} language(s), and add-page never overwrites a page:\n${existing.join('\n')}`,
		);
	}
};

/**
 * The section index that owns the new page. A leaf belongs to its folder's
 * index; a section page belongs to the index one folder above it.
 */
const parentIndexDocname = (docname: string): string => {
	if (docname === 'index') {
		return 'index';
	}
	let directory: string;
	if (docname.endsWith('/index')) {
		directory = posix.dirname(posix.dirname(docname));
	} else {
		directory = posix.dirname(docname);
	}
	if (directory === '.' || directory === '') {
		return 'index';
	}
	return `${directory}/index`;
};

/** The docname written inside the parent section's toctree. */
const toctreeEntry = (parentDocname: string, docname: string): string => {
	const parentDirectory = posix.dirname(parentDocname);
	const base = parentDirectory === '.' ? '.' : parentDirectory;
	if (docname.endsWith('/index')) {
		const pageDirectory = posix.dirname(docname);
		const relativeDirectory = posix.relative(base, pageDirectory);
		if (relativeDirectory.startsWith('..')) {
			throw new Error(`The page "${docname}" is not under its parent section "${parentDocname}".`);
		}
		if (relativeDirectory === '' || relativeDirectory === '.') {
			return 'index';
		}
		return `${relativeDirectory}/index`;
	}
	const relativePage = posix.relative(base, docname);
	if (relativePage.startsWith('..')) {
		throw new Error(`The page "${docname}" is not under its parent section "${parentDocname}".`);
	}
	return relativePage;
};

const findLastToctree = (lines: readonly string[]): ToctreeBlock | null => {
	let found: ToctreeBlock | null = null;
	for (let index = 0; index < lines.length; index++) {
		const fence = FENCE.exec(stripCarriageReturn(lines[index]));
		if (fence === null) {
			continue;
		}
		const marker = fence[1][0];
		let end = -1;
		for (let candidate = index + 1; candidate < lines.length; candidate++) {
			const closing = CLOSING_FENCE.exec(stripCarriageReturn(lines[candidate]));
			if (closing !== null && closing[1][0] === marker) {
				end = candidate;
				break;
			}
		}
		if (end === -1) {
			return null;
		}
		found = { start: index, end };
		index = end;
	}
	return found;
};

const hasToctreeEntry = (lines: readonly string[], block: ToctreeBlock, entry: string): boolean => {
	const directoryForm = entry.endsWith('/index') ? `${entry.slice(0, -'/index'.length)}/` : null;
	for (let index = block.start + 1; index < block.end; index++) {
		const line = stripCarriageReturn(lines[index]).trim();
		if (line === '' || line.startsWith('#') || line.startsWith(':')) {
			continue;
		}
		const explicit = EXPLICIT_TARGET.exec(line);
		const target = explicit === null ? line : explicit[2].trim();
		if (target === entry || target === directoryForm) {
			return true;
		}
	}
	return false;
};

const planNavigation = (target: Target, dryRun: boolean): NavigationPlan[] => {
	const parent = parentIndexDocname(target.docname);
	const entry = toctreeEntry(parent, target.docname);
	const plans: NavigationPlan[] = [];
	for (const language of LANGUAGES) {
		const file = targetFile(language, parent);
		const displayFile = repoPath(file);
		if (!existsSync(file)) {
			plans.push({ language, file: displayFile, entry, status: 'no-index', nextText: null });
			continue;
		}
		const text = readFileSync(file, 'utf8');
		const lines = text.split('\n');
		const block = findLastToctree(lines);
		if (block === null) {
			plans.push({ language, file: displayFile, entry, status: 'no-toctree', nextText: null });
			continue;
		}
		if (hasToctreeEntry(lines, block, entry)) {
			plans.push({ language, file: displayFile, entry, status: 'unchanged', nextText: null });
			continue;
		}
		const carriageReturn = lines[block.end].endsWith('\r') ? '\r' : '';
		lines.splice(block.end, 0, `${entry}${carriageReturn}`);
		plans.push({
			language,
			file: displayFile,
			entry,
			status: dryRun ? 'would-insert' : 'inserted',
			nextText: lines.join('\n'),
		});
	}
	return plans;
};

const pageContent = (title: string): string => `# ${title}\r\n`;

const planPages = (target: Target): PlannedPage[] => {
	const pages: PlannedPage[] = [];
	for (const language of LANGUAGES) {
		pages.push({
			language,
			file: repoPath(targetFile(language, target.docname)),
			url: servedHref(language, target.docname),
		});
	}
	return pages;
};

const createPages = (target: Target, pages: readonly PlannedPage[]): void => {
	for (const page of pages) {
		const file = targetFile(page.language, target.docname);
		mkdirSync(dirname(file), { recursive: true });
		writeFileSync(file, pageContent(target.titles[page.language]), 'utf8');
		written.push(page.file);
	}
};

const applyNavigation = (plans: readonly NavigationPlan[], dryRun: boolean): void => {
	if (dryRun) {
		return;
	}
	for (const plan of plans) {
		if (plan.nextText === null) {
			continue;
		}
		writeFileSync(join(REPO_ROOT, ...plan.file.split('/')), plan.nextText, 'utf8');
	}
};

const navigationWarnings = (plans: readonly NavigationPlan[]): string[] => {
	const noIndex = plans.filter((plan) => plan.status === 'no-index');
	const noToctree = plans.filter((plan) => plan.status === 'no-toctree');
	const warnings: string[] = [];
	if (noIndex.length > 0) {
		warnings.push(
			`The parent section has no index page in these languages, so no toctree entry was added:\n${noIndex
				.map((plan) => plan.file)
				.join('\n')}`,
		);
	}
	if (noToctree.length > 0) {
		warnings.push(
			`The parent section index has no {toctree} in these languages, so no toctree entry was added:\n${noToctree
				.map((plan) => plan.file)
				.join('\n')}`,
		);
	}
	return warnings;
};

const run = (args: string[]): void => {
	const flags = args.filter((argument) => argument.startsWith('--'));
	const positional = args.filter((argument) => !argument.startsWith('--'));
	const unknown = flags.filter((flag) => flag !== '--dry-run');
	if (unknown.length > 0 || positional.length !== 1) {
		throw new Error(USAGE);
	}
	const dryRun = flags.includes('--dry-run');
	const target = resolveTarget(readPlan(positional[0]));
	checkExisting(target);
	const pages = planPages(target);
	const navigation = planNavigation(target, dryRun);
	if (!dryRun) {
		createPages(target, pages);
		applyNavigation(navigation, dryRun);
	}
	const report: Report = {
		docname: target.docname,
		dryRun,
		pages,
		navigation: navigation.map((plan) => ({
			language: plan.language,
			file: plan.file,
			entry: plan.entry,
			status: plan.status,
		})),
		warnings: navigationWarnings(navigation),
	};
	printJson(report);
};

try {
	run(process.argv.slice(2));
} catch (error) {
	const report: Record<string, unknown> = { error: errorMessage(error) };
	if (written.length > 0) {
		report.written = written;
	}
	printJson(report);
	process.exitCode = 1;
}
