import { animProps } from '../utils/anim';

const DestinationDetails = ({ icon, title, text, index = 0 }) => {
	return (
		<div className='fact' {...animProps(index, 'list', { perRow: 6, step: 90 })}>
			<span className='fact__icon'>{icon}</span>
			<div>
				<div className='fact__title'>{title}</div>
				<div className='fact__text'>{text}</div>
			</div>
		</div>
	);
};
export default DestinationDetails;
