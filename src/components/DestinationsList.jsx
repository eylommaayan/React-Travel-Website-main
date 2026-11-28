import { GiPositionMarker } from 'react-icons/gi';
import { BsArrowUpLeft } from 'react-icons/bs';
import TransitionLink from './TransitionLink';
import { animProps } from '../utils/anim';

// One tile of the bento grid. The image wrapper carries a view-transition-name
// that matches the destination page hero, so it morphs on navigation.
const DestinationsList = ({ destination, index = 0, cityCount = 0 }) => {
	return (
		<TransitionLink
			to={`/details/${destination.id}`}
			className='bento__card'
			{...animProps(index, 'cards', { perRow: 4 })}>
			<div className='bento__img' style={{ viewTransitionName: `dest-${destination.id}` }}>
				<img src={destination.image} alt={destination.name} loading='lazy' />
			</div>
			<div className='bento__layer'></div>
			<div className='bento__content'>
				<span className='bento__chip'>
					<GiPositionMarker /> {cityCount} ערים
				</span>
				<h3 className='bento__name'>{destination.name}</h3>
				<span className='bento__go' aria-hidden='true'>
					<BsArrowUpLeft />
				</span>
			</div>
		</TransitionLink>
	);
};
export default DestinationsList;
