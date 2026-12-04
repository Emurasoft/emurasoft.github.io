import { animate } from 'motion';

/**
 * Slides a navigation panel between its open and closed states.
 *
 * The app lays out the two panels differently. The left rail is fixed at every
 * width; the right rail is fixed on wide screens and sits in normal flow above
 * the content on phones. A fixed panel slides horizontally and the article
 * refills the space it leaves; the in-flow panel expands by height so the
 * content below moves with it.
 */
export type PanelSide = 'left' | 'right';

export interface PanelAnimator {
	open(): void;
	close(): void;
}

interface PanelSubject {
	panel: HTMLElement;
	content: HTMLElement | null;
	side: PanelSide;
}

interface AnimatorState {
	isOpen: boolean;
	panelAnimation: PlaybackControls | null;
	contentAnimation: PlaybackControls | null;
}

type PlaybackControls = ReturnType<typeof animate>;

const PANEL_DURATION = 0.25;
const PANEL_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
const PANEL_TRANSITION = { duration: PANEL_DURATION, ease: PANEL_EASE };

export const createPanelAnimator = (
	panel: HTMLElement,
	content: HTMLElement | null,
	side: PanelSide,
	initiallyOpen: boolean,
): PanelAnimator => {
	const subject: PanelSubject = { panel, content, side };
	const state: AnimatorState = {
		isOpen: initiallyOpen,
		panelAnimation: null,
		contentAnimation: null,
	};
	return {
		open(): void {
			openPanel(subject, state);
		},
		close(): void {
			closePanel(subject, state);
		},
	};
};

const openPanel = (subject: PanelSubject, state: AnimatorState): void => {
	if (state.isOpen) {
		return;
	}
	state.isOpen = true;
	const interrupted = state.panelAnimation !== null;
	stopAnimations(state);
	if (prefersReducedMotion()) {
		applyInstant(subject, true);
		return;
	}
	// Below the rail breakpoint the content has no gutter, so an inline margin
	// left by a desktop close must not survive and overlap the open panel after
	// the window widens again.
	if (railWidth(subject) <= 0) {
		clearContentMargin(subject);
	}
	if (isInFlow(subject.panel)) {
		openInFlow(subject, state, interrupted);
	} else {
		openFixed(subject, state, interrupted);
	}
};

const closePanel = (subject: PanelSubject, state: AnimatorState): void => {
	if (!state.isOpen) {
		return;
	}
	state.isOpen = false;
	stopAnimations(state);
	if (prefersReducedMotion()) {
		applyInstant(subject, false);
		return;
	}
	if (isInFlow(subject.panel)) {
		closeInFlow(subject, state);
	} else {
		closeFixed(subject, state);
	}
};

const stopAnimations = (state: AnimatorState): void => {
	if (state.panelAnimation !== null) {
		state.panelAnimation.stop();
		state.panelAnimation = null;
	}
	if (state.contentAnimation !== null) {
		state.contentAnimation.stop();
		state.contentAnimation = null;
	}
};

const openFixed = (subject: PanelSubject, state: AnimatorState, interrupted: boolean): void => {
	const { panel } = subject;
	panel.style.display = 'block';
	let start = offscreenPosition(subject);
	if (interrupted) {
		start = currentTranslateX(panel);
	}
	panel.style.transform = `translateX(${start}px)`;
	animateContentMargin(subject, state, railWidth(subject));
	state.panelAnimation = animate(
		panel,
		{ x: 0 },
		{
			...PANEL_TRANSITION,
			onComplete: () => {
				panel.style.transform = '';
				state.panelAnimation = null;
			},
		},
	);
};

const closeFixed = (subject: PanelSubject, state: AnimatorState): void => {
	const { panel } = subject;
	panel.style.transform = `translateX(${currentTranslateX(panel)}px)`;
	animateContentMargin(subject, state, 0);
	state.panelAnimation = animate(
		panel,
		{ x: offscreenPosition(subject) },
		{
			...PANEL_TRANSITION,
			onComplete: () => {
				panel.style.display = 'none';
				panel.style.transform = '';
				state.panelAnimation = null;
			},
		},
	);
};

