import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageContainer from '../components/pages-parts/PageContainer';
import ContactForm from '../components/pages-parts/ContactForm';
const Contact = () => {
	const [state] = useState({
		eyebrow: 'בואו נדבר',
		heroImage: '/assets/destinations/thailandBig.jpg',
		heading: 'צור קשר',
		pageHeading: 'שאלה, רעיון לשיתוף פעולה או סתם שלום — אשמח לשמוע',
		message:
			'מתכננים טיול לאחד היעדים שכתבתי עליהם? יש לכם שאלה על מסלול, תקציב או פינה נסתרת? אני קורא כל הודעה ומשתדל לענות תוך כמה ימים — לפעמים מרכבת או מבית קפה במקום רחוק.',
	});
	return (
		<>
			<Helmet>
				<title>צור קשר | יומן מסע</title>
				<meta name='description' content='יצירת קשר עם יומן מסע' />
			</Helmet>
			<PageContainer data={state}>
				<ContactForm />
			</PageContainer>
		</>
	);
};
export default Contact;
