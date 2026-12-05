/** Drop the single final newline that a fenced code block's text ends with. */
export const clipboardText = (raw: string): string => {
	if (!raw.endsWith('\n')) {
		return raw;
	}
	return raw.slice(0, -1);
};

/** Count the code lines a reader sees; an empty block has none. */
export const countCodeLines = (text: string): number => {
	if (text === '') {
		return 0;
	}
	return text.split('\n').length;
};

const COPIED_RESET_MS = 2000;
const COPY_LABEL_FALLBACK = 'Copy';
const COPIED_LABEL_FALLBACK = 'Copied';
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const BUTTON_CLASS =
	'btn absolute right-1.5 top-1.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 print:hidden';

interface IconShape {
	tag: 'path' | 'rect';
	attributes: Record<string, string>;
}

const CLIPBOARD_COPY_ICON: readonly IconShape[] = [
	{ tag: 'rect', attributes: { width: '8', height: '4', x: '8', y: '2', rx: '1', ry: '1' } },
	{ tag: 'path', attributes: { d: 'M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2' } },
	{ tag: 'path', attributes: { d: 'M16 4h2a2 2 0 0 1 2 2v4' } },
	{ tag: 'path', attributes: { d: 'M21 14H11' } },
	{ tag: 'path', attributes: { d: 'm15 10-4 4 4 4' } },
];

const CHECK_ICON: readonly IconShape[] = [{ tag: 'path', attributes: { d: 'M20 6 9 17l-5-5' } }];

const pendingResets = new WeakMap<HTMLButtonElement, ReturnType<typeof setTimeout>>();

/**
 * Add a copy button to every code block of two or more lines in the main
 * content. Each block is wrapped so the button stays in the corner while the
 * code scrolls; the labels come from data attributes the layout renders.
 */
export const initCodeCopy = (): void => {
	const main = document.getElementById('main-content');
	if (main === null) {
		return;
	}
	const copyLabel = main.getAttribute('data-copy-label') ?? COPY_LABEL_FALLBACK;
	const copiedLabel = main.getAttribute('data-copied-label') ?? COPIED_LABEL_FALLBACK;
	for (const pre of main.querySelectorAll('pre')) {
		addCopyButton(pre, copyLabel, copiedLabel);
	}
};

const addCopyButton = (pre: HTMLPreElement, copyLabel: string, copiedLabel: string): void => {
	if (pre.closest('[data-code-copy]') !== null) {
		return;
	}
	const code = pre.querySelector('code');
	if (code === null) {
		return;
	}
	const text = clipboardText(code.textContent);
	if (countCodeLines(text) < 2) {
		return;
	}
	const wrapper = document.createElement('div');
	wrapper.className = 'group relative';
	wrapper.dataset.codeCopy = '';
	pre.before(wrapper);
	wrapper.append(pre);
	wrapper.append(createButton(text, copyLabel, copiedLabel));
};

const createButton = (text: string, copyLabel: string, copiedLabel: string): HTMLButtonElement => {
	const button = document.createElement('button');
	button.type = 'button';
	button.className = BUTTON_CLASS;
	button.dataset.variant = 'ghost';
	button.dataset.size = 'icon-xs';
	setLabel(button, copyLabel);
	button.append(createIcon(CLIPBOARD_COPY_ICON, 'copy'));
	button.addEventListener('click', () => {
		void handleClick(button, text, copyLabel, copiedLabel);
	});
	return button;
};

const handleClick = async (
	button: HTMLButtonElement,
	text: string,
	copyLabel: string,
	copiedLabel: string,
): Promise<void> => {
	if (!(await copyText(text))) {
		return;
	}
	setLabel(button, copiedLabel);
	button.replaceChildren(createIcon(CHECK_ICON, 'copied'));
	clearPendingReset(button);
	pendingResets.set(
		button,
		setTimeout(() => {
			setLabel(button, copyLabel);
			button.replaceChildren(createIcon(CLIPBOARD_COPY_ICON, 'copy'));
			pendingResets.delete(button);
		}, COPIED_RESET_MS),
	);
};

const clearPendingReset = (button: HTMLButtonElement): void => {
	const pending = pendingResets.get(button);
	if (pending === undefined) {
		return;
	}
	clearTimeout(pending);
	pendingResets.delete(button);
};

const setLabel = (button: HTMLButtonElement, label: string): void => {
	button.setAttribute('aria-label', label);
	button.setAttribute('title', label);
};

const createIcon = (shapes: readonly IconShape[], state: 'copy' | 'copied'): SVGSVGElement => {
	const svg = document.createElementNS(SVG_NAMESPACE, 'svg');
	svg.setAttribute('aria-hidden', 'true');
	svg.setAttribute('focusable', 'false');
	svg.setAttribute('viewBox', '0 0 24 24');
	svg.setAttribute('fill', 'none');
	svg.setAttribute('stroke', 'currentColor');
	svg.setAttribute('stroke-width', '2');
	svg.setAttribute('stroke-linecap', 'round');
	svg.setAttribute('stroke-linejoin', 'round');
	svg.setAttribute('class', 'size-4');
	svg.dataset.icon = state;
	for (const shape of shapes) {
		const element = document.createElementNS(SVG_NAMESPACE, shape.tag);
		for (const [name, value] of Object.entries(shape.attributes)) {
			element.setAttribute(name, value);
		}
		svg.append(element);
	}
	return svg;
};

const copyText = async (text: string): Promise<boolean> => {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		// The async API can be unavailable or blocked outside a secure context.
		return copyWithSelection(text);
	}
};

/** Copy through a temporary selection, for browsers that refuse the async API. */
const copyWithSelection = (text: string): boolean => {
	const textarea = document.createElement('textarea');
	textarea.value = text;
	textarea.setAttribute('readonly', '');
	textarea.setAttribute('aria-hidden', 'true');
	textarea.style.position = 'fixed';
	textarea.style.top = '0';
	textarea.style.left = '0';
	textarea.style.opacity = '0';
	document.body.append(textarea);
	textarea.select();
	textarea.setSelectionRange(0, text.length);
	let copied = false;
	try {
		copied = document.execCommand('copy');
	} catch {
		copied = false;
	}
	textarea.remove();
	return copied;
};