const openInFlow = (subject: PanelSubject, state: AnimatorState, interrupted: boolean): void => {
	const { panel } = subject;
	panel.style.display = 'block';
	panel.style.opacity = '1';
	let start = '0px';
	if (interrupted) {
		start = `${panel.getBoundingClientRect().height}px`;
	}
	panel.style.height = start;
	state.panelAnimation = animate(
		panel,
		{ height: 'auto' },
		{
			...PANEL_TRANSITION,
			onComplete: () => {
				panel.style.height = '';
				panel.style.opacity = '';
				state.panelAnimation = null;
			},
		},
	);
};

const closeInFlow = (subject: PanelSubject, state: AnimatorState): void => {
	const { panel } = subject;
	// The opacity fades the strip the panel's padding leaves behind when the
	// height reaches zero, before the display jumps to none.
	state.panelAnimation = animate(
		panel,
		{ height: '0px', opacity: 0 },
		{
			...PANEL_TRANSITION,
			onComplete: () => {
				panel.style.display = 'none';
				panel.style.height = '';
				panel.style.opacity = '';
				state.panelAnimation = null;
			},
		},
	);
};

const animateContentMargin = (subject: PanelSubject, state: AnimatorState, target: number): void => {
	const { content } = subject;
	if (content === null || railWidth(subject) <= 0) {
		return;
	}
	const property = contentMarginProperty(subject.side);
	state.contentAnimation = animate(content, marginKeyframes(subject.side, target), {
		...PANEL_TRANSITION,
		onComplete: () => {
			if (target === 0) {
				content.style[property] = '0px';
			} else {
				content.style[property] = '';
			}
			state.contentAnimation = null;
		},
	});
};

const applyInstant = (subject: PanelSubject, open: boolean): void => {
	const { panel, content } = subject;
	panel.style.transform = '';
	panel.style.height = '';
	panel.style.opacity = '';
	if (open) {
		panel.style.display = 'block';
	} else {
		panel.style.display = 'none';
	}
	if (content === null || railWidth(subject) <= 0) {
		return;
	}
	const property = contentMarginProperty(subject.side);
	if (open) {
		content.style[property] = '';
	} else {
		content.style[property] = '0px';
	}
};

/**
 * Reads the margin the stylesheet gives the content at the current width,
 * which is the rail width on wide screens and zero on phones. Clearing the
 * inline value first finds the stylesheet value even after a close pinned it
 * to zero; the inline value returns before the browser paints.
 */
const railWidth = (subject: PanelSubject): number => {
	const { content } = subject;
	if (content === null) {
		return 0;
	}
	const property = contentMarginProperty(subject.side);
	const inlineValue = content.style[property];
	content.style[property] = '';
	const computed = window.getComputedStyle(content)[property];
	content.style[property] = inlineValue;
	return Number.parseFloat(computed) || 0;
};

const contentMarginProperty = (side: PanelSide): 'marginLeft' | 'marginRight' => {
	if (side === 'left') {
		return 'marginLeft';
	}
	return 'marginRight';
};

const clearContentMargin = (subject: PanelSubject): void => {
	if (subject.content === null) {
		return;
	}
	subject.content.style[contentMarginProperty(subject.side)] = '';
};

const marginKeyframes = (side: PanelSide, target: number): { marginLeft: number } | { marginRight: number } => {
	if (side === 'left') {
		return { marginLeft: target };
	}
	return { marginRight: target };
};

const offscreenPosition = (subject: PanelSubject): number => {
	if (subject.side === 'left') {
		return -subject.panel.offsetWidth;
	}
	return subject.panel.offsetWidth;
};

const isInFlow = (panel: HTMLElement): boolean => {
	return window.getComputedStyle(panel).position === 'static';
};

const prefersReducedMotion = (): boolean => {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const currentTranslateX = (element: HTMLElement): number => {
	const transform = window.getComputedStyle(element).transform;
	if (transform === 'none') {
		return 0;
	}
	return new DOMMatrixReadOnly(transform).m41;
};
