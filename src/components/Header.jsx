// Page hero. size: 'full' (home, 404), 'medium' (destination), 'small' (inner pages)
// transitionName: shared view-transition-name so a card image can morph into it
const Header = ({ heading, paragraph, children, image, eyebrow, size = 'full', transitionName, scrollTo }) => {
	return (
		<section className={`hero hero--${size}`}>
			<div
				className='hero__media'
				style={transitionName ? { viewTransitionName: transitionName } : undefined}>
				{image ? (
					<img src={image} alt='' className='anim-ken-burns' />
				) : (
					<video
						src='/assets/videos/header.mp4'
						autoPlay
						loop
						muted
						playsInline
						poster='/assets/images/screen.png'></video>
				)}
			</div>
			<div className='hero__overlay'></div>
			<div className='container hero__content'>
				{eyebrow && <span className='hero__eyebrow'>{eyebrow}</span>}
				<h1 className='hero__title'>{heading}</h1>
				{paragraph && <p className='hero__text'>{paragraph}</p>}
				{children && <div className='hero__actions'>{children}</div>}
			</div>
			{scrollTo && (
				<a href={`#${scrollTo}`} className='hero__scroll' aria-label='גללו למטה'>
					<span></span>
				</a>
			)}
		</section>
	);
};
export default Header;
