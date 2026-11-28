import { GiPaperPlane } from 'react-icons/gi';

// Text logo (Hebrew) — replaces the old English "Travel Friends" image
const Logo = ({ onClick }) => (
	<span className='logo' onClick={onClick} role={onClick ? 'link' : undefined}>
		<span className='logo__icon'>
			<GiPaperPlane />
		</span>
		<span className='logo__text'>יומן מסע</span>
	</span>
);
export default Logo;
