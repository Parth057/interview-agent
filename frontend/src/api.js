import axios from 'axios';

// Local development defaults to FastAPI on port 8000. For a shared demo,
// set VITE_API_URL to the public backend tunnel URL before starting Vite.
const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
// Vercel environment variables are sometimes entered as a Railway hostname
// without a scheme. Axios treats that as a relative path, so make production
// API hosts absolute before creating the client.
const apiBaseUrl = (
  /^https?:\/\//i.test(configuredApiUrl)
    ? configuredApiUrl
    : `https://${configuredApiUrl}`
).replace(/\/$/, '');

export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
});

export { apiBaseUrl };
