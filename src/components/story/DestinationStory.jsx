import { useContext } from 'react';
import { BsCalendar3, BsClock, BsSun, BsWallet2, BsCheck2Circle, BsLightbulb } from 'react-icons/bs';
import GalleryContext from '../../context/GalleryContext';
import { OPEN_LIGHTBOX } from '../../context/types/GalleryTypes';
import LightBox from '../gallery/LightBox';
import stories from '../../data/stories';
import { animProps } from '../../utils/anim';


const DestinationStory = ({ destinationId, name }) => {
	const {
		galleryStore: { lightBoxStatus },
		dispatch,
	} = useContext(GalleryContext);
	const story = stories[destinationId];
	if (!story) return null;

	const meta = [
		{ icon: <BsCalendar3 />, label: story.date },
		{ icon: <BsClock />, label: story.readTime },
		{ icon: <BsSun />, label: `הזמן הכי טוב: ${story.bestTime}` },
		{ icon: <BsWallet2 />, label: `תקציב: ${story.budget}` },
	];

	return (
		<section className='story'>
			{lightBoxStatus && <LightBox />}
			<div className='container'>
				<span className='story__tag anim-shimmer' data-anim='fade-down'>
					מהבלוג
				</span>
				<h2 className='story__title' data-anim='reveal-left'>
					{story.title}
				</h2>
				<ul className='story__meta'>
					{meta.map((item, i) => (
						<li key={i} {...animProps(i, 'list', { perRow: 4, step: 100 })}>
							{item.icon}
							{item.label}
						</li>
					))}
				</ul>

				<div className='story__body'>
					{story.story.map((paragraph, i) => (
						<p
							key={i}
							className={i === 0 ? 'story__lead' : undefined}
							{...animProps(i, 'text', { perRow: 1 })}>
							{paragraph}
						</p>
					))}
				</div>

				<h3 className='heading headingAnimation'>יומן תמונות מ{name}</h3>
				<div className='story__mosaic'>
					{story.photos.map((photo, i) => (
						<figure
							key={photo.src}
							className={`story__photo hover-zoom hover-shine ${i === 0 ? 'story__photo--wide' : ''}`}
							{...animProps(i, 'photos')}
							onClick={() =>
								dispatch({
									type: OPEN_LIGHTBOX,
									payload: { name: photo.caption, image: photo.src },
								})
							}>
							<img src={photo.src} alt={photo.caption} loading='lazy' />
							<figcaption>{photo.caption}</figcaption>
						</figure>
					))}
				</div>

				<div className='row ml-minus-15 mr-minus-15'>
					<div className='col-6 p-15' data-anim='fade-right'>
						<div className='story__card hover-lift'>
							<h4>
								<BsCheck2Circle className='anim-pulse' /> רגעי שיא
							</h4>
							<ul>
								{story.highlights.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</div>
					<div className='col-6 p-15' data-anim='fade-left'>
						<div className='story__card story__card--tips hover-lift'>
							<h4>
								<BsLightbulb className='anim-wiggle' /> הטיפים שלי
							</h4>
							<ul>
								{story.tips.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
export default DestinationStory;
