import { animProps } from '../../utils/anim';
import TransitionLink from '../TransitionLink';

const ShowFooterLinks = ({ links, columns }) => (
	<ul className={`footer__ul ${columns ? 'footer__ul--cols' : ''}`}>
		{links.map((link, index) => (
			<li key={link.id} {...animProps(index, 'list', { perRow: 12, step: 60 })}>
				<TransitionLink to={link.route ?? `/details/${link.id}`} className='footer__link'>
					{link.name}
				</TransitionLink>
			</li>
		))}
	</ul>
);
export default ShowFooterLinks;
