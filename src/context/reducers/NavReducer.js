import { NAV_TOGGLE, NAV_CLOSE } from '../types/NavTypes';
const NavReducer = (state, action) => {
	switch (action.type) {
		case NAV_TOGGLE:
			return !state;
		case NAV_CLOSE:
			return false;
		default:
			return state;
	}
};
export default NavReducer;
