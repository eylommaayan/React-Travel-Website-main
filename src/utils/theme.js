const KEY = 'theme';

export const getTheme = () => document.documentElement.dataset.theme || 'light';

export const setTheme = (theme) => {
	document.documentElement.dataset.theme = theme;
	try {
		localStorage.setItem(KEY, theme);
	} catch {
		/* private mode — ignore */
	}
};
