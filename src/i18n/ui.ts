import type { Lang } from '../lib/langs';
import type { ThemeMode } from '../lib/theme';
import { byLang, ROOT_PAGE } from './messages';

export { TITLE_SEPARATOR } from './messages';

/** The value for the html lang attribute, matching the current Help pages. */
export const HTML_LANG: Record<Lang, string> = byLang((messages) => messages.html.lang);

/** The value for the Open Graph locale, in `language_TERRITORY` form. */
export const OG_LOCALE: Record<Lang, string> = byLang((messages) => messages.html.og_locale);

/** The suffix after the page H1 in the browser title. */
export const TITLE_SUFFIX: Record<Lang, string> = byLang((messages) => messages.site.title_suffix);

/** The heading of the print book's table of contents. */
export const CONTENTS_LABEL: Record<Lang, string> = byLang((messages) => messages.book.contents);

/** The copy button's normal and pressed labels on code blocks. */
export const CODE_COPY_LABEL: Record<Lang, string> = byLang((messages) => messages.code.copy);

export const CODE_COPIED_LABEL: Record<Lang, string> = byLang((messages) => messages.code.copied);

export const LANGUAGE_NAMES: Record<Lang, string> = byLang((messages) => messages.language.name);

/** The initial label for the theme toggle before the page script runs. */
export const THEME_TOGGLE_LABEL: Record<Lang, string> = byLang((messages) => messages.theme.toggle);

/** The current mode and the next action, announced by the theme toggle. */
export const THEME_MODE_LABELS: Record<Lang, Record<ThemeMode, string>> = byLang((messages) => messages.theme.modes);

export const PREVIOUS_TOPIC_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.previous);

export const NEXT_TOPIC_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.next);

/** The accessible name of the breadcrumb navigation region. */
export const BREADCRUMB_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.breadcrumb);

/** The accessible name of the page-contents navigation region. */
export const PAGE_CONTENTS_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.page_contents);

/** The tooltip on the site title link in the header. */
export const HOME_LINK_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.home);

/** The accessible name of the main navigation region. */
export const MAIN_NAV_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.main);

export const SHOW_SIDEBAR_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.show_sidebar);

export const HIDE_SIDEBAR_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.hide_sidebar);

export const SHOW_PAGE_CONTENTS_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.show_page_contents);

export const HIDE_PAGE_CONTENTS_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.hide_page_contents);

/** The browser title and heading of the 404 page. */
export const NOT_FOUND_TITLE: Record<Lang, string> = byLang((messages) => messages.not_found.title);

/** The link back to the Help home page on the 404 page. */
export const NOT_FOUND_HOME_LINK: Record<Lang, string> = byLang((messages) => messages.not_found.home_link);

/** The label of the first link, which moves keyboard focus to the main content. */
export const SKIP_TO_CONTENT_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.skip_to_content);

/** The accessible name of the previous and next topic region. */
export const TOPIC_NAV_LABEL: Record<Lang, string> = byLang((messages) => messages.nav.topic_nav);

export const SEARCH_PLACEHOLDER: Record<Lang, string> = byLang((messages) => messages.search.placeholder);

export const SEARCH_LABEL: Record<Lang, string> = byLang((messages) => messages.search.label);

export const SEARCH_BUTTON: Record<Lang, string> = byLang((messages) => messages.search.button);

export const SEARCH_PAGE_TITLE: Record<Lang, string> = byLang((messages) => messages.search.page_title);

export const INDEX_PAGE_TITLE: Record<Lang, string> = byLang((messages) => messages.search.index_title);

export const SEARCH_UNAVAILABLE: Record<Lang, string> = byLang((messages) => messages.search.unavailable);

export const SEARCH_LOAD_MORE: Record<Lang, string> = byLang((messages) => messages.search.load_more);

export const SEARCH_PAGE_PLACEHOLDER: Record<Lang, string> = byLang((messages) => messages.search.page_placeholder);

export const SEARCH_STATUS_LOADING: Record<Lang, string> = byLang((messages) => messages.search.status.loading);

export const SEARCH_STATUS_NO_RESULTS: Record<Lang, string> = byLang((messages) => messages.search.status.no_results);

export const SEARCH_STATUS_RESULTS: Record<Lang, string> = byLang((messages) => messages.search.status.results);

export const SEARCH_STATUS_TRUNCATED: Record<Lang, string> = byLang((messages) => messages.search.status.truncated);

/** The browser title of the root redirect page. */
export const ROOT_PAGE_TITLE = ROOT_PAGE.title;

/** The link text on the root redirect page. */
export const ROOT_PAGE_CONTINUE = ROOT_PAGE.continue;
