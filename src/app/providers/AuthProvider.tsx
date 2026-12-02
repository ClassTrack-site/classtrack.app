import React, { createContext, useCallback, useEffect, useState } from 'react';
import { authService } from '@/features/auth/services/auth.service';
import { setOnSessionExpired } from '@/shared/services/api/apiClient';
import {
  isBiometricHardwareReady,
  promptBiometricUnlock,
} from '@/shared/services/biometrics/biometricAuth';
import { secureStorage } from '@/shared/services/storage/secureStorage';
import type {
  LoginRequestDto,
  UserIdentity,
  UserSchoolProfile,
} from '@/shared/types/auth.types';

export interface AuthContextValue {
  user: UserIdentity | null;
  activeProfile: UserSchoolProfile | null;
  availableProfiles: UserSchoolProfile[];
  isAuthenticated: boolean;
  isLoading: boolean;
  isBiometricSupported: boolean;
  isBiometricEnabled: boolean;
  isBiometricLocked: boolean;
  login: (credentials: LoginRequestDto) => Promise<void>;
  logout: () => Promise<void>;
  switchProfile: (schoolSlug: string) => Promise<void>;
  toggleBiometric: (enabled: boolean) => Promise<boolean>;
  unlockWithBiometrics: () => Promise<boolean>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserIdentity | null>(null);
  const [activeProfile, setActiveProfile] = useState<UserSchoolProfile | null>(null);
  const [availableProfiles, setAvailableProfiles] = useState<UserSchoolProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [isBiometricLocked, setIsBiometricLocked] = useState(false);

  const resetLocalState = useCallback(() => {
    setUser(null);
    setActiveProfile(null);
    setAvailableProfiles([]);
    setIsBiometricLocked(false);
  }, []);

  useEffect(() => {
    setOnSessionExpired(() => {
      resetLocalState();
    });
    return () => setOnSessionExpired(null);
  }, [resetLocalState]);

  useEffect(() => {
    let mounted = true;
    async function bootstrap() {
      try {
        const [session, bioReady, bioEnabled] = await Promise.all([
          secureStorage.loadSession(),
          isBiometricHardwareReady(),
          secureStorage.isBiometricEnabled(),
        ]);

        if (!mounted) return;
        setIsBiometricSupported(bioReady);
        setIsBiometricEnabled(bioReady && bioEnabled);

        if (session) {
          setUser(session.user);
          setActiveProfile(session.activeProfile);
          setAvailableProfiles(session.availableProfiles);
          if (bioReady && bioEnabled) {
            setIsBiometricLocked(true);
          }
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    void bootstrap();
    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(async (credentials: LoginRequestDto) => {
    const data = await authService.login(credentials);
    if (!data.accessToken || !data.refreshToken) {
      throw new Error(
        'La API aún no devuelve tokens Bearer para clientes móviles. Verifica la Fase 0 en classtrack.api.',
      );
    }

    await secureStorage.saveSession({
      user: data.user,
      activeProfile: data.activeProfile,
      availableProfiles: data.availableProfiles,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      overrideSchoolSlug: data.activeProfile?.schoolSlug ?? null,
    });

    setUser(data.user);
    setActiveProfile(data.activeProfile);
    setAvailableProfiles(data.availableProfiles);
    setIsBiometricLocked(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      const { refreshToken } = await secureStorage.getTokens();
      await authService.logout(refreshToken);
    } catch {
      // Cerrar sesión local aunque falle la red
    } finally {
      await secureStorage.clearSession();
      resetLocalState();
    }
  }, [resetLocalState]);

  const switchProfile = useCallback(
    async (schoolSlug: string) => {
      const next = availableProfiles.find((p) => p.schoolSlug === schoolSlug);
      if (!next) return;
      await secureStorage.setActiveProfile(next);
      setActiveProfile(next);
    },
    [availableProfiles],
  );

  const toggleBiometric = useCallback(
    async (enabled: boolean): Promise<boolean> => {
      if (enabled) {
        if (!isBiometricSupported) return false;
        const verified = await promptBiometricUnlock();
        if (!verified) return false;
      }
      await secureStorage.setBiometricEnabled(enabled);
      setIsBiometricEnabled(enabled);
      return true;
    },
    [isBiometricSupported],
  );

  const unlockWithBiometrics = useCallback(async (): Promise<boolean> => {
    const ok = await promptBiometricUnlock();
    if (ok) {
      setIsBiometricLocked(false);
    }
    return ok;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        activeProfile,
        availableProfiles,
        isAuthenticated: Boolean(user),
        isLoading,
        isBiometricSupported,
        isBiometricEnabled,
        isBiometricLocked,
        login,
        logout,
        switchProfile,
        toggleBiometric,
        unlockWithBiometrics,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
