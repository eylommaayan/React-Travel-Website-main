import { useContext, useMemo } from 'react';
import { useParams } from 'react-router';
import { Helmet } from 'react-helmet-async';
import DestinationsContext from '../context/DestinationsContext';
import Header from '../components/Header';
import DestinationInfo from '../components/DestinationInfo';
import Cities from '../components/cities/Cities';
import DestinationStory from '../components/story/DestinationStory';
import Footer from '../components/footer/Footer';
import NotFound from './NotFound';
import MoreWaysPromo from '../components/promo/MoreWaysPromo';
import stories from '../data/stories';

const Details = () => {
	const {
		destinationsData: { destinations, cities },
	} = useContext(DestinationsContext);
	const { id } = useParams();

	// Derived synchronously (not in an effect) so the first render already shows
	// the right destination — needed for the image-morph page transition.
	const details = useMemo(() => destinations.find((d) => d.id === Number(id)), [destinations, id]);
	const destinationCities = useMemo(() => cities.filter((c) => c.destinationId === Number(id)), [cities, id]);

	if (!details) return <NotFound />;

	return (
		<>
			<Helmet>
				<title>{`${details.name} | יומן מסע`}</title>
				<meta name='description' content={stories[details.id]?.excerpt ?? details.details} />
			</Helmet>
			<Header
				size='medium'
				eyebrow='יעד'
				heading={details.name}
				paragraph={stories[details.id]?.excerpt}
				image={details.bigImage}
				transitionName={`dest-${details.id}`}
			/>
			<DestinationInfo
				details={details}
				cityCount={destinationCities.length}
				bestTime={stories[details.id]?.bestTime}
			/>
			<DestinationStory destinationId={details.id} name={details.name} />
			<Cities cities={destinationCities} name={details.name} />
			<div className='promo-spacer'></div>
			<MoreWaysPromo variant='strip' />
			<Footer />
		</>
	);
};

export default Details;
