import { useContext } from 'react';
import { GiAirplaneDeparture, GiWorld, GiCampingTent, GiPhotoCamera } from 'react-icons/gi';
import DestinationsContext from '../../context/DestinationsContext';

const STATS = [
	{ icon: <GiWorld />, value: '32', label: 'מדינות שביקרתי', anim: 'anim-spin-slow' },
	{ icon: <GiAirplaneDeparture />, value: '148', label: 'טיסות', anim: 'anim-float' },
	{ icon: <GiCampingTent />, value: '410', label: 'לילות על הדרך', anim: 'anim-swing' },
	{ icon: <GiPhotoCamera />, value: '25K', label: 'תמונות ששיתפתי', anim: 'anim-heartbeat' },
];

const TravelStrip = () => {
	const {
		destinationsData: { destinations },
	} = useContext(DestinationsContext);
	// Track is duplicated so the marquee loops seamlessly
	const names = [...destinations, ...destinations];

	return (
		<section className='strip'>
			<div className='marquee strip__marquee'>
				<div className='marquee__track'>
					{names.map((d, i) => (
						<span key={i} className='strip__country'>
							{d.name} <em>✦</em>
						</span>
					))}
				</div>
			</div>
			<div className='container'>
				<div className='row'>
					{STATS.map((stat, i) => (
						<div className='col-3 strip__stat' key={stat.label} data-anim='zoom-in' style={{ '--delay': `${i * 120}ms` }}>
							<span className={`strip__icon ${stat.anim}`}>{stat.icon}</span>
							<strong className='text-gradient'>{stat.value}</strong>
							<span>{stat.label}</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
export default TravelStrip;
