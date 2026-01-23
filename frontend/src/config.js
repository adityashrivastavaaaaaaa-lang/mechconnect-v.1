// Deployment Config
// If VITE_API_URL is set (Vercel), use it.
// If PROD and no generic URL, assume relative path (Render Monolith).
// Else Localhost.
export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5001');
