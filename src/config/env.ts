const rawApiUrl = process.env.EXPO_PUBLIC_API_URL;

export const env = {
  apiUrl:
    typeof rawApiUrl === 'string' && rawApiUrl.trim().length > 0
      ? rawApiUrl.trim().replace(/\/+$/, '')
      : 'http://localhost:3000',
} as const;
