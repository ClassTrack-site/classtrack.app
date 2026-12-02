import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { PersistedSession, UserIdentity, UserSchoolProfile } from '@/shared/types/auth.types';

const KEYS = {
  accessToken: 'classtrack_access_token',
  refreshToken: 'classtrack_refresh_token',
  user: 'classtrack_user',
  activeProfile: 'classtrack_profile',
  availableProfiles: 'classtrack_profiles',
  overrideSlug: 'classtrack_override_slug',
  biometricEnabled: 'classtrack_biometric_enabled',
  themePreference: 'classtrack_theme_preference',
} as const;

export type ThemePreference = 'system' | 'light' | 'dark';

const memoryFallback = new Map<string, string>();

async function setRaw(key: string, value: string): Promise<void> {
  if (Platform.OS === 'web') {
    memoryFallback.set(key, value);
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, value);
    }
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function getRaw(key: string): Promise<string | null> {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      return window.sessionStorage.getItem(key) ?? memoryFallback.get(key) ?? null;
    }
    return memoryFallback.get(key) ?? null;
  }
  return SecureStore.getItemAsync(key);
}

async function removeRaw(key: string): Promise<void> {
  if (Platform.OS === 'web') {
    memoryFallback.delete(key);
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(key);
    }
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

function safeParseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export const secureStorage = {
  async saveSession(session: PersistedSession): Promise<void> {
    await Promise.all([
      setRaw(KEYS.accessToken, session.accessToken),
      setRaw(KEYS.refreshToken, session.refreshToken),
      setRaw(KEYS.user, JSON.stringify(session.user)),
      session.activeProfile
        ? setRaw(KEYS.activeProfile, JSON.stringify(session.activeProfile))
        : removeRaw(KEYS.activeProfile),
      setRaw(KEYS.availableProfiles, JSON.stringify(session.availableProfiles)),
      session.overrideSchoolSlug
        ? setRaw(KEYS.overrideSlug, session.overrideSchoolSlug)
        : removeRaw(KEYS.overrideSlug),
    ]);
  },

  async loadSession(): Promise<PersistedSession | null> {
    const [accessToken, refreshToken, userRaw, profileRaw, profilesRaw, overrideSlug] =
      await Promise.all([
        getRaw(KEYS.accessToken),
        getRaw(KEYS.refreshToken),
        getRaw(KEYS.user),
        getRaw(KEYS.activeProfile),
        getRaw(KEYS.availableProfiles),
        getRaw(KEYS.overrideSlug),
      ]);

    const user = safeParseJson<UserIdentity>(userRaw);
    if (!accessToken || !refreshToken || !user) return null;

    return {
      user,
      activeProfile: safeParseJson<UserSchoolProfile>(profileRaw),
      availableProfiles: safeParseJson<UserSchoolProfile[]>(profilesRaw) ?? [],
      accessToken,
      refreshToken,
      overrideSchoolSlug: overrideSlug,
    };
  },

  async getTokens(): Promise<{ accessToken: string | null; refreshToken: string | null }> {
    const [accessToken, refreshToken] = await Promise.all([
      getRaw(KEYS.accessToken),
      getRaw(KEYS.refreshToken),
    ]);
    return { accessToken, refreshToken };
  },

  async updateTokens(accessToken: string, refreshToken?: string): Promise<void> {
    await setRaw(KEYS.accessToken, accessToken);
    if (refreshToken) {
      await setRaw(KEYS.refreshToken, refreshToken);
    }
  },

  async setActiveProfile(profile: UserSchoolProfile): Promise<void> {
    await Promise.all([
      setRaw(KEYS.activeProfile, JSON.stringify(profile)),
      setRaw(KEYS.overrideSlug, profile.schoolSlug),
    ]);
  },

  async getOverrideSchoolSlug(): Promise<string | null> {
    return getRaw(KEYS.overrideSlug);
  },

  async setBiometricEnabled(enabled: boolean): Promise<void> {
    await setRaw(KEYS.biometricEnabled, enabled ? 'true' : 'false');
  },

  async isBiometricEnabled(): Promise<boolean> {
    return (await getRaw(KEYS.biometricEnabled)) === 'true';
  },

  async setThemePreference(pref: ThemePreference): Promise<void> {
    await setRaw(KEYS.themePreference, pref);
  },

  async getThemePreference(): Promise<ThemePreference> {
    const raw = await getRaw(KEYS.themePreference);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
    return 'system';
  },

  async clearSession(): Promise<void> {
    await Promise.all([
      removeRaw(KEYS.accessToken),
      removeRaw(KEYS.refreshToken),
      removeRaw(KEYS.user),
      removeRaw(KEYS.activeProfile),
      removeRaw(KEYS.availableProfiles),
      removeRaw(KEYS.overrideSlug),
    ]);
  },
};
