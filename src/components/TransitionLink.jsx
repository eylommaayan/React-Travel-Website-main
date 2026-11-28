import { Link, useNavigate } from 'react-router';
import { withViewTransition, scrollToTop } from '../utils/viewTransition';

// Drop-in replacement for <Link> that animates the page change with the
// View Transitions API. Elements sharing a `view-transition-name` on both
// pages (e.g. a destination card image and the destination hero) morph.
const TransitionLink = ({ to, onClick, children, ...rest }) => {
	const navigate = useNavigate();

	const handleClick = (e) => {
		onClick?.(e);
		const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
		if (e.defaultPrevented || modified) return;
		e.preventDefault();
		withViewTransition(() => {
			navigate(to);
			scrollToTop();
		});
	};

	return (
		<Link to={to} onClick={handleClick} {...rest}>
			{children}
		</Link>
	);
};
export default TransitionLink;
