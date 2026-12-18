import { BsArrowLeft } from 'react-icons/bs';
import Link from '../TransitionLink';
import PostImage from './PostImage';
import { animProps } from '../../utils/anim';
import { formatDate } from '../../utils/formatDate';

const PostCard = ({ post, index }) => {
	const to = `/blog/${post._id}`;
	return (
		<div className='posts__item' {...animProps(index, 'cards')}>
			<article className='latest__card hover-lift'>
				<Link to={to} className='latest__image hover-zoom' tabIndex={-1} aria-hidden='true'>
					<PostImage src={post.image} alt='' loading='lazy' />
				</Link>
				<div className='latest__content'>
					<div className='latest__meta'>
						<span>{formatDate(post.createdAt)}</span>
						{post.authorName && <span>{post.authorName}</span>}
					</div>
					<h2 className='latest__title'>
						<Link to={to} className='latest__title-link'>
							{post.title}
						</Link>
					</h2>
					<p className='latest__excerpt posts__excerpt'>{post.description}</p>
					<Link to={to} className='latest__more'>
						לקריאת הפוסט <BsArrowLeft className='latest__arrow' />
					</Link>
				</div>
			</article>
		</div>
	);
};
export default PostCard;
