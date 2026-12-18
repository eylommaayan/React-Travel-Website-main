import { useEffect, useState } from 'react';
import { getPost } from '../../utils/blogApi';

// Loads one post; resets when the id changes and ignores late answers
const usePost = (id) => {
	const [state, setState] = useState({ id, post: null, error: null });

	useEffect(() => {
		if (!id) return;
		let active = true;
		setState({ id, post: null, error: null });
		getPost(id).then(
			(post) => active && setState({ id, post, error: null }),
			(error) => active && setState({ id, post: null, error })
		);
		return () => {
			active = false;
		};
	}, [id]);

	return state;
};
export default usePost;

// Only the admin writes; the server enforces the same rule
export const isAdmin = (user) => user?.role === 'admin';
