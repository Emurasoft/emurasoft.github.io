import { messagesFor } from '../i18n/messages';
import type { Lang } from './langs';

/** The copyright line in the footer. */
export const copyrightText = (lang: Lang, now = new Date()): string => {
	return messagesFor(lang).footer.copyright.replaceAll('{year}', String(now.getUTCFullYear()));
};
