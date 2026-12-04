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

/**
 * The pre-paint script that applies the saved or system mode before the first
 * frame. It is kept minified because it is repeated in every one of the
 * 11,000+ pages; the formatted version added about 400 bytes per page.
 */
export const themeBootstrapScript = (key: string, modes: readonly string[]): string => {
	const storedKey = JSON.stringify(key);
	const modeList = JSON.stringify(modes);
	return `(function(){var m=null;try{m=localStorage.getItem(${storedKey})}catch(e){}var a=${modeList};if(m!==null&&a.indexOf(m)===-1){m=null}if(m===null){m="light";if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){m="dark"}}document.documentElement.dataset.mode=m})();`;
};
