import type { ThemeMode } from '../lib/theme';

/** The parsed shape of one `src/i18n/<lang>.toml` file. */
export interface Messages {
	html: {
		lang: string;
		og_locale: string;
	};
	site: {
		title_suffix: string;
	};
	book: {
		contents: string;
	};
	code: {
		copy: string;
		copied: string;
	};
	language: {
		name: string;
	};
	theme: {
		toggle: string;
		modes: Record<ThemeMode, string>;
	};
	nav: {
		previous: string;
		next: string;
		breadcrumb: string;
		page_contents: string;
		home: string;
		main: string;
		show_sidebar: string;
		hide_sidebar: string;
		show_page_contents: string;
		hide_page_contents: string;
		skip_to_content: string;
		topic_nav: string;
	};
	not_found: {
		title: string;
		home_link: string;
	};
	search: {
		placeholder: string;
		label: string;
		button: string;
		page_title: string;
		index_title: string;
		page_placeholder: string;
		unavailable: string;
		load_more: string;
		status: {
			loading: string;
			no_results: string;
			results: string;
			truncated: string;
		};
	};
	substitution: {
		pro: string;
		profree: string;
		mac: string;
		win: string;
	};
	footer: {
		copyright: string;
	};
}

/** The English-only fallback strings for the root redirect page. */
export interface RootPage {
	title: string;
	continue: string;
}

/** The parsed shape of `src/i18n/shared.toml`. */
export interface SharedValues {
	shared: {
		title_separator: string;
	};
	root: RootPage;
}
