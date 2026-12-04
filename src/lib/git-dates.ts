import { spawn } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { LANGS, type Lang } from './langs';
import { includeTargets } from './markdown/includes';
import { getDocnames, helpPageFilePath } from './site';

const CONTENT_ROOT = 'src/content/help';
const CACHE_KEY = Symbol.for('emeditor.help.gitDates');
const GIT_REQUIRED = 'Git is required to compute last-modified dates.';
const SHALLOW_WARNING =
	'Git history is shallow; last-updated dates are approximate. Fetch the full history (fetch-depth: 0) for exact dates.';

export interface DateSource {
	key: string;
	paths: readonly string[];
}

interface GitDateCache {
	dates?: Promise<Map<string, string>>;
}

interface GitResult {
	stdout: string;
	stderr: string;
	exitCode: number;
}

const store = (): GitDateCache => {
	const globalStore = globalThis as Record<symbol, GitDateCache | undefined>;
	const existing = globalStore[CACHE_KEY];
	if (existing !== undefined) {
		return existing;
	}
	const created: GitDateCache = {};
	globalStore[CACHE_KEY] = created;
	return created;
};

/**
 * The page's last-updated timestamp in UTC: `YYYY-MM-DDTHH:MM:SSZ`. Dates come
 * from Git author timestamps, so the build needs the full history. A pure move
 * keeps the earlier date; an edit or a rename with changes sets a new one.
 * Files pulled in with `{include}` contribute their own dates.
 */
export const lastmodFor = async (lang: Lang, docname: string): Promise<string> => {
	if (!getDocnames(lang).set.has(docname)) {
		throw missingDate(lang, docname);
	}
	const dates = await datesPromise();
	const key = `${lang}/${docname}`;
	const date = dates.get(key);
	if (date !== undefined) {
		return date;
	}
	if (process.env.NODE_ENV === 'development') {
		return modifiedTime(lang, docname);
	}
	throw missingDate(lang, docname);
};

const datesPromise = (): Promise<Map<string, string>> => {
	const cache = store();
	if (cache.dates === undefined) {
		cache.dates = buildDates();
	}
	return cache.dates;
};

const buildDates = async (): Promise<Map<string, string>> => {
	const fallback = await shallowDateFallback();
	const logPromise = runGit(logArgs());
	const grepPromise = runGit(['grep', '-l', '--fixed-strings', '{include}', '--', CONTENT_ROOT]);
	const sources = dateSources();
	const [log, grep] = await Promise.all([logPromise, grepPromise]);
	requireSuccess(log);
	const dates = parseGitDates(log.stdout, sources);
	if (fallback !== null) {
		console.warn(SHALLOW_WARNING);
		fillMissingDates(dates, sources, fallback);
	}
	const pageKeys = new Map<string, string>();
	for (const source of sources) {
		for (const path of source.paths) {
			pageKeys.set(path, source.key);
		}
	}
	const included = await includeTimestamps(requireSuccess(grep, true).stdout, pageKeys, fallback);
	for (const [key, date] of included) {
		const own = dates.get(key);
		if (own === undefined || date > own) {
			dates.set(key, date);
		}
	}
	return dates;
};

const fillMissingDates = (dates: Map<string, string>, sources: readonly DateSource[], fallback: string): void => {
	for (const source of sources) {
		if (!dates.has(source.key)) {
			dates.set(source.key, fallback);
		}
	}
};

const isShallowRepository = async (): Promise<boolean> => {
	const result = requireSuccess(await runGit(['rev-parse', '--is-shallow-repository']));
	return result.stdout.trim() === 'true';
};

/**
 * The tip commit's author date, used for pages a shallow clone cannot date.
 * Returns null when the repository has its full history, so a missing date
 * stays an error in normal builds.
 */
export const shallowDateFallback = async (): Promise<string | null> => {
	if (!(await isShallowRepository())) {
		return null;
	}
	return headTimestamp();
};

const headTimestamp = async (): Promise<string> => {
	const result = requireSuccess(await runGit(['log', '-1', '--format=%at']));
	const seconds = Number(result.stdout.trim());
	if (!Number.isFinite(seconds)) {
		throw new Error(GIT_REQUIRED);
	}
	return formatTimestamp(seconds);
};

const logArgs = (): string[] => {
	return [
		'log',
		'--pretty=format:C %at',
		'--name-status',
		'-M',
		'--no-show-signature',
		'--no-color',
		'--author-date-order',
		'--',
		CONTENT_ROOT,
		...LANGS,
	];
};

const followArgs = (path: string): string[] => {
	return [
		'log',
		'--follow',
		'--pretty=format:C %at',
		'--name-status',
		'-M',
		'--no-show-signature',
		'--no-color',
		'--author-date-order',
		'--',
		path,
	];
};

/**
 * Resolve every page path against a `git log --name-status` stream, newest
 * commit first. A path keeps its identity through a pure rename (`R100`), so
 * the earlier history under the old name still supplies the date. Any other
 * status that touches the path is an edit.
 */
export const parseGitDates = (log: string, sources: readonly DateSource[]): Map<string, string> => {
	const owners = new Map<string, Set<string>>();
	for (const source of sources) {
		for (const path of source.paths) {
			const keys = owners.get(path) ?? new Set<string>();
			keys.add(source.key);
			owners.set(path, keys);
		}
	}
	const resolved = new Map<string, string>();
	const state: ParseState = { owners, resolved, remaining: sources.length };
	let timestamp: number | null = null;
	for (const line of log.split(/\r?\n/)) {
		if (line.startsWith('C ')) {
			timestamp = Number(line.slice(2));
		} else if (line !== '' && timestamp !== null) {
			applyStatus(line, timestamp, state);
		}
		if (state.remaining === 0) {
			break;
		}
	}
	return resolved;
};

