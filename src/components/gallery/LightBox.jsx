import { useContext, useEffect } from 'react';
import { BsX } from 'react-icons/bs';
import GalleryContext from '../../context/GalleryContext';
import { CLOSE_LIGHTBOX } from '../../context/types/GalleryTypes';

const LightBox = () => {
	const {
		galleryStore: { currentLightBox },
		dispatch,
	} = useContext(GalleryContext);
	const close = () => dispatch({ type: CLOSE_LIGHTBOX });

	useEffect(() => {
		const onKey = (e) => e.key === 'Escape' && close();
		window.addEventListener('keydown', onKey);
		document.body.style.overflow = 'hidden';
		return () => {
			window.removeEventListener('keydown', onKey);
			document.body.style.overflow = '';
		};
	}, []);

	return (
		<div className='lightbox' onClick={(e) => e.target === e.currentTarget && close()} role='dialog' aria-modal='true'>
			<button type='button' className='icon-btn lightbox__close' onClick={close} aria-label='סגירה'>
				<BsX />
			</button>
			<figure className='lightbox__figure'>
				<img src={currentLightBox.image} alt={currentLightBox.name} />
				<figcaption>{currentLightBox.name}</figcaption>
			</figure>
		</div>
	);
};
export default LightBox;
