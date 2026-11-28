import { useContext } from 'react';
import GalleryContext from '../../context/GalleryContext';
import GalleryImage from './GalleryImage';
import LightBox from './LightBox';

const GalleryComponent = () => {
	const {
		galleryStore: { gallery, lightBoxStatus },
	} = useContext(GalleryContext);

	return (
		<>
			{lightBoxStatus && <LightBox />}
			<section className='gallery section'>
				<div className='container'>
					<span className='eyebrow'>גלריה</span>
					<h2 className='heading headingAnimation'>רגעים מהדרך</h2>
					<div className='masonry'>
						{gallery.map((glr, index) => (
							<GalleryImage key={glr.id} index={index} glr={glr} />
						))}
					</div>
				</div>
			</section>
		</>
	);
};
export default GalleryComponent;
