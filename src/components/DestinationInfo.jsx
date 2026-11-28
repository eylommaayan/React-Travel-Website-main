import { BsTranslate, BsCashCoin, BsGeoAlt, BsSun } from 'react-icons/bs';
import DestinationDetails from './DestinationDetails';

const DestinationInfo = ({ details, cityCount, bestTime }) => {
	const facts = [
		{ icon: <BsTranslate />, title: 'שפה', text: details.language },
		{ icon: <BsCashCoin />, title: 'מטבע', text: details.currency },
		{ icon: <BsGeoAlt />, title: 'ערים במדריך', text: cityCount },
		bestTime && { icon: <BsSun />, title: 'הזמן הכי טוב', text: bestTime },
	].filter(Boolean);

	return (
		<section className='destinationInfo section'>
			<div className='container destinationInfo__grid'>
				<div>
					<span className='eyebrow'>סקירה כללית</span>
					<h2 className='heading headingAnimation'>להכיר את {details.name}</h2>
					<p className='destinationInfo__p' data-anim='fade-up'>
						{details.details}
					</p>
				</div>
				<aside className='destinationInfo__facts' aria-label='טוב לדעת'>
					<h3 className='destinationInfo__facts-title'>טוב לדעת</h3>
					{facts.map((fact, index) => (
						<DestinationDetails key={fact.title} index={index} {...fact} />
					))}
				</aside>
			</div>
		</section>
	);
};
export default DestinationInfo;
