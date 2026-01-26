// Deployment Config
// Hardcoded to bypass Vercel environment variable caching issues
// For local development, change this to 'http://localhost:5001'
export const API_URL = import.meta.env.DEV
    ? 'http://localhost:5001'
    : 'https://mechconnect-v-1.onrender.com';
