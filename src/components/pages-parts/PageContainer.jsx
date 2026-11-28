import { BsArrowRight } from 'react-icons/bs';
import TransitionLink from '../TransitionLink';
import Header from '../Header';
import Footer from '../footer/Footer';
import MoreWaysPromo from '../promo/MoreWaysPromo';

// Layout for About / Contact: compact hero + two-column content
const PageContainer = ({ data, children }) => {
	return (
		<>
			<Header size='small' eyebrow={data.eyebrow} heading={data.heading} image={data.heroImage} />
			<section className='page section'>
				<div className='container page__grid'>
					<div className='page__media' data-anim='fade-left'>
						{children}
					</div>
					<div className='page__info'>
						<h2 className='page__info__heading' data-anim='reveal-left'>
							{data.pageHeading}
						</h2>
						<p className='page__info__msg' data-anim='blur-in' style={{ '--delay': '150ms' }}>
							{data.message}
						</p>
						<div className='page__info__link' data-anim='bounce-in' style={{ '--delay': '300ms' }}>
							<TransitionLink to='/' className='btn-dark'>
								<BsArrowRight /> חזרה לדף הבית
							</TransitionLink>
						</div>
					</div>
				</div>
			</section>
			<MoreWaysPromo variant='strip' />
			<Footer />
		</>
	);
};
export default PageContainer;
