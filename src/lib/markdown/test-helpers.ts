import { markdownToHast } from 'satteri';
import type { ContentIndexItem } from '../content-index';
import type { ParsedToctrees } from '../toctree';
import type { HelpTransformContext } from './context';
import { HELP_MARKDOWN_FEATURES } from './plugins';
import type { HelpHastTree } from './transform';

const DOCNAMES = ['index', 'guide/index', 'guide/page', 'guide/other', 'guide/parent', 'guide/child'];

export const makeContext = (overrides: Partial<HelpTransformContext> = {}): HelpTransformContext => {
	const index = new Map<string, ContentIndexItem>();
	for (const docname of DOCNAMES) {
		index.set(docname, {
			lang: 'en',
			docname,
			title: docname,
			sourcePath: `en/${docname}.md`,
		});
	}
	const pages = new Map<string, ParsedToctrees>();
	return {
		page: { lang: 'en', docname: 'guide/page', sourcePath: 'en/guide/page.md' },
		index,
		pages,
		version: '26.4.1',
		labels: {
			pro: { title: 'EmEditor Professional only', label: '[P]' },
			profree: { title: 'EmEditor Professional and EmEditor Free', label: '[PF]' },
			mac: { title: 'EmEditor for Mac only', label: '[M]' },
			win: { title: 'EmEditor for Windows only', label: '[W]' },
		},
		allowlist: new Set<string>(),
		imageExists: () => true,
		imageSize: () => ({ width: 16, height: 16 }),
		...overrides,
	};
};

export const hastTree = (markdown: string): HelpHastTree => {
	return markdownToHast(markdown, { features: HELP_MARKDOWN_FEATURES }) as unknown as HelpHastTree;
};
