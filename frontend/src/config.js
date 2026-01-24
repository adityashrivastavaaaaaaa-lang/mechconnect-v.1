// Deployment Config
// If VITE_API_URL is set (Vercel), use it.
// If PROD and no generic URL, assume relative path (Render Monolith).
// Else Localhost.
// If PROD, default to the live Render Backend URL.
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://mechconnect-v-1.onrender.com' : 'http://localhost:5001');
