import { flushSync } from 'react-dom';

const reducedMotion = () =>
	window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Run a DOM update inside a View Transition when the browser supports it
 * (Chrome, Edge, Safari 18+). Other browsers just run the update.
 */
export const withViewTransition = (update) => {
	if (!document.startViewTransition || reducedMotion()) {
		update();
		return;
	}
	document.startViewTransition(() => flushSync(update));
};

export const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'instant' });
