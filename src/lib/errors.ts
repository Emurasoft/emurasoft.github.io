/** Returns the message of an error, or the string form of anything else. */
export const describeError = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	return String(error);
};
