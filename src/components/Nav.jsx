import { useContext, useEffect } from 'react';
import { useLocation } from 'react-router';
import NavContext from '../context/NavContext';
import { NAV_CLOSE } from '../context/types/NavTypes';
import NAV_LINKS from './navLinks';
import useNavGo from './useNavGo';
import { BsX } from 'react-icons/bs';

// Mobile drawer menu
const Nav = () => {
	const { state, dispatch } = useContext(NavContext);
	const { pathname } = useLocation();
	const go = useNavGo();
	const close = () => dispatch({ type: NAV_CLOSE });

	// Close the menu whenever the page changes (links, back button, footer links)
	useEffect(() => {
		close();
	}, [pathname]);

	// Close with Escape and lock page scroll while open
	useEffect(() => {
		if (!state) return;
		const onKey = (e) => e.key === 'Escape' && close();
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, [state]);

	return (
		<>
			<div className={`navLayer ${state ? 'navLayer--open' : ''}`} onClick={close}></div>
			<aside className={state ? 'nav nav--open' : 'nav nav--close'} aria-hidden={!state}>
				<button type='button' className='icon-btn nav__close' onClick={close} aria-label='סגירת התפריט' tabIndex={state ? 0 : -1}>
					<BsX />
				</button>
				<ul className='nav__content'>
					{NAV_LINKS.map((link, i) => (
						<li key={link.to} style={{ '--i': i }}>
							<a
								href={link.to}
								tabIndex={state ? 0 : -1}
								onClick={(e) => {
									e.preventDefault();
									close();
									go(link);
								}}>
								{link.label}
							</a>
						</li>
					))}
				</ul>
				<a
					href='/#newsletter'
					className='btn-default nav__cta'
					tabIndex={state ? 0 : -1}
					onClick={(e) => {
						e.preventDefault();
						close();
						go({ to: '/', hash: 'newsletter' });
					}}>
					הצטרפו למסע
				</a>
			</aside>
		</>
	);
};
export default Nav;
