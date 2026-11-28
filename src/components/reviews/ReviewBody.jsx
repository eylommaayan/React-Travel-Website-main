import { BsFillStarFill, BsStar } from 'react-icons/bs';
import { RiDoubleQuotesR } from 'react-icons/ri';
import { animProps } from '../../utils/anim';

const ReviewBody = ({ review, index = 0 }) => {
	const stars = Array.from({ length: 5 }, (_, i) =>
		i < review.stars ? <BsFillStarFill key={i} /> : <BsStar key={i} />
	);
	return (
		<article className='review' {...animProps(index, 'text', { perRow: 4 })}>
			<RiDoubleQuotesR className='review__quote' />
			<div className='review__stars' aria-label={`${review.stars} מתוך 5 כוכבים`}>
				{stars}
			</div>
			<p className='review__text'>{review.comment}</p>
			<div className='review__author'>
				<img src={review.image} alt='' loading='lazy' />
				<span>{review.name}</span>
			</div>
		</article>
	);
};
export default ReviewBody;
