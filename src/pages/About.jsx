import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageContainer from '../components/pages-parts/PageContainer';
import AboutImage from '../components/pages-parts/AboutImage';

const About = () => {
	const [state] = useState({
		eyebrow: 'אודות',
		heroImage: '/assets/destinations/switzerlandBig.jpg',
		heading: 'אודות המסע שלי',
		pageHeading: 'כבר כמה שנים על הדרכים: מדינות, תרבויות וסיפורים מכל קצוות תבל',
		message:
			'הכל התחיל מכרטיס טיסה אחד וסקרנות אינסופית להכיר את העולם מקרוב. במהלך השנים האחרונות ביקרתי בעשרות מדינות, חציתי נופים פראיים, טעמתי מאכלים מקומיים בשווקים סואנים ולמדתי מקרוב על מסורות ותרבויות שונות. האתר הזה נוצר כבית לכל החוויות, התמונות וההמלצות שאספתי בדרך – כדי לתת לכם השראה לצאת, לחקור ולגלות את העולם בקצב שלכם.',
	});


	return (
		<>
			<Helmet>
				<title>אודות | יומן מסע בעולם</title>
				<meta
					name='description'
					content='הסיפור שמאחורי המסע – שנים של טיולים בעולם, מפגשים עם תרבויות שונות וגילוי יעדים חדשים'
				/>
			</Helmet>
			<PageContainer data={state}>
				<AboutImage />
			</PageContainer>
		</>
	);
};

export default About;