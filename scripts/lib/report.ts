export interface SourcePosition {
	file: string;
	line: number;
	column?: number;
}

/** Order problems by file, then line, then column. A missing column sorts first. */
export const compareSourcePosition = (left: SourcePosition, right: SourcePosition): number => {
	if (left.file !== right.file) {
		if (left.file < right.file) {
			return -1;
		}
		return 1;
	}
	return left.line - right.line || (left.column ?? 0) - (right.column ?? 0);
};

export const plural = (count: number, singular: string): string => {
	if (count === 1) {
		return singular;
	}
	return `${singular}s`;
};

export interface ProblemReport<P extends { file: string }> {
	name: string;
	problems: readonly P[];
	formatLine: (problem: P) => string;
	formatSummary: (problemCount: number, fileCount: number) => string;
	success: string;
}

/** Print every problem, then a summary and a failing exit code, or a success line. */
export const reportProblems = <P extends { file: string }>(report: ProblemReport<P>): void => {
	for (const problem of report.problems) {
		console.error(`${report.name}: ${report.formatLine(problem)}`);
	}
	if (report.problems.length > 0) {
		const files = new Set(report.problems.map((problem) => problem.file)).size;
		console.error(`${report.name}: ${report.formatSummary(report.problems.length, files)}`);
		process.exitCode = 1;
		return;
	}
	console.log(`${report.name}: ${report.success}`);
};
