import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import TransitionLink from '../components/TransitionLink';
import Header from '../components/Header';
const NotFound = () => {
	const [state] = useState({
		heading: 'אופס, 404',
		paragraph: 'נראה שהלכת לאיבוד — העמוד שחיפשת לא קיים.',
		image: '/assets/images/404.jpg',
	});
	return (
		<>
			<Helmet>
				<title>העמוד לא נמצא | יומן מסע</title>
				<meta name='description' content='העמוד לא נמצא' />
			</Helmet>
			<Header
				heading={state.heading}
				paragraph={state.paragraph}
				image={state.image}
				eyebrow='404'>
				<TransitionLink to='/' className='btn-default'>
					חזרה לדף הבית
				</TransitionLink>
			</Header>
		</>
	);
};
export default NotFound;
