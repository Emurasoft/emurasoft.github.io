import { LANGS } from '../src/lib/langs';
import { scanEmptyAltImages } from '../src/lib/markdown/alt-text';
import { getDocnames, helpPageFilePath } from '../src/lib/site';

interface Problem {
	file: string;
	line: number;
	src: string;
}

const plural = (count: number, singular: string): string => {
	if (count === 1) {
		return singular;
	}
	return `${singular}s`;
};

/** Every image with an empty alt that is not a decorative icon before its link. */
export const findProblems = async (): Promise<Problem[]> => {
	const problems: Problem[] = [];
	for (const lang of LANGS) {
		for (const docname of getDocnames(lang).list) {
			const file = `${lang}/${docname}.md`;
			const text = await Bun.file(helpPageFilePath(lang, docname)).text();
			for (const image of scanEmptyAltImages(text)) {
				if (!image.decorative) {
					problems.push({ file, line: image.line, src: image.src });
				}
			}
		}
	}
	return problems.toSorted((left, right) => {
		if (left.file !== right.file) {
			if (left.file < right.file) {
				return -1;
			}
			return 1;
		}
		return left.line - right.line;
	});
};

const main = async (): Promise<void> => {
	const problems = await findProblems();
	for (const problem of problems) {
		console.error(`check-alt-text: ${problem.file}:${problem.line}: image has no alt text: ${problem.src}`);
	}
	if (problems.length > 0) {
		const files = new Set(problems.map((problem) => problem.file)).size;
		console.error(
			`check-alt-text: ${problems.length} ${plural(problems.length, 'image')} without alt text in ${files} ${plural(files, 'file')}`,
		);
		process.exitCode = 1;
		return;
	}
	console.log('check-alt-text: every Markdown image has alt text.');
};

if (import.meta.main) {
	void main();
}
