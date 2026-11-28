import { useState } from 'react';
import { BsMoonStars, BsSun } from 'react-icons/bs';
import { getTheme, setTheme } from '../utils/theme';
import { withViewTransition } from '../utils/viewTransition';

const ThemeToggle = () => {
	const [theme, setState] = useState(getTheme);
	const isDark = theme === 'dark';

	const toggle = () => {
		const next = isDark ? 'light' : 'dark';
		withViewTransition(() => {
			setTheme(next);
			setState(next);
		});
	};

	return (
		<button
			type='button'
			className={`icon-btn theme-toggle ${isDark ? 'theme-toggle--dark' : ''}`}
			onClick={toggle}
			aria-label={isDark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'}
			title={isDark ? 'מצב בהיר' : 'מצב כהה'}>
			<span className='theme-toggle__icon theme-toggle__icon--sun'>
				<BsSun />
			</span>
			<span className='theme-toggle__icon theme-toggle__icon--moon'>
				<BsMoonStars />
			</span>
		</button>
	);
};
export default ThemeToggle;
