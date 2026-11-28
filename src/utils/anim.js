// Helpers for giving items in a list varied scroll-reveal animations,
// so repeated elements (cards, photos, links) don't all enter the same way.

// Sets of animations that look good together, by context
export const ANIM_SETS = {
	cards: ['fade-up', 'zoom-in', 'flip-up', 'fade-left', 'rotate-in', 'fade-right', 'bounce-in', 'skew-up'],
	photos: ['zoom-in', 'blur-in', 'reveal-up', 'flip-left', 'reveal-circle', 'zoom-out', 'reveal-left', 'fade-down'],
	text: ['fade-up', 'fade-left', 'blur-in', 'fade-right', 'skew-up'],
	list: ['fade-left', 'fade-up', 'fade-right', 'zoom-in'],
};

/**
 * Props for an element in a list: a different animation per index plus a
 * staggered delay so a row reveals one item after the other.
 * Spread onto the element: <div {...animProps(i, 'cards')}>
 */
export const animProps = (index, set = 'cards', { perRow = 3, step = 110 } = {}) => {
	const options = ANIM_SETS[set] ?? ANIM_SETS.cards;
	return {
		'data-anim': options[index % options.length],
		style: { '--delay': `${(index % perRow) * step}ms` },
	};
};
