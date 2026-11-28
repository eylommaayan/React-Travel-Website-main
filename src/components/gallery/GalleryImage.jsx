import { useContext } from 'react';
import { BsArrowsFullscreen } from 'react-icons/bs';
import GalleryContext from '../../context/GalleryContext';
import { OPEN_LIGHTBOX } from '../../context/types/GalleryTypes';
import { animProps } from '../../utils/anim';

const GalleryImage = ({ glr, index = 0 }) => {
	const { dispatch } = useContext(GalleryContext);
	return (
		<button
			type='button'
			className='masonry__item'
			onClick={() => dispatch({ type: OPEN_LIGHTBOX, payload: glr })}
			aria-label={`הגדלת תמונה: ${glr.name}`}
			{...animProps(index, 'photos', { perRow: 4, step: 90 })}>
			<img src={glr.image} alt={glr.name} loading='lazy' />
			<span className='masonry__caption'>
				{glr.name}
				<BsArrowsFullscreen />
			</span>
		</button>
	);
};
export default GalleryImage;
