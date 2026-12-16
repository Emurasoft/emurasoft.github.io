/**
 * Small helpers shared by the converter modules: error text, text ordering,
 * byte formatting, path containment, and the directory walk every scanner uses.
 *
 * This module imports neither sharp nor the key helpers, so a module can share
 * these helpers without pulling in an encoder.
 */
import { lstatSync, readdirSync } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';
import { describeError } from '../../src/lib/errors';

export { describeError };

/** Orders strings by code unit, the order every directory scan uses. */
export const compareText = (left: string, right: string): number => {
	if (left < right) {
		return -1;
	}
	if (left > right) {
		return 1;
	}
	return 0;
};

/** Renders a byte count in binary units, for example `1.5 KB`. */
export const formatBytes = (size: number): string => {
	if (size < 1024) {
		return `${size} B`;
	}
	let value = size;
	let unit = 'KB';
	for (const candidate of ['KB', 'MB', 'GB']) {
		value /= 1024;
		unit = candidate;
		if (value < 1024) {
			break;
		}
	}
	return `${value.toFixed(1)} ${unit}`;
};

/** A path relative to a root, with forward slashes, for reports and archive names. */
export const relativeToRoot = (root: string, path: string): string => {
	return relative(root, path).split(sep).join('/');
};

/** Reports whether an absolute path is inside a directory, for destination checks. */
export const isInside = (directory: string, path: string): boolean => {
	const relativePath = relative(directory, path);
	if (relativePath === '' || isAbsolute(relativePath)) {
		return false;
	}
	return relativePath !== '..' && !relativePath.startsWith(`..${sep}`);
};

/**
 * Returns the first symbolic link among the components of `path` strictly
 * below `root`, or null when every existing component is a real directory or
 * file. Missing components are allowed so callers can check a destination
 * that does not exist yet. `path` must already be lexically inside `root`.
 */
export const findSymlinkUnder = (root: string, path: string): string | null => {
	let current = root;
	for (const part of relative(root, path).split(sep)) {
		if (part === '' || part === '.') {
			continue;
		}
		current = join(current, part);
		let entry;
		try {
			entry = lstatSync(current);
		} catch (error) {
			const code = (error as NodeJS.ErrnoException).code;
			if (code === 'ENOENT' || code === 'ENOTDIR') {
				return null;
			}
			throw error;
		}
		if (entry.isSymbolicLink()) {
			return current;
		}
	}
	return null;
};

/**
 * Visits every regular file below a directory, sorted by name and never
 * following links. A directory that cannot be read is reported to `onError`
 * when one is given, and rethrown otherwise.
 */
export const walkFiles = (directory: string, visit: (path: string) => void, onError?: (line: string) => void): void => {
	let entries;
	try {
		entries = readdirSync(directory, { withFileTypes: true });
	} catch (error) {
		if (onError === undefined) {
			throw error;
		}
		onError(`${directory}: ${describeError(error)}`);
		return;
	}
	for (const entry of entries.toSorted((left, right) => compareText(left.name, right.name))) {
		const path = join(directory, entry.name);
		if (entry.isDirectory()) {
			walkFiles(path, visit, onError);
			continue;
		}
		// `isFile` is false for a symbolic link, which is skipped rather than followed.
		if (entry.isFile()) {
			visit(path);
		}
	}
};
