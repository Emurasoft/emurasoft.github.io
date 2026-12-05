import 'basecoat-css/basecoat';
import 'basecoat-css/dropdown-menu';
import 'basecoat-css/sidebar';
import type { PageHeading } from '../lib/headings';
import { buildPageToc, buildPageTocTree, type PageTocNode } from '../lib/page-toc';
import { isThemeMode, nextThemeMode, THEME_STORAGE_KEY, type ThemeMode } from '../lib/theme';
import { initCodeCopy } from './code-copy';
import { createPanelAnimator, type PanelSide } from './sidebar-animation';

const HOVER_CLOSE_DELAY = 120;

/** The methods Basecoat attaches to an initialized dropdown root. */
interface DropdownRoot extends HTMLElement {
	open?: (initialSelection?: false | 'first' | 'last') => void;
	close?: (focusOnTrigger?: boolean) => void;
}

/** The methods Basecoat attaches to an initialized sidebar root. */
interface SidebarRoot extends HTMLElement {
	open?: () => void;
	close?: () => void;
	toggle?: () => void;
}

const initHelp = (): void => {
	setupThemeToggle();
	setupSidebarToggle();
	setupPanelToggle('right_sidebar', 'show_right_sidebar', 'toggle_right_sidebar', 'right');
	scrollToCurrent();
	hideEmptyTableHeaders();
	openExternalLinksInNewTabs();
	setupLanguageMenuHover();
	setupSearchToggle();
	setupLocalSearchForm();
	initCodeCopy();
};

document.addEventListener('DOMContentLoaded', initHelp);

/**
 * The page contents list used to be rendered with the page. Building it from
 * the headings already in the document keeps the same ranking rules in
 * `page-toc.ts` without repeating every heading in the HTML.
 */
const buildPageContents = (): void => {
	const panel = document.querySelector<HTMLElement>('#right_sidebar .page_toc');
	const main = document.getElementById('main-content');
	if (panel === null || main === null) {
		return;
	}
	const headings: PageHeading[] = [];
	for (const element of main.querySelectorAll<HTMLHeadingElement>('h1, h2, h3, h4, h5, h6')) {
		headings.push({
			level: Number(element.tagName.slice(1)),
			text: element.textContent,
			id: element.id,
		});
	}
	panel.replaceChildren(renderPageContents(buildPageTocTree(buildPageToc(headings)), false));
};

const renderPageContents = (nodes: readonly PageTocNode[], nested: boolean): HTMLUListElement => {
	const list = document.createElement('ul');
	list.className = 'list-none p-0';
	if (nested) {
		list.className = 'list-none p-0 pl-4';
	}
	for (const node of nodes) {
		const item = document.createElement('li');
		const anchor = document.createElement('a');
		anchor.setAttribute('href', node.href);
		anchor.textContent = node.text;
		item.appendChild(anchor);
		if (node.children.length > 0) {
			item.appendChild(renderPageContents(node.children, true));
		}
		list.appendChild(item);
	}
	return list;
};

buildPageContents();

/**
 * Below the site breakpoint the search field lives in a panel under the top
 * bar, opened by the magnifier button. The desktop field is always shown, so
 * this only drives the narrow presentation.
 */
const setupSearchToggle = (): void => {
	const toggle = document.getElementById('search_toggle');
	const wrapper = document.getElementById('searchbox_wrapper');
	if (toggle === null || wrapper === null) {
		return;
	}
	const input = document.getElementById('search-input');
	const isOpen = (): boolean => wrapper.hasAttribute('data-open');
	const setOpen = (open: boolean): void => {
		if (open) {
			wrapper.setAttribute('data-open', '');
			toggle.setAttribute('aria-expanded', 'true');
			return;
		}
		wrapper.removeAttribute('data-open');
		toggle.setAttribute('aria-expanded', 'false');
	};
	toggle.addEventListener('click', () => {
		if (isOpen()) {
			setOpen(false);
			return;
		}
		setOpen(true);
		input?.focus();
	});
	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape' || !isOpen()) {
			return;
		}
		const focusWasInside = wrapper.contains(document.activeElement);
		setOpen(false);
		if (focusWasInside) {
			toggle.focus();
		}
	});
	document.addEventListener('pointerdown', (event) => {
		if (!isOpen() || event.target === null) {
			return;
		}
		const target = event.target as Node;
		if (wrapper.contains(target) || toggle.contains(target)) {
			return;
		}
		setOpen(false);
	});
	// Match `--breakpoint-site` (50rem in global.css). Widening the window puts
	// the desktop field back, so a panel left open would be a stale state.
	window.matchMedia('(min-width: 50rem)').addEventListener('change', (event) => {
		if (event.matches) {
			setOpen(false);
		}
	});
};

/**
 * A form submission on `file://` replaces the document instead of sending a
 * GET request, so carry the query in the hash and let the Search page read it.
 * The website keeps its normal navigation to `/<lang>/search?q=...`.
 */
