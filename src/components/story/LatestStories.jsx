import { useContext } from 'react';
import Link from '../TransitionLink';
import { BsClock, BsArrowLeft } from 'react-icons/bs';
import DestinationsContext from '../../context/DestinationsContext';
import stories from '../../data/stories';
import { animProps } from '../../utils/anim';


const LatestStories = () => {
	const {
		destinationsData: { destinations },
	} = useContext(DestinationsContext);

	return (
		<section className='latest'>
			<div className='container'>
				<h2 className='heading headingAnimation'>הסיפורים האחרונים מהדרך</h2>
				<p className='latest__intro' data-anim='fade'>
					מדריכים כנים, פינות נסתרות והרגעים שהפכו כל טיול לבלתי נשכח.
					בחרו מדינה ובואו איתי לדרך.
				</p>
				<div className='row ml-minus-15 mr-minus-15 snap-row'>
					{destinations.slice(0, 6).map((destination, i) => {
						const story = stories[destination.id];
						return (
							<div
								className='col-4 p-15'
								key={destination.id}
								{...animProps(i + 1, 'cards')}>
								<article className='latest__card hover-lift'>
									<Link to={`/details/${destination.id}`} className='latest__image hover-zoom' tabIndex={-1}>
										<img src={story.cover} alt={destination.name} loading='lazy' />
										<span className='latest__badge'>{destination.name}</span>
									</Link>
									<div className='latest__content'>
										<div className='latest__meta'>
											<span>{story.date}</span>
											<span>
												<BsClock /> {story.readTime}
											</span>
										</div>
										<h3 className='latest__title'>
											<Link to={`/details/${destination.id}`} className='latest__title-link'>
												{story.title}
											</Link>
										</h3>
										<p className='latest__excerpt'>{story.excerpt}</p>
										<Link to={`/details/${destination.id}`} className='latest__more'>
											לסיפור המלא <BsArrowLeft className='latest__arrow' />
										</Link>
									</div>
								</article>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};
export default LatestStories;
