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

interface PanelAnimator {
	open(): void;
	close(): void;
	applyInitialState(): void;
}

interface PanelSubject {
	panel: HTMLElement;
	content: HTMLElement | null;
	side: PanelSide;
}

interface AnimatorState {
	isOpen: boolean;
	panelAnimation: Animation | null;
	contentAnimation: Animation | null;
}

const PANEL_DURATION_MS = 250;
const PANEL_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const ANIMATION_OPTIONS: KeyframeAnimationOptions = {
	duration: PANEL_DURATION_MS,
	easing: PANEL_EASE,
	fill: 'forwards',
};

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
		applyInitialState(): void {
			applySettledState(subject, state.isOpen);
		},
	};
};

const openPanel = (subject: PanelSubject, state: AnimatorState): void => {
	if (state.isOpen) {
		return;
	}
	state.isOpen = true;
	stopAnimations(state);
	if (prefersReducedMotion()) {
		applySettledState(subject, true);
		return;
	}
	// A closed panel pins the content margin to zero; opening in flow restores
	// the stylesheet value so the pinned margin cannot survive widening again.
	if (isInFlow(subject.panel)) {
		clearContentMargin(subject);
		openInFlow(subject, state);
	} else {
		openFixed(subject, state);
	}
};

const closePanel = (subject: PanelSubject, state: AnimatorState): void => {
	if (!state.isOpen) {
		return;
	}
	state.isOpen = false;
	stopAnimations(state);
	if (prefersReducedMotion()) {
		applySettledState(subject, false);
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
		state.panelAnimation.cancel();
		state.panelAnimation = null;
	}
	if (state.contentAnimation !== null) {
		state.contentAnimation.cancel();
		state.contentAnimation = null;
	}
};

/**
 * Runs one animation and, on a natural finish, writes the final inline state
 * and releases the animation. A cancel rejects `finished`, so the rejection
 * handler ignores interrupted frames; `stopAnimations` owns that case.
 * The slot check keeps a stale finish from overwriting a newer animation.
 */
const runAnimation = (
	state: AnimatorState,
	slot: 'panelAnimation' | 'contentAnimation',
	element: HTMLElement,
	keyframes: Keyframe[],
	onFinish: () => void,
): void => {
	const animation = element.animate(keyframes, ANIMATION_OPTIONS);
	state[slot] = animation;
	animation.finished.then(
		() => {
			if (state[slot] !== animation) {
				animation.cancel();
				return;
			}
			onFinish();
			animation.cancel();
			state[slot] = null;
		},
		() => {
			// A cancel rejects `finished`; the animation is already released.
		},
	);
};

const openFixed = (subject: PanelSubject, state: AnimatorState): void => {
	const { panel } = subject;
	panel.style.display = 'block';
	const start = offscreenPosition(subject);
	panel.style.transform = `translateX(${start}px)`;
	animateContentMargin(subject, state, railWidth(subject));
	runAnimation(
		state,
		'panelAnimation',
		panel,
		[{ transform: `translateX(${start}px)` }, { transform: 'translateX(0px)' }],
		() => {
			panel.style.transform = '';
		},
	);
};

const closeFixed = (subject: PanelSubject, state: AnimatorState): void => {
	const { panel } = subject;
	const end = offscreenPosition(subject);
	panel.style.transform = 'translateX(0px)';
	animateContentMargin(subject, state, 0);
	runAnimation(
		state,
		'panelAnimation',
		panel,
		[{ transform: 'translateX(0px)' }, { transform: `translateX(${end}px)` }],
		() => {
			panel.style.display = 'none';
			panel.style.transform = '';
		},
	);
};

const openInFlow = (subject: PanelSubject, state: AnimatorState): void => {
	const { panel } = subject;
	panel.style.display = 'block';
	const height = naturalHeight(panel);
	if (height <= 0) {
		panel.style.height = '';
		panel.style.opacity = '';
		return;
	}
	panel.style.height = '0px';
	panel.style.opacity = '1';
	runAnimation(state, 'panelAnimation', panel, [{ height: '0px' }, { height: `${height}px` }], () => {
		panel.style.height = '';
		panel.style.opacity = '';
	});
};

const closeInFlow = (subject: PanelSubject, state: AnimatorState): void => {
	const { panel } = subject;
	// The opacity fades the strip the panel's padding leaves behind when the
	// height reaches zero, before the display jumps to none.
	const height = naturalHeight(panel);
	panel.style.height = `${height}px`;
	panel.style.opacity = '1';
	runAnimation(
		state,
		'panelAnimation',
		panel,
		[
			{ height: `${height}px`, opacity: '1' },
			{ height: '0px', opacity: '0' },
		],
		() => {
			panel.style.display = 'none';
			panel.style.height = '';
			panel.style.opacity = '';
			applySettledContentMargin(subject, false);
		},
	);
};

const animateContentMargin = (subject: PanelSubject, state: AnimatorState, target: number): void => {
	const { content } = subject;
	if (content === null) {
		return;
	}
	const rail = railWidth(subject);
	if (rail <= 0) {
		return;
	}
	const property = contentMarginProperty(subject.side);
	const start = target === 0 ? rail : 0;
	content.style[property] = `${start}px`;
	runAnimation(
		state,
		'contentAnimation',
		content,
		[{ [property]: `${start}px` }, { [property]: `${target}px` }],
		() => {
			if (target === 0) {
				content.style[property] = '0px';
			} else {
				content.style[property] = '';
			}
		},
	);
};

/**
 * Measures the panel with its height cleared, so an in-progress or previous
 * animation does not leak a stale pixel value into the natural height. The
 * rectangle is the final visible height: it includes padding and the border
 * and respects the mobile panel's max-height cap.
 */
const naturalHeight = (panel: HTMLElement): number => {
	const inlineHeight = panel.style.height;
	panel.style.height = '';
	const height = panel.getBoundingClientRect().height;
	panel.style.height = inlineHeight;
	return height;
};

const applySettledState = (subject: PanelSubject, open: boolean): void => {
	const { panel } = subject;
	panel.style.transform = '';
	panel.style.height = '';
	panel.style.opacity = '';
	if (open) {
		panel.style.display = 'block';
	} else {
		panel.style.display = 'none';
	}
	applySettledContentMargin(subject, open);
};

/**
 * A closed panel pins the content margin to zero so widening the window never
 * gives the article a gutter for a hidden panel. An open panel removes the
 * inline value so the stylesheet supplies the desktop gutter or phone's zero.
 */
const applySettledContentMargin = (subject: PanelSubject, open: boolean): void => {
	const { content } = subject;
	if (content === null) {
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