interface ParseState {
	owners: Map<string, Set<string>>;
	resolved: Map<string, string>;
	remaining: number;
}

const applyStatus = (line: string, timestamp: number, state: ParseState): void => {
	const fields = line.split('\t');
	const status = fields[0];
	if (status.startsWith('R') || status.startsWith('C')) {
		const keys = state.owners.get(fields[2]);
		if (keys === undefined) {
			return;
		}
		if (status === 'R100') {
			const oldKeys = state.owners.get(fields[1]) ?? new Set<string>();
			for (const key of keys) {
				oldKeys.add(key);
			}
			state.owners.set(fields[1], oldKeys);
			return;
		}
		resolveKeys(keys, timestamp, state);
		return;
	}
	if (status === 'D') {
		return;
	}
	const keys = state.owners.get(fields[1]);
	if (keys !== undefined) {
		resolveKeys(keys, timestamp, state);
	}
};

const resolveKeys = (keys: ReadonlySet<string>, timestamp: number, state: ParseState): void => {
	for (const key of keys) {
		if (state.resolved.has(key)) {
			continue;
		}
		state.resolved.set(key, formatTimestamp(timestamp));
		state.remaining--;
	}
};

const includeTimestamps = async (
	grepOutput: string,
	pageKeys: ReadonlyMap<string, string>,
	fallback: string | null,
): Promise<Map<string, string>> => {
	const targetsByKey = new Map<string, Set<string>>();
	const targets = new Set<string>();
	for (const pagePath of grepOutput.split(/\r?\n/)) {
		if (pagePath === '') {
			continue;
		}
		const key = pageKeys.get(pagePath);
		if (key === undefined) {
			continue;
		}
		const absolutePage = resolve(process.cwd(), pagePath);
		const markdown = readFileSync(absolutePage, 'utf8');
		const keys = targetsByKey.get(key) ?? new Set<string>();
		for (const target of includeTargets(markdown, dirname(absolutePage))) {
			const repoPath = toRepoPath(target);
			targets.add(repoPath);
			keys.add(repoPath);
		}
		targetsByKey.set(key, keys);
	}
	if (targets.size === 0) {
		return new Map();
	}
	const paths = [...targets];
	const logs = await Promise.all(paths.map((path) => runGit(followArgs(path))));
	const datesByTarget = new Map<string, string>();
	for (const [index, path] of paths.entries()) {
		const result = requireSuccess(logs[index]);
		const date = parseGitDates(result.stdout, [{ key: path, paths: [path] }]).get(path);
		if (date === undefined) {
			if (fallback === null) {
				throw new Error(`Missing Git date for ${path}. Commit the file first.`);
			}
			datesByTarget.set(path, fallback);
			continue;
		}
		datesByTarget.set(path, date);
	}
	const dates = new Map<string, string>();
	for (const [key, keys] of targetsByKey) {
		for (const path of keys) {
			const date = datesByTarget.get(path);
			if (date === undefined) {
				continue;
			}
			const own = dates.get(key);
			if (own === undefined || date > own) {
				dates.set(key, date);
			}
		}
	}
	return dates;
};

const dateSources = (): DateSource[] => {
	const sources: DateSource[] = [];
	for (const lang of LANGS) {
		for (const docname of getDocnames(lang).list) {
			sources.push({
				key: `${lang}/${docname}`,
				paths: [`${CONTENT_ROOT}/${lang}/${docname}.md`],
			});
		}
	}
	return sources;
};

const toRepoPath = (absolute: string): string => {
	const relativePath = relative(process.cwd(), absolute);
	if (relativePath === '' || relativePath.startsWith('..') || isAbsolute(relativePath)) {
		throw new Error(`Include file is outside the repository: ${absolute}`);
	}
	return relativePath.split(sep).join('/');
};

const modifiedTime = (lang: Lang, docname: string): string => {
	const path = helpPageFilePath(lang, docname);
	console.warn(`Missing Git date for ${lang}/${docname}; using the file modification time. Commit the file to fix.`);
	return statSync(path)
		.mtime.toISOString()
		.replace(/\.\d{3}Z$/, 'Z');
};

const missingDate = (lang: Lang, docname: string): Error => {
	return new Error(`Missing Git date for ${lang}/${docname}. Commit the file first.`);
};

export const formatTimestamp = (timestamp: number): string => {
	return new Date(timestamp * 1000).toISOString().replace(/\.\d{3}Z$/, 'Z');
};

const runGit = (args: readonly string[]): Promise<GitResult> => {
	return new Promise((resolvePromise, rejectPromise) => {
		const child = spawn('git', args, { cwd: process.cwd(), windowsHide: true });
		let stdout = '';
		let stderr = '';
		child.stdout.setEncoding('utf8');
		child.stderr.setEncoding('utf8');
		child.stdout.on('data', (chunk: string) => {
			stdout += chunk;
		});
		child.stderr.on('data', (chunk: string) => {
			stderr += chunk;
		});
		child.on('error', () => {
			rejectPromise(new Error(GIT_REQUIRED));
		});
		child.on('close', (code) => {
			resolvePromise({ stdout, stderr, exitCode: code ?? 1 });
		});
	});
};

const requireSuccess = (result: GitResult, allowNoMatch = false): GitResult => {
	if (result.exitCode === 0) {
		return result;
	}
	if (allowNoMatch && result.exitCode === 1) {
		return result;
	}
	const detail = result.stderr.trim();
	if (detail === '') {
		throw new Error(GIT_REQUIRED);
	}
	throw new Error(`${GIT_REQUIRED} (${detail})`);
};
