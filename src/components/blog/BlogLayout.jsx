import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import AuthContext from '../../context/AuthContext';
import Footer from '../footer/Footer';
import { getMe } from '../../utils/blogApi';

// Wraps every /blog page and holds the signed-in user.
// user: undefined = still checking, null = visitor
const BlogLayout = () => {
	const [user, setUser] = useState(undefined);

	useEffect(() => {
		// Keep a user that signed in before this answer arrived
		const settle = (found) => setUser((current) => (current === undefined ? found : current));
		getMe().then(settle, () => settle(null));
	}, []);

	return (
		<AuthContext.Provider value={{ user, setUser }}>
			<Outlet />
			<Footer />
		</AuthContext.Provider>
	);
};
export default BlogLayout;
