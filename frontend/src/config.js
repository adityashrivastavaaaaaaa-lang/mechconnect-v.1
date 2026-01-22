// In Production, backend serves frontend, so API is at relative path ""
// In Development, we hit localhost:5001 separately
export const API_URL = import.meta.env.PROD ? '' : 'http://localhost:5001';
