import { useEffect } from 'react';
import { useLocation } from 'react-router';
import AnimationsContext from '../AnimationsContext';

// Which visible-class each kind of animated element receives
const TARGETS = [
	{ selector: '.animation', visibleClass: 'animate' },
	{ selector: '.headingAnimation', visibleClass: 'headingAnimate' },
	{ selector: '[data-anim]', visibleClass: 'is-visible' },
];
const SELECTOR = TARGETS.map((t) => t.selector).join(',');

const reveal = (element) => {
	TARGETS.forEach(({ selector, visibleClass }) => {
		if (element.matches(selector)) element.classList.add(visibleClass);
	});
};

// Visible when any part of the box (ignoring clip-path/opacity) is inside the
// viewport, with a small inset at the bottom so the animation is noticed.
// Note: IntersectionObserver is NOT used — it honours the element's own
// clip-path, so "reveal-*" animations (fully clipped at start) never fired.
const inView = (el) => {
	const r = el.getBoundingClientRect();
	if (r.width === 0 && r.height === 0) return false;
	const vh = window.innerHeight;
	const vw = window.innerWidth;
	const bottomInset = Math.min(80, vh * 0.08);
	return r.top < vh - bottomInset && r.bottom > 0 && r.left < vw && r.right > 0;
};

const AnimationsProvider = ({ children }) => {
	const { pathname } = useLocation();

	useEffect(() => {
		const pending = new Set();
		let frame = 0;

		const check = () => {
			frame = 0;
			pending.forEach((el) => {
				if (!el.isConnected) return pending.delete(el);
				if (inView(el)) {
					reveal(el);
					pending.delete(el);
				}
			});
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(check);
		};

		const collect = (root) => {
			if (root.matches?.(SELECTOR)) pending.add(root);
			root.querySelectorAll?.(SELECTOR).forEach((el) => pending.add(el));
		};
		collect(document.body);
		schedule();

		// Elements added later (route changes, lightbox, filtered lists)
		const mutations = new MutationObserver((records) => {
			records.forEach((record) =>
				record.addedNodes.forEach((node) => node.nodeType === 1 && collect(node))
			);
			schedule();
		});
		mutations.observe(document.body, { childList: true, subtree: true });

		// capture: also catches horizontal scrolling inside carousels
		window.addEventListener('scroll', schedule, { passive: true, capture: true });
		window.addEventListener('resize', schedule, { passive: true });

		return () => {
			cancelAnimationFrame(frame);
			mutations.disconnect();
			window.removeEventListener('scroll', schedule, { capture: true });
			window.removeEventListener('resize', schedule);
		};
	}, [pathname]);

	return (
		<AnimationsContext.Provider value>{children}</AnimationsContext.Provider>
	);
};
export default AnimationsProvider;
