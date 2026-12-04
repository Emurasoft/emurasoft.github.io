/** The public origin the Help site is served from. */
export const HELP_ORIGIN = 'https://help.emeditor.com';

/** The hostname of {@link HELP_ORIGIN}, for checks that compare hosts. */
export const HELP_HOST = new URL(HELP_ORIGIN).hostname;
