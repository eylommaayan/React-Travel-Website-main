import { useContext } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { BsArrowRight } from 'react-icons/bs';
import AuthContext from '../../context/AuthContext';
import TransitionLink from '../../components/TransitionLink';
import PostForm from '../../components/blog/PostForm';
import usePost, { isAdmin } from '../../components/blog/usePost';
import { createPost, updatePost } from '../../utils/blogApi';
import { scrollToTop } from '../../utils/viewTransition';

// /blog/new and /blog/edit/:id
const BlogEditor = () => {
	const { id } = useParams();
	const { user } = useContext(AuthContext);
	const { post, error } = usePost(id);
	const navigate = useNavigate();

	if (user === null) return <Navigate to='/blog/login' replace state={{ from: id ? `/blog/edit/${id}` : '/blog/new' }} />;

	const heading = id ? 'עריכת פוסט' : 'פוסט חדש';
	const loading = user === undefined || (id && !post && !error);
	const problem = error?.message ?? (user && !isAdmin(user) ? 'רק מנהל האתר יכול לכתוב פוסטים' : '');

	const save = async (values) => {
		const saved = id ? await updatePost(id, values) : await createPost(values);
		navigate(`/blog/${saved._id}`, { replace: true });
		scrollToTop();
	};

	return (
		<section className='post'>
			<Helmet>
				<title>{`${heading} | יומן מסע`}</title>
			</Helmet>
			<div className='container post__inner'>
				<TransitionLink to={id ? `/blog/${id}` : '/blog'} className='post__back'>
					<BsArrowRight /> חזרה
				</TransitionLink>
				<h1 className='post__title post__title--form'>{heading}</h1>
				{loading && <p className='posts__status' role='status'>טוען…</p>}
				{!loading && problem && <p className='posts__status' role='alert'>{problem}</p>}
				{!loading && !problem && (
					<PostForm key={id ?? 'new'} initial={post} onSave={save} submitLabel={id ? 'שמירת השינויים' : 'פרסום הפוסט'} />
				)}
			</div>
		</section>
	);
};
export default BlogEditor;
