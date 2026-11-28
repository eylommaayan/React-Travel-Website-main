import { BsArrowUpLeft, BsPalette, BsPhone, BsLightningCharge, BsHeadset, BsCodeSlash } from 'react-icons/bs';

export const MORE_WAYS_URL = 'https://more-ways.co.il';

const FEATURES = [
	{ icon: <BsPalette />, label: 'עיצוב מותאם אישית' },
	{ icon: <BsPhone />, label: 'מושלם בכל מסך' },
	{ icon: <BsLightningCharge />, label: 'מהיר ומודרני' },
	{ icon: <BsHeadset />, label: 'ליווי ותמיכה' },
];

const ExternalLink = ({ className, children }) => (
	<a href={MORE_WAYS_URL} target='_blank' rel='noopener' className={className}>
		{children}
	</a>
);

/**
 * Promotion for More-Ways (web development).
 * variant="banner" — large section with a browser mock-up (home page)
 * variant="strip"  — compact call-to-action (inner pages)
 */
const MoreWaysPromo = ({ variant = 'banner' }) => {
	if (variant === 'strip') {
		return (
			<section className='promo-strip'>
				<div className='container'>
					<div className='promo-strip__inner' data-anim='fade-up'>
						<span className='promo-strip__icon anim-pulse'>
							<BsCodeSlash />
						</span>
						<div className='promo-strip__text'>
							<strong>רוצים אתר כזה לעסק שלכם?</strong>
							<span>האתר נבנה על ידי More-Ways — עיצוב ופיתוח אתרים מודרניים לעסקים.</span>
						</div>
						<ExternalLink className='btn-default promo-strip__btn'>
							לאתר More-Ways <BsArrowUpLeft />
						</ExternalLink>
					</div>
				</div>
			</section>
		);
	}

	return (
		<section className='promo section' aria-label='פרסומת: More-Ways פיתוח אתרים'>
			<div className='container'>
				<div className='promo__card'>
					<div className='promo__content'>
						<span className='promo__badge' data-anim='fade-down'>
							<BsCodeSlash /> נבנה על ידי More-Ways
						</span>
						<h2 className='promo__title' data-anim='reveal-left'>
							אהבתם את האתר? <span className='text-gradient'>גם לעסק שלכם</span> מגיע אתר כזה
						</h2>
						<p className='promo__text' data-anim='fade-up' style={{ '--delay': '120ms' }}>
							More-Ways מתמחים בעיצוב ובפיתוח אתרים מודרניים לעסקים — מהרעיון הראשון ועד עלייה לאוויר.
							האתר שאתם גולשים בו עכשיו הוא דוגמה למה שאפשר לבנות: עיצוב נקי, אנימציות, מצב כהה והתאמה
							מלאה לכל מסך.
						</p>
						<ul className='promo__features'>
							{FEATURES.map((f, i) => (
								<li key={f.label} data-anim='zoom-in' style={{ '--delay': `${200 + i * 90}ms` }}>
									<span>{f.icon}</span>
									{f.label}
								</li>
							))}
						</ul>
						<div className='promo__actions' data-anim='fade-up' style={{ '--delay': '400ms' }}>
							<ExternalLink className='btn-default'>
								לבניית אתר לעסק <BsArrowUpLeft />
							</ExternalLink>
							<ExternalLink className='promo__link hover-underline'>more-ways.co.il</ExternalLink>
						</div>
					</div>

					{/* Decorative browser mock-up — pure CSS */}
					<div className='promo__visual' aria-hidden='true' data-anim='fade-right'>
						<div className='mock anim-float' style={{ '--duration': '6s' }}>
							<div className='mock__bar'>
								<i></i>
								<i></i>
								<i></i>
								<span>more-ways.co.il</span>
							</div>
							<div className='mock__body'>
								<div className='mock__hero'>
									<b></b>
									<b></b>
									<em></em>
								</div>
								<div className='mock__grid'>
									<span></span>
									<span></span>
									<span></span>
								</div>
								<div className='mock__lines'>
									<b></b>
									<b></b>
								</div>
							</div>
						</div>
						<div className='mock-phone anim-float' style={{ '--duration': '5s', animationDelay: '-2s' }}>
							<div className='mock-phone__screen'>
								<b></b>
								<span></span>
								<span></span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
export default MoreWaysPromo;
