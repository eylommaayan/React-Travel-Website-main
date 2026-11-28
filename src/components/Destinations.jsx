import { useContext } from 'react';
import DestinationsContext from '../context/DestinationsContext';
import DestinationsList from './DestinationsList';

const Destinations = () => {
	const {
		destinationsData: { destinations, cities },
	} = useContext(DestinationsContext);

	return (
		<section className='destinations section' id='destinations'>
			<div className='container'>
				<div className='section-head'>
					<div>
						<span className='eyebrow'>היעדים שלי</span>
						<h2 className='section-head__title' data-anim='reveal-left'>
							בחרו מדינה וקראו את הסיפור המלא
						</h2>
					</div>
					<p className='section-head__text' data-anim='blur-in' style={{ '--delay': '150ms' }}>
						לטייל זה לצאת מאזור הנוחות — לסמוך על זרים, לוותר על המוכר ולהישאר רק עם מה שחשוב באמת. כל יעד
						כאן הוא פרק במסע, עם תמונות, טיפים וסיפורים מהשטח.
					</p>
				</div>
				<div className='bento'>
					{destinations.map((destination, index) => (
						<DestinationsList
							key={destination.id}
							index={index}
							destination={destination}
							cityCount={cities.filter((c) => c.destinationId === destination.id).length}
						/>
					))}
				</div>
			</div>
		</section>
	);
};
export default Destinations;
