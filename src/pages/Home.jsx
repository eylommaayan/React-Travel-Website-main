import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../components/Header';
import Destinations from '../components/Destinations';
import Services from '../components/services/Services';
import Reviews from '../components/reviews/Reviews';
import GalleryComponent from '../components/gallery/GalleryComponent';
import Footer from '../components/footer/Footer';
import LatestStories from '../components/story/LatestStories';
import TravelStrip from '../components/story/TravelStrip';
import Newsletter from '../components/Newsletter';
import MoreWaysPromo from '../components/promo/MoreWaysPromo';

const Home = () => {
	const [state] = useState({
		heading: 'העולם דרך העיניים שלי',
		paragraph:
			'כבר כמה שנים שאני נודד בין יבשות, חוקר מדינות חדשות, פוגש אנשים מרתקים וסופג תרבויות שונות. הצטרפו אליי למסע בין הנופים והסיפורים הכי מיוחדים בעולם',
	});


	return (
		<>
			<Helmet>
				<title>יומן מסע | מטייל בעולם</title>
				<meta
					name='description'
					content='בלוג ואתר לדוגמה של מטייל בעולם – סיפורי דרך, תרבויות, יעדים מומלצים וחוויות מכל היבשות'
				/>
				<meta name='keywords' content='טיולים בעולם, בלוג טיולים, תרבויות, מסע, יעדים' />
			</Helmet>
			<Header
				eyebrow='בלוג טיולים אישי'
				heading={state.heading}
				paragraph={state.paragraph}
				scrollTo='destinations'>
				<a href='#newsletter' className='btn-default'>
					הצטרפו למסע
				</a>
				<a href='#destinations' className='btn-ghost'>
					ליעדים
				</a>
			</Header>
			<Destinations />
			<TravelStrip />
			<LatestStories />
			<Services />
			<Reviews />
			<GalleryComponent />
			<MoreWaysPromo />
			<Newsletter />
			<Footer />
		</>
	);
};

export default Home;