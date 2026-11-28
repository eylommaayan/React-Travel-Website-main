import { useContext } from 'react';
import NavContext from '../context/NavContext';
import { NAV_TOGGLE } from '../context/types/NavTypes';

// Hamburger button (mobile) — morphs into an X while the menu is open
const Toggle = () => {
	const { state, dispatch } = useContext(NavContext);
	return (
		<button
			type='button'
			className={`icon-btn burger ${state ? 'burger--open' : ''}`}
			onClick={() => dispatch({ type: NAV_TOGGLE })}
			aria-label={state ? 'סגירת התפריט' : 'פתיחת התפריט'}
			aria-expanded={state}>
			<span></span>
			<span></span>
			<span></span>
		</button>
	);
};
export default Toggle;
