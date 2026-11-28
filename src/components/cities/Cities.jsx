import { animProps } from '../../utils/anim';
import CityImage from './CityImage';
import CityContents from './CityContents';

const Cities = ({ cities, name }) => {
	return (
		<section className='cities section'>
			<div className='container'>
				<span className='eyebrow'>לאן כדאי להגיע</span>
				<h2 className='heading headingAnimation'>ערים ב{name}</h2>
				{cities.length > 0 ? (
					<div className='cities__grid'>
						{cities.map((city, index) => (
							<article className='city' key={city.id} {...animProps(index + 2, 'cards', { perRow: 4 })}>
								<CityImage img={city.image} status={city.status} name={city.name} />
								<CityContents
									name={city.name}
									duration={city.duration}
									price={city.price}
									room={city.room}
									food={city.food}
								/>
							</article>
						))}
					</div>
				) : (
					<p className='muted'>עדיין אין ערים ב{name}</p>
				)}
			</div>
		</section>
	);
};
export default Cities;
