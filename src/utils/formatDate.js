export const formatDate = (date) =>
	new Date(date).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });
