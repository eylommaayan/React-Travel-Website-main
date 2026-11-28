import { BsStopwatch } from 'react-icons/bs';
import Facilities from './Facilities';

const CityContents = ({ name, duration, price, room, food }) => {
	return (
		<div className='city__body'>
			<div className='city__top'>
				<h3 className='city__name'>{name}</h3>
				<span className='city__duration'>
					<BsStopwatch /> {duration}
				</span>
			</div>
			<div className='city__facilities'>
				<Facilities name='לינה' value={room} />
				<Facilities name='ארוחות' value={food} />
			</div>
			<div className='city__bottom'>
				<div className='city__price'>
					<small>החל מ־</small>${price}
				</div>
				<button type='button' className='btn-dark-sm'>
					לתכנון הטיול
				</button>
			</div>
		</div>
	);
};
export default CityContents;
