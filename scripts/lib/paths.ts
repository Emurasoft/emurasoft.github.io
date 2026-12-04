/** Convert a platform path to the forward-slash form used in URLs and archive names. */
export const toPosixPath = (path: string): string => {
	return path.split('\\').join('/');
};
