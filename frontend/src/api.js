import axios from 'axios';

// Local development uses FastAPI on port 8000. Production uses the Railway
// API unless a deployment provides its own VITE_API_URL.
const configuredApiUrl = import.meta.env.VITE_API_URL || (
  import.meta.env.PROD
    ? 'https://interview-agent-production-709d9692.up.railway.app'
    : 'http://localhost:8000'
);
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
