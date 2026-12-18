import { useContext, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { BsPencilSquare } from 'react-icons/bs';
import AuthContext from '../../context/AuthContext';
import Header from '../../components/Header';
import TransitionLink from '../../components/TransitionLink';
import PostCard from '../../components/blog/PostCard';
import { isAdmin } from '../../components/blog/usePost';
import { getPosts, logout } from '../../utils/blogApi';

const Blog = () => {
	const { user, setUser } = useContext(AuthContext);
	const [posts, setPosts] = useState(null);
	const [error, setError] = useState('');

	const load = () => {
		setError('');
		getPosts().then(setPosts, (e) => setError(e.message));
	};
	useEffect(load, []);

	const signOut = () => logout().then(() => setUser(null), (e) => setError(e.message));

	return (
		<>
			<Helmet>
				<title>בלוג | יומן מסע</title>
				<meta name='description' content='פוסטים, עדכונים ומחשבות מהדרך' />
			</Helmet>
			<Header
				size='small'
				eyebrow='בלוג'
				heading='הבלוג'
				paragraph='פוסטים, עדכונים ומחשבות מהדרך'
				image='/assets/destinations/spainBig.jpg'
			/>
			<section className='posts section'>
				<div className='container'>
					<div className='posts__bar'>
						{user && (
							<>
								<span className='muted'>שלום, {user.username}</span>
								<button type='button' className='posts__text-btn' onClick={signOut}>
									התנתקות
								</button>
							</>
						)}
						{isAdmin(user) && (
							<TransitionLink to='/blog/new' className='btn-default'>
								<BsPencilSquare /> פוסט חדש
							</TransitionLink>
						)}
						{user === null && (
							<TransitionLink to='/blog/login' className='posts__text-btn posts__text-btn--quiet'>
								כניסת מנהל
							</TransitionLink>
						)}
					</div>
					{error && (
						<div className='posts__status' role='alert'>
							<p>{error}</p>
							<button type='button' className='btn-dark-sm' onClick={load}>
								ניסיון נוסף
							</button>
						</div>
					)}
					{!posts && !error && <p className='posts__status' role='status'>טוען פוסטים…</p>}
					{posts?.length === 0 && <p className='posts__status'>עדיין אין כאן פוסטים. הפוסט הראשון בדרך!</p>}
					{posts?.length > 0 && (
						<div className='posts__grid'>
							{posts.map((post, i) => (
								<PostCard key={post._id} post={post} index={i} />
							))}
						</div>
					)}
				</div>
			</section>
		</>
	);
};
export default Blog;
