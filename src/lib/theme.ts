/**
 * Theme mode state shared by the pre-paint script and the toggle.
 *
 * Storage is written only when the visitor clicks the toggle. Until then,
 * every visit follows the operating system color scheme.
 */

export const THEME_STORAGE_KEY = 'piccoloThemeMode';

export const MODES = ['light', 'dark', 'darkest'] as const;

export type ThemeMode = (typeof MODES)[number];

export const isThemeMode = (value: string | null | undefined): value is ThemeMode => {
	return MODES.some((mode) => mode === value);
};

export const nextThemeMode = (mode: ThemeMode): ThemeMode => {
	return MODES[(MODES.indexOf(mode) + 1) % MODES.length];
};

export const resolveThemeMode = (stored: string | null, prefersDark: boolean): ThemeMode => {
	if (isThemeMode(stored)) {
		return stored;
	}
	if (prefersDark) {
		return 'dark';
	}
	return 'light';
};
