import { LANGS } from '../../src/lib/langs';
import { getDocnames, helpPageFilePath } from '../../src/lib/site';

export interface HelpPage {
	/** Site-relative path such as `en/cmd/file/file_new.md`. */
	file: string;
	/** The page's Markdown source. */
	text: string;
}

/** Visit every Help page in language order, then docname order. */
export const forEachHelpPage = async (visit: (page: HelpPage) => void): Promise<void> => {
	for (const lang of LANGS) {
		for (const docname of getDocnames(lang).list) {
			const file = `${lang}/${docname}.md`;
			const text = await Bun.file(helpPageFilePath(lang, docname)).text();
			visit({ file, text });
		}
	}
};
