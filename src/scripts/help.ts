const THEME_STORAGE_KEY = 'piccoloThemeMode';

document.addEventListener('DOMContentLoaded', initHelp);

export function initHelp(): void {
	setupThemeToggle();
	setupSidebarToggle();
	setupRightSidebarToggle();
	scrollToCurrent();
	hideEmptyTableHeaders();
	openExternalLinksInNewTabs();
	setupLanguageMenu();
}

function setupThemeToggle(): void {
	const toggle = document.getElementById('mode_toggle');
	if (toggle === null) {
		return;
	}
	toggle.setAttribute('title', currentMode());
	toggle.addEventListener('click', (event) => {
		event.preventDefault();
		const mode = nextMode(currentMode());
		document.documentElement.dataset.mode = mode;
		try {
			localStorage.setItem(THEME_STORAGE_KEY, mode);
		} catch {
			// Storage may be unavailable in private or restricted contexts.
		}
		toggle.setAttribute('title', mode);
	});
}

function currentMode(): string {
	const mode = document.documentElement.dataset.mode;
	if (mode === 'dark') {
		return 'dark';
	}
	if (mode === 'darkest') {
		return 'darkest';
	}
	return 'light';
}

function nextMode(mode: string): string {
	if (mode === 'light') {
		return 'dark';
	}
	if (mode === 'dark') {
		return 'darkest';
	}
	return 'light';
}

function setupSidebarToggle(): void {
	const link = document.querySelector<HTMLAnchorElement>('#toggle_sidebar a');
	const sidebar = document.querySelector<HTMLElement>('.sphinxsidebar');
	if (link === null || sidebar === null) {
		return;
	}
	link.addEventListener('click', (event) => {
		event.preventDefault();
		toggleDisplay(sidebar);
	});
}

function setupRightSidebarToggle(): void {
	const sidebar = document.getElementById('right_sidebar');
	if (sidebar === null) {
		return;
	}
	for (const link of document.querySelectorAll<HTMLAnchorElement>('a.toggle_right_sidebar')) {
		link.addEventListener('click', (event) => {
			event.preventDefault();
			toggleDisplay(sidebar);
		});
	}
}

function toggleDisplay(element: HTMLElement): void {
	if (window.getComputedStyle(element).display === 'none') {
		element.style.display = 'block';
	} else {
		element.style.display = 'none';
	}
}

function scrollToCurrent(): void {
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
}

function hideEmptyTableHeaders(): void {
	for (const cell of document.querySelectorAll<HTMLTableCellElement>('thead th, th.head')) {
		if (cell.textContent.trim() === '') {
			cell.style.display = 'none';
		}
	}
}

function openExternalLinksInNewTabs(): void {
	for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]')) {
		link.setAttribute('target', '_blank');
	}
}

function setupLanguageMenu(): void {
	const dropdown = document.getElementById('languageDropdown');
	const title = document.getElementById('languageDropdown-title');
	if (dropdown !== null && title !== null) {
		title.addEventListener('click', (event) => {
			event.preventDefault();
			dropdown.classList.toggle('active');
		});
	}
	window.addEventListener('click', (event) => {
		const menu = document.getElementById('languageDropdown');
		if (menu === null) {
			return;
		}
		if (!menu.contains(event.target as Node)) {
			menu.classList.remove('active');
		}
	});
}
