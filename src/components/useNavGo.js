import { useLocation, useNavigate } from 'react-router';
import { withViewTransition, scrollToTop } from '../utils/viewTransition';

// Navigate to a page (or a section of the home page) with a view transition
const useNavGo = () => {
	const navigate = useNavigate();
	const { pathname } = useLocation();

	return (link) => {
		if (link.hash) {
			const scrollToSection = (behavior) =>
				document.getElementById(link.hash)?.scrollIntoView({ behavior });
			if (pathname === '/') return scrollToSection('smooth');
			return withViewTransition(() => {
				navigate('/');
				scrollToSection('instant');
			});
		}
		withViewTransition(() => {
			navigate(link.to);
			scrollToTop();
		});
	};
};
export default useNavGo;
