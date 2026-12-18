import { useContext } from 'react';
import DestinationsContext from '../../context/DestinationsContext';
import ShowFooterLinks from './ShowFooterLinks';

const PAGES = [
	{ id: 1, name: 'דף הבית', route: '/' },
	{ id: 4, name: 'בלוג', route: '/blog' },
	{ id: 2, name: 'אודות', route: '/about' },
	{ id: 3, name: 'צור קשר', route: '/contact' },
];

const FooterLinks = () => {
	const {
		destinationsData: { destinations },
	} = useContext(DestinationsContext);

	return (
		<div className='footer__links'>
			<div>
				<h3 className='footer__heading'>עמודים</h3>
				<ShowFooterLinks links={PAGES} />
			</div>
			<div>
				<h3 className='footer__heading'>יעדים</h3>
				<ShowFooterLinks links={destinations} columns />
			</div>
		</div>
	);
};
export default FooterLinks;
