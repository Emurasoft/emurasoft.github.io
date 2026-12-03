import type { Features, MdastPluginList } from 'satteri';
import { helpImagesPlugin } from './images';
import { helpIncludesPlugin } from './includes';

// Help pages do not apply smart quotes to prose.
export const HELP_MARKDOWN_FEATURES: Features = { smartPunctuation: false };

export const helpMdastPlugins: MdastPluginList = [helpIncludesPlugin, helpImagesPlugin];
