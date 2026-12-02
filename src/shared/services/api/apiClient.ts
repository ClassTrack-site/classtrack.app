import { create, type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { env } from '@/config/env';
import type { LoginResponseDto } from '@/shared/types/auth.types';
import { secureStorage } from '../storage/secureStorage';

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

type SessionExpiredListener = () => void;

let onSessionExpired: SessionExpiredListener | null = null;
let refreshInFlight: Promise<string | null> | null = null;

export function setOnSessionExpired(listener: SessionExpiredListener | null): void {
  onSessionExpired = listener;
}

export const apiClient = create({
  baseURL: env.apiUrl,
  headers: {
    'Content-Type': 'application/json',
    'x-client-type': 'mobile',
  },
  timeout: 20000,
});

const refreshHttpClient = create({
  baseURL: env.apiUrl,
  headers: {
    'Content-Type': 'application/json',
    'x-client-type': 'mobile',
  },
  timeout: 15000,
});

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const [{ accessToken }, overrideSlug] = await Promise.all([
      secureStorage.getTokens(),
      secureStorage.getOverrideSchoolSlug(),
    ]);

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    if (overrideSlug && config.headers) {
      config.headers['x-school-slug'] = overrideSlug;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

async function runSingleRefresh(): Promise<string | null> {
  const { refreshToken } = await secureStorage.getTokens();
  if (!refreshToken) return null;

  const response = await refreshHttpClient.post<LoginResponseDto>('/auth/mobile/refresh', {
    refreshToken,
  });

  const nextAccess = response.data.accessToken;
  const nextRefresh = response.data.refreshToken;
  if (!nextAccess) return null;

  await secureStorage.updateTokens(nextAccess, nextRefresh);
  return nextAccess;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const requestUrl = originalRequest?.url || '';
    const isLoginRequest =
      requestUrl.includes('/auth/mobile/login') || requestUrl.includes('/auth/login');
    const isAuthEndpoint =
      isLoginRequest ||
      requestUrl.includes('/auth/mobile/refresh') ||
      requestUrl.includes('/auth/refresh') ||
      requestUrl.includes('/auth/logout');

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      originalRequest._retry = true;
      try {
        if (!refreshInFlight) {
          refreshInFlight = runSingleRefresh().finally(() => {
            refreshInFlight = null;
          });
        }
        const nextAccessToken = await refreshInFlight;
        if (nextAccessToken) {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${nextAccessToken}`;
          }
          return apiClient(originalRequest);
        }
      } catch {
        // Refresh fallido: limpiar sesión abajo
      }
    }

    if (error.response?.status === 401 && !isLoginRequest) {
      await secureStorage.clearSession();
      onSessionExpired?.();
    }

    return Promise.reject(error);
  },
);
