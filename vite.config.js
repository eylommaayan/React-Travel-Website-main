import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Output goes to dist/ (Vite's default), which is what Vercel's Vite preset expects
const proxy = { '/api': 'http://localhost:5000' }; // local blog API (server/server.js)

export default defineConfig({
	plugins: [react()],
	server: { port: 3000, open: true, proxy },
	preview: { proxy },
});