const setupLocalSearchForm = (): void => {
	if (location.protocol !== 'file:') {
		return;
	}
	const form = document.querySelector<HTMLFormElement>('#searchbox form');
	if (form === null) {
		return;
	}
	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const input = form.querySelector<HTMLInputElement>('input[name="q"]');
		let value = '';
		if (input !== null) {
			value = input.value.trim();
		}
		const target = new URL(form.action, location.href);
		target.hash = `q=${encodeURIComponent(value)}`;
		location.href = target.href;
	});
};

const setupThemeToggle = (): void => {
	const toggle = document.getElementById('mode_toggle');
	if (toggle === null) {
		return;
	}
	applyThemeLabel(toggle, currentMode());
	toggle.addEventListener('click', () => {
		const mode = nextThemeMode(currentMode());
		document.documentElement.dataset.mode = mode;
		try {
			localStorage.setItem(THEME_STORAGE_KEY, mode);
		} catch {
			// Storage may be unavailable in private or restricted contexts.
		}
		applyThemeLabel(toggle, mode);
	});
};

const currentMode = (): ThemeMode => {
	const mode = document.documentElement.dataset.mode;
	if (isThemeMode(mode)) {
		return mode;
	}
	return 'light';
};

const applyThemeLabel = (toggle: HTMLElement, mode: ThemeMode): void => {
	const labels: Record<ThemeMode, string | undefined> = {
		light: toggle.dataset.labelLight,
		dark: toggle.dataset.labelDark,
		darkest: toggle.dataset.labelDarkest,
	};
	const label = labels[mode];
	if (label === undefined) {
		return;
	}
	toggle.setAttribute('title', label);
	toggle.setAttribute('aria-label', label);
};

/** Show or hide one toggle button and update the expanded state on both. */
const applyToggleButtons = (showButton: HTMLElement | null, hideButton: HTMLElement | null, open: boolean): void => {
	if (showButton !== null) {
		showButton.hidden = open;
		showButton.setAttribute('aria-expanded', String(open));
	}
	if (hideButton !== null) {
		hideButton.setAttribute('aria-expanded', String(open));
	}
};

/**
 * Drives the left navigation through Basecoat's sidebar component and keeps
 * the show/hide buttons in step with it. Basecoat owns the open state, the
 * mobile backdrop, `inert`, and the automatic close on a mobile link or
 * backdrop tap, so the buttons follow the root's `aria-hidden` attribute
 * rather than tracking a separate state.
 */
const setupSidebarToggle = (): void => {
	const element = document.getElementById('sidebar');
	if (element === null) {
		return;
	}
	const root = element as SidebarRoot;
	window.basecoat?.init('sidebar');
	const showButton = document.getElementById('show_sidebar');
	const hideButton = document.getElementById('toggle_sidebar');
	const applyButtons = (): void => {
		applyToggleButtons(showButton, hideButton, root.getAttribute('aria-hidden') !== 'true');
	};
	hideButton?.addEventListener('click', () => {
		root.close?.();
	});
	showButton?.addEventListener('click', () => {
		root.open?.();
	});
	// A backdrop tap, a mobile link tap, or Basecoat's own Hide handling
	// changes `aria-hidden` without running the handlers above.
	new MutationObserver(applyButtons).observe(root, {
		attributes: true,
		attributeFilter: ['aria-hidden'],
	});
	applyButtons();
};

const setupPanelToggle = (panelId: string, showId: string, hideId: string, side: PanelSide): void => {
	const element = document.getElementById(panelId);
	if (element === null) {
		return;
	}
	// Bind the narrowed element so the hoisted helper keeps the non-null type.
	const panel = element;
	const showButton = document.getElementById(showId);
	const hideButton = document.getElementById(hideId);
	// The stylesheet decides the state at load: closed below the site
	// breakpoint, open above it. Pinning that result as an inline style keeps
	// later window resizes from changing it, so only a click can toggle it.
	let open = window.getComputedStyle(panel).display !== 'none';
	const content = document.querySelector<HTMLElement>('.document');
	const animator = createPanelAnimator(panel, content, side, open);
	const applyButtons = (): void => {
		applyToggleButtons(showButton, hideButton, open);
	};
	hideButton?.addEventListener('click', () => {
		open = false;
		applyButtons();
		animator.close();
	});
	showButton?.addEventListener('click', () => {
		open = true;
		applyButtons();
		animator.open();
		// In flow on mobile, the page contents panel opens above the current scroll position.
		if (window.getComputedStyle(panel).position === 'static') {
			window.scrollTo({ top: 0 });
		}
	});
	if (open) {
		panel.style.display = 'block';
	} else {
		panel.style.display = 'none';
	}
	applyButtons();
};

const scrollToCurrent = (): void => {
	const items = document.querySelectorAll<HTMLElement>('li.current');
	if (items.length === 0) {
		return;
	}
	const last = items[items.length - 1];
	let target: HTMLElement = last;
	if (last.firstElementChild instanceof HTMLElement) {
		target = last.firstElementChild;
	}
	target.scrollIntoView({ block: 'center' });
};

const hideEmptyTableHeaders = (): void => {
	for (const cell of document.querySelectorAll<HTMLTableCellElement>('thead th')) {
		if (cell.textContent.trim() === '') {
			cell.style.display = 'none';
		}
	}
};

const openExternalLinksInNewTabs = (): void => {
	for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]')) {
		link.setAttribute('target', '_blank');
	}
};

/**
 * Opens the language menu on hover, as the language menu on the main site does.
 * Basecoat owns clicks, outside clicks, Escape, and keyboard navigation; this
 * layer only adds pointer enter and leave around them.
 */
const setupLanguageMenuHover = (): void => {
	const root = document.getElementById('languageDropdown');
	if (root === null) {
		return;
	}
	const trigger = root.querySelector<HTMLButtonElement>(':scope > button');
	const popover = root.querySelector<HTMLElement>(':scope > [data-popover]');
	if (trigger === null || popover === null) {
		return;
	}
	attachLanguageMenuHover(root, trigger, popover);
};

const attachLanguageMenuHover = (dropdown: DropdownRoot, trigger: HTMLButtonElement, popover: HTMLElement): void => {
	let hoverOpened = false;
	let closeTimer: ReturnType<typeof setTimeout> | null = null;
	let focusBeforeOpen: Element | null = null;
	const menu = popover.querySelector<HTMLElement>('[role="menu"]');

	const clearCloseTimer = (): void => {
		if (closeTimer !== null) {
			clearTimeout(closeTimer);
			closeTimer = null;
		}
	};

	const closeNow = (): void => {
		clearCloseTimer();
		hoverOpened = false;
		focusBeforeOpen = null;
		dropdown.close?.(false);
	};

	// A hover opens the panel as a preview, so it must not move the visitor's
	// place on the page. Basecoat focuses the menu when the panel opens; put
	// focus back where it was instead.
	const returnFocus = (): void => {
		const previous = focusBeforeOpen;
		focusBeforeOpen = null;
		if (previous instanceof HTMLElement && previous !== document.body && previous.isConnected) {
			previous.focus({ preventScroll: true });
			return;
		}
		if (document.activeElement instanceof HTMLElement) {
			document.activeElement.blur();
		}
	};

	dropdown.addEventListener('pointerenter', (event) => {
		if (event.pointerType !== 'mouse') {
			return;
		}
		clearCloseTimer();
		if (trigger.getAttribute('aria-expanded') === 'true') {
			return;
		}
		focusBeforeOpen = document.activeElement;
		dropdown.open?.(false);
		hoverOpened = true;
	});

	dropdown.addEventListener('focusin', (event) => {
		if (hoverOpened && event.target === menu) {
			returnFocus();
		}
	});

	dropdown.addEventListener('pointerleave', (event) => {
		if (event.pointerType !== 'mouse' || !hoverOpened) {
			return;
		}
		clearCloseTimer();
		// The delay lets the pointer cross the gap between trigger and panel.
		closeTimer = setTimeout(() => {
			closeTimer = null;
			if (!popover.contains(document.activeElement)) {
				closeNow();
			}
		}, HOVER_CLOSE_DELAY);
	});

	attachMouseClickGuard(trigger, () => hoverOpened, clearCloseTimer);

	// Once a visitor starts using the keyboard, the panel stays until they
	// close it, even if the pointer leaves.
	dropdown.addEventListener('keydown', () => {
		hoverOpened = false;
		focusBeforeOpen = null;
		clearCloseTimer();
	});

	// Basecoat handles Escape only while focus is inside the root; a panel
	// opened by hover does not take focus.
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape' && hoverOpened) {
			closeNow();
		}
	});
};

/**
 * A mouse click on the trigger should not toggle the panel the hover just
 * opened, so Basecoat's click handler never sees it. A panel opened another
 * way, such as with the keyboard, keeps Basecoat's normal click toggle.
 */
const attachMouseClickGuard = (
	trigger: HTMLButtonElement,
	isHoverOpened: () => boolean,
	cancelClose: () => void,
): void => {
	let lastPointerType = '';
	document.addEventListener(
		'pointerdown',
		(event) => {
			lastPointerType = event.pointerType;
		},
		true,
	);
	document.addEventListener(
		'click',
		(event) => {
			const pointerType = lastPointerType;
			lastPointerType = '';
			if (
				pointerType !== 'mouse' ||
				event.target === null ||
				!trigger.contains(event.target as Node) ||
				!isHoverOpened()
			) {
				return;
			}
			event.stopPropagation();
			cancelClose();
		},
		true,
	);
};
