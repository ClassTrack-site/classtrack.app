const DEFAULT_API_URL = 'Local';
const rawApiUrl = process.env.EXPO_PUBLIC_API_URL;

export const env = {
  apiUrl:
    typeof rawApiUrl === 'string' && rawApiUrl.trim().length > 0
      ? rawApiUrl.trim().replace(/\/+$/, '')
      : DEFAULT_API_URL,
} as const;
