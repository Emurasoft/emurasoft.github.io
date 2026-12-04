import type { Features, MdastPluginList } from 'satteri';
import { helpImagesPlugin } from './images';
import { helpIncludesPlugin } from './includes';

// Help pages do not apply smart quotes to prose.
// `headingAttributes` is used instead of `attributes` because `attributes` also
// reads brace groups on prose and on bare fences, which would change how
// `try { ... }` paragraphs and `{toctree}` fences parse.
export const HELP_MARKDOWN_FEATURES: Features = { smartPunctuation: false, headingAttributes: true };

export const helpMdastPlugins: MdastPluginList = [helpIncludesPlugin, helpImagesPlugin];
