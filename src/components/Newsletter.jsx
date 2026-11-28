import { useState } from 'react';
import { BsEnvelopePaper, BsCheckCircleFill } from 'react-icons/bs';

// Replaces the old register/login modal. Front-end only for now: connect it to
// a mailing service (Mailchimp, Buttondown, ConvertKit...) to collect emails.
const Newsletter = () => {
	const [email, setEmail] = useState('');
	const [done, setDone] = useState(false);

	const submit = (e) => {
		e.preventDefault();
		setDone(true);
	};

	return (
		<section className='newsletter section' id='newsletter'>
			<div className='container'>
				<div className='newsletter__card' data-anim='zoom-in'>
					<div className='newsletter__glow' aria-hidden='true'></div>
					<span className='newsletter__icon anim-float'>
						<BsEnvelopePaper />
					</span>
					<h2 className='newsletter__title'>הצטרפו למסע</h2>
					<p className='newsletter__text'>
						פעם בחודש: סיפור חדש מהדרך, יומן תמונות וטיפים שלא מגיעים לבלוג. בלי ספאם — מבטיח.
					</p>
					{done ? (
						<p className='newsletter__done' role='status'>
							<BsCheckCircleFill /> נרשמת בהצלחה! נתראה בתיבת הדואר
						</p>
					) : (
						<form className='newsletter__form' onSubmit={submit}>
							<input
								type='email'
								required
								placeholder='כתובת האימייל שלך'
								aria-label='כתובת אימייל'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
							<button type='submit' className='btn-white'>
								להרשמה
							</button>
						</form>
					)}
				</div>
			</div>
		</section>
	);
};
export default Newsletter;
