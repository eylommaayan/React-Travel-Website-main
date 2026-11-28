import { useState } from 'react';
import { BsSend, BsCheckCircleFill } from 'react-icons/bs';

const EMPTY = { name: '', email: '', message: '' };

// Front-end only: there is no server yet, so the form shows a thank-you state
const ContactForm = () => {
	const [state, setState] = useState(EMPTY);
	const [sent, setSent] = useState(false);
	const update = (field) => (e) => setState({ ...state, [field]: e.target.value });

	const submitContact = (e) => {
		e.preventDefault();
		setSent(true);
		setState(EMPTY);
	};

	if (sent) {
		return (
			<div className='form-card form-card--done'>
				<BsCheckCircleFill className='form-card__done-icon' />
				<h3>תודה! ההודעה התקבלה</h3>
				<p className='muted'>אחזור אליך בהקדם — בדרך כלל תוך כמה ימים.</p>
				<button type='button' className='btn-dark-sm' onClick={() => setSent(false)}>
					לשליחת הודעה נוספת
				</button>
			</div>
		);
	}

	return (
		<form className='form-card' onSubmit={submitContact}>
			<h3 className='form-card__title'>טופס יצירת קשר</h3>
			<div className='group'>
				<input type='text' className='group__control' placeholder='השם שלך' required value={state.name} onChange={update('name')} />
			</div>
			<div className='group'>
				<input type='email' className='group__control' placeholder='האימייל שלך' required value={state.email} onChange={update('email')} />
			</div>
			<div className='group'>
				<textarea
					rows='6'
					className='group__textarea'
					placeholder='על מה בא לך לדבר? שאלה על יעד, מסלול או סתם שלום'
					required
					value={state.message}
					onChange={update('message')}></textarea>
			</div>
			<button type='submit' className='btn-default form-card__submit'>
				שליחת הודעה <BsSend />
			</button>
		</form>
	);
};
export default ContactForm;
