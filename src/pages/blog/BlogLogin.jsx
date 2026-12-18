import { useContext, useState } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Helmet } from 'react-helmet-async';
import AuthContext from '../../context/AuthContext';
import { login } from '../../utils/blogApi';

const BlogLogin = () => {
	const { user, setUser } = useContext(AuthContext);
	const { state } = useLocation();
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [busy, setBusy] = useState(false);

	if (user) return <Navigate to={state?.from ?? '/blog'} replace />;

	const submit = async (e) => {
		e.preventDefault();
		setError('');
		setBusy(true);
		try {
			setUser(await login({ username, password }));
		} catch (err) {
			setError(err.message);
			setBusy(false);
		}
	};

	return (
		<section className='post'>
			<Helmet>
				<title>כניסת מנהל | יומן מסע</title>
			</Helmet>
			<div className='container post__inner post__inner--narrow'>
				<h1 className='post__title post__title--form'>כניסת מנהל</h1>
				<form className='form-card' onSubmit={submit}>
					<div className='group'>
						<label htmlFor='login-name' className='group__label'>שם משתמש</label>
						<input id='login-name' type='text' className='group__control' autoComplete='username' minLength={3} maxLength={30} required value={username} onChange={(e) => setUsername(e.target.value)} />
					</div>
					<div className='group'>
						<label htmlFor='login-password' className='group__label'>סיסמה</label>
						<input id='login-password' type='password' className='group__control' autoComplete='current-password' minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
					</div>
					{error && <p className='form-error' role='alert'>{error}</p>}
					<button type='submit' className='btn-default form-card__submit' disabled={busy}>
						התחברות
					</button>
				</form>
			</div>
		</section>
	);
};
export default BlogLogin;
