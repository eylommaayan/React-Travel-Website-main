import { useContext, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { BsArrowRight, BsPencilSquare, BsTrash } from 'react-icons/bs';
import AuthContext from '../../context/AuthContext';
import TransitionLink from '../../components/TransitionLink';
import PostImage from '../../components/blog/PostImage';
import usePost, { isAdmin } from '../../components/blog/usePost';
import { deletePost } from '../../utils/blogApi';
import { formatDate } from '../../utils/formatDate';
import { scrollToTop } from '../../utils/viewTransition';

const BlogPost = () => {
	const { id } = useParams();
	const { user } = useContext(AuthContext);
	const { post, error } = usePost(id);
	const navigate = useNavigate();
	const [deleteError, setDeleteError] = useState('');

	const remove = async () => {
		if (!window.confirm('למחוק את הפוסט? אי אפשר לשחזר אותו.')) return;
		try {
			await deletePost(id);
			navigate('/blog', { replace: true });
			scrollToTop();
		} catch (e) {
			setDeleteError(e.message);
		}
	};

	return (
		<section className='post'>
			<Helmet>
				<title>{`${post?.title ?? 'בלוג'} | יומן מסע`}</title>
				{post && <meta name='description' content={post.description.slice(0, 150)} />}
			</Helmet>
			<div className='container post__inner'>
				<TransitionLink to='/blog' className='post__back'>
					<BsArrowRight /> לכל הפוסטים
				</TransitionLink>
				{error && <p className='posts__status' role='alert'>{error.message}</p>}
				{!post && !error && <p className='posts__status' role='status'>טוען…</p>}
				{post && (
					<article>
						<h1 className='post__title'>{post.title}</h1>
						<p className='post__meta'>
							{formatDate(post.createdAt)}
							{post.authorName && ` · ${post.authorName}`}
						</p>
						{isAdmin(user) && (
							<div className='post__actions'>
								<TransitionLink to={`/blog/edit/${id}`} className='btn-dark-sm'>
									<BsPencilSquare /> עריכה
								</TransitionLink>
								<button type='button' className='posts__text-btn posts__text-btn--danger' onClick={remove}>
									<BsTrash /> מחיקה
								</button>
							</div>
						)}
						{deleteError && <p className='form-error' role='alert'>{deleteError}</p>}
						{post.image && <PostImage src={post.image} alt='' className='post__image' />}
						<p className='post__body'>{post.description}</p>
					</article>
				)}
			</div>
		</section>
	);
};
export default BlogPost;
