import type { Features, HastPluginList, MdastPluginList } from 'satteri';
import { helpImagesPlugin } from './images';
import { helpIncludesPlugin } from './includes';
import { helpMarkdownPlugin } from './plugin';

export const HELP_MARKDOWN_FEATURES: Features = { smartPunctuation: false };

export const helpMdastPlugins: MdastPluginList = [helpIncludesPlugin, helpImagesPlugin];

export const helpHastPlugins: HastPluginList = [helpMarkdownPlugin];
