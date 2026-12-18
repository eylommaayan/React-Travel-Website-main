import { useState } from 'react';

const PostForm = ({ initial, onSave, submitLabel }) => {
	const [values, setValues] = useState({
		title: initial?.title ?? '',
		description: initial?.description ?? '',
		image: initial?.image ?? '',
	});
	const [error, setError] = useState('');
	const [saving, setSaving] = useState(false);
	const update = (field) => (e) => setValues({ ...values, [field]: e.target.value });

	const submit = async (e) => {
		e.preventDefault();
		setError('');
		setSaving(true);
		try {
			await onSave(values);
		} catch (err) {
			setError(err.message);
			setSaving(false);
		}
	};

	return (
		<form className='form-card' onSubmit={submit}>
			<div className='group'>
				<label htmlFor='post-title' className='group__label'>כותרת</label>
				<input id='post-title' type='text' className='group__control' required value={values.title} onChange={update('title')} />
			</div>
			<div className='group'>
				<label htmlFor='post-image' className='group__label'>קישור לתמונה (לא חובה)</label>
				<input id='post-image' type='url' dir='ltr' className='group__control' placeholder='https://' value={values.image} onChange={update('image')} />
			</div>
			<div className='group'>
				<label htmlFor='post-body' className='group__label'>תוכן הפוסט</label>
				<textarea id='post-body' rows='14' className='group__textarea' required value={values.description} onChange={update('description')}></textarea>
			</div>
			{error && <p className='form-error' role='alert'>{error}</p>}
			<button type='submit' className='btn-default form-card__submit' disabled={saving}>
				{saving ? 'שומר…' : submitLabel}
			</button>
		</form>
	);
};
export default PostForm;
