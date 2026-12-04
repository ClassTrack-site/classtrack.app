const DEFAULT_API_URL = 'https://classtrack-api-wkyg.onrender.com';
const rawApiUrl = process.env.EXPO_PUBLIC_API_URL;
const trimmedApiUrl = typeof rawApiUrl === 'string' ? rawApiUrl.trim().replace(/\/+$/, '') : '';

export const env = {
  apiUrl: /^https?:\/\//i.test(trimmedApiUrl) ? trimmedApiUrl : DEFAULT_API_URL,
} as const;
