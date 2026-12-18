import { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import NavContext from '../context/NavContext';
import { NAV_CLOSE } from '../context/types/NavTypes';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import Toggle from './Toggle';
import NAV_LINKS from './navLinks';
import useNavGo from './useNavGo';

// Floating glass navbar: transparent over the hero, frosted once you scroll
const Navbar = () => {
	const { dispatch } = useContext(NavContext);
	const { pathname, hash } = useLocation();
	const go = useNavGo();
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	// Single post / editor / login pages have no dark hero behind the navbar
	const solid = scrolled || pathname.startsWith('/blog/');

	const isActive = (link) =>
		!link.hash && (link.to === pathname || (link.to !== '/' && pathname.startsWith(`${link.to}/`)));

	const handle = (link) => (e) => {
		e.preventDefault();
		dispatch({ type: NAV_CLOSE });
		go(link);
	};

	return (
		<header className={`navbar ${solid ? 'navbar--scrolled' : ''}`}>
			<div className='container navbar__inner'>
				<a href='/' onClick={handle({ to: '/' })} className='navbar__brand' aria-label='יומן מסע — דף הבית'>
					<Logo />
				</a>
				<nav className='navbar__links' aria-label='ניווט ראשי'>
					{NAV_LINKS.map((link) => (
						<a
							key={link.to}
							href={link.to}
							onClick={handle(link)}
							className={`navbar__link ${isActive(link) ? 'navbar__link--active' : ''}`}>
							{link.label}
						</a>
					))}
				</nav>
				<div className='navbar__actions'>
					<ThemeToggle />
					<a href='/#newsletter' className='btn-default navbar__cta' onClick={handle({ to: '/', hash: 'newsletter' })}>
						הצטרפו למסע
					</a>
					<Toggle />
				</div>
			</div>
		</header>
	);
};
export default Navbar;
