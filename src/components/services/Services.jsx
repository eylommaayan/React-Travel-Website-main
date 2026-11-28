import { useState, useContext } from 'react';
import ServicesLeft from './ServicesLeft';
import ServicesList from './ServicesList';
import SharedContext from '../../context/SharedContext';
const Services = () => {
	const {
		sharedData: { servicesData },
	} = useContext(SharedContext);

	const [state] = useState({
		heading:
			'מה תמצאו בבלוג? כל מה שצריך כדי לתכנן את המסע הבא שלכם.',
		subHeading:
			'אני כותב רק על מקומות שהייתי בהם בעצמי — עם מספרים אמיתיים, טיפים מעשיים והמלצות כנות, כדי שתוכלו לטייל בביטחון ובקצב שלכם.',
	});
	return (
		<section className='services section'>
			<div className='container services__grid'>
				<ServicesLeft heading={state.heading} subHeading={state.subHeading} />
				<div className='services__list-wrap'>
					<ServicesList services={servicesData} />
				</div>
			</div>
		</section>
	);
};
export default Services;
