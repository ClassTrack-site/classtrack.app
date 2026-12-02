import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';
import * as SystemUI from 'expo-system-ui';
import {
  secureStorage,
  type ThemePreference,
} from '@/shared/services/storage/secureStorage';
import { getThemeColors, type ThemeColors } from '@/theme';

export interface ThemeContextValue {
  preference: ThemePreference;
  scheme: 'light' | 'dark';
  isDark: boolean;
  colors: ThemeColors;
  setPreference: (next: ThemePreference) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>('system');
  // En Web SSR el servidor siempre renderiza en modo claro; diferimos el ajuste
  // del sistema hasta completar la hidratación para evitar mismatch HTML/cliente.
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== 'web');

  useEffect(() => {
    let active = true;
    void secureStorage
      .getThemePreference()
      .then((saved) => {
        if (!active) return;
        setPreferenceState(saved);
        setHasHydrated(true);
      })
      .catch(() => {
        if (active) setHasHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const effectiveSystem: 'light' | 'dark' =
    hasHydrated && systemScheme === 'dark' ? 'dark' : 'light';

  const scheme: 'light' | 'dark' = !hasHydrated
    ? 'light'
    : preference === 'system'
      ? effectiveSystem
      : preference;

  const colors = useMemo(() => getThemeColors(scheme), [scheme]);

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.background).catch(() => undefined);
  }, [colors.background]);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    void secureStorage.setThemePreference(next);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      scheme,
      isDark: scheme === 'dark',
      colors,
      setPreference,
    }),
    [preference, scheme, colors, setPreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
