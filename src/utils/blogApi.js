// Small client for the blog API (server/). Throws an Error with a Hebrew message.
const request = async (method, path, body) => {
	let res;
	try {
		res = await fetch(`/api${path}`, {
			method,
			headers: body ? { 'Content-Type': 'application/json' } : undefined,
			body: body && JSON.stringify(body),
		});
	} catch {
		throw new Error('אין חיבור לשרת, בדקו את הרשת ונסו שוב');
	}
	if (res.status === 204) return null;
	const data = await res.json().catch(() => null);
	if (!res.ok || !data) {
		const error = new Error(data?.message ?? 'הבלוג לא זמין כרגע, נסו שוב בעוד כמה רגעים');
		error.status = res.status;
		throw error;
	}
	return data;
};

export const getPosts = () => request('GET', '/blogs');
export const getPost = (id) => request('GET', `/blogs/${id}`);
export const createPost = (post) => request('POST', '/blogs', post).then((d) => d.blog);
export const updatePost = (id, post) => request('PUT', `/blogs/${id}`, post);
export const deletePost = (id) => request('DELETE', `/blogs/${id}`);

export const getMe = () => request('GET', '/auth/me').then((d) => d.user);
export const login = (credentials) => request('POST', '/auth/login', credentials).then((d) => d.user);
export const logout = () => request('POST', '/auth/logout');
