import { BsInstagram, BsYoutube, BsTiktok, BsFacebook } from 'react-icons/bs';
import FooterIntro from './FooterIntro';
import FooterLinks from './FooterLinks';
import { MORE_WAYS_URL } from '../promo/MoreWaysPromo';

// Replace href='#' with your real profile links
const SOCIAL = [
	{ icon: <BsInstagram />, label: 'אינסטגרם', href: '#' },
	{ icon: <BsYoutube />, label: 'יוטיוב', href: '#' },
	{ icon: <BsTiktok />, label: 'טיקטוק', href: '#' },
	{ icon: <BsFacebook />, label: 'פייסבוק', href: '#' },
];

const Footer = () => {
	return (
		<footer className='footer'>
			<div className='container'>
				<div className='footer__grid'>
					<div>
						<FooterIntro />
						<div className='footer__social'>
							{SOCIAL.map((s) => (
								<a key={s.label} href={s.href} className='icon-btn' aria-label={s.label}>
									{s.icon}
								</a>
							))}
						</div>
					</div>
					<FooterLinks />
				</div>
				<div className='footer__bottom'>
					<p className='footer__credit'>
						&copy; {new Date().getFullYear()} כל הזכויות שמורות ל־
						<a href={MORE_WAYS_URL} target='_blank' rel='noopener'>
							More-Ways
						</a>
						{' '}· עיצוב ופיתוח אתרים
					</p>
					<p>נכתב בדרכים, באהבה ✈</p>
				</div>
			</div>
		</footer>
	);
};
export default Footer;
