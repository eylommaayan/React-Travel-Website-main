const ServicesLeft = ({ heading, subHeading }) => {
	return (
		<div className='services__left'>
			<span className='eyebrow'>מה תמצאו כאן</span>
			<h2 className='services__left__heading' data-anim='fade-right'>
				{heading}
			</h2>
			<p className='services__left__paragraph' data-anim='fade-up' style={{ '--delay': '150ms' }}>
				{subHeading}
			</p>
		</div>
	);
};
export default ServicesLeft;
