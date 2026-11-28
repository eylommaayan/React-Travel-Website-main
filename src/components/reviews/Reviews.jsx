import { useContext, useRef } from 'react';
import { BsChevronRight, BsChevronLeft } from 'react-icons/bs';
import SharedContext from '../../context/SharedContext';
import ReviewBody from './ReviewBody';

// Scroll-snap carousel. Buttons scroll by one card; direction-aware for RTL.
const Reviews = () => {
	const {
		sharedData: { reviews },
	} = useContext(SharedContext);
	const track = useRef(null);

	const scroll = (forward) => {
		const el = track.current;
		if (!el) return;
		const card = el.firstElementChild;
		const step = (card?.getBoundingClientRect().width ?? 320) + 24;
		const rtl = getComputedStyle(el).direction === 'rtl';
		el.scrollBy({ left: (forward ? 1 : -1) * (rtl ? -1 : 1) * step, behavior: 'smooth' });
	};

	return (
		<section className='reviews section'>
			<div className='container'>
				<div className='reviews__head'>
					<div>
						<span className='eyebrow'>קוראים מספרים</span>
						<h2 className='heading headingAnimation'>מה הקוראים מספרים</h2>
					</div>
					<div className='reviews__nav'>
						<button type='button' className='icon-btn' onClick={() => scroll(false)} aria-label='הקודם'>
							<BsChevronRight />
						</button>
						<button type='button' className='icon-btn' onClick={() => scroll(true)} aria-label='הבא'>
							<BsChevronLeft />
						</button>
					</div>
				</div>
			</div>
			<div className='reviews__track' ref={track}>
				{reviews.map((review, index) => (
					<ReviewBody key={review.id} index={index} review={review} />
				))}
			</div>
		</section>
	);
};
export default Reviews;
