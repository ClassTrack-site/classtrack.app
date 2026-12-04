import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';
import Constants from 'expo-constants';
import * as Updates from 'expo-updates';

export type AppUpdateStatus =
  | 'idle'
  | 'checking'
  | 'downloading'
  | 'ready'
  | 'up_to_date'
  | 'unsupported'
  | 'error';

const AUTO_CHECK_INTERVAL_MS = 15 * 60 * 1000;

export function useAppUpdates(autoCheck = false) {
  const canCheck = Platform.OS !== 'web' && !__DEV__ && Updates.isEnabled;
  const currentVersion = Constants.expoConfig?.version ?? '1.0.0';
  const channel = Updates.channel ?? (canCheck ? 'default' : 'local');
  const shortUpdateId = Updates.updateId ? Updates.updateId.slice(0, 8) : null;

  const [status, setStatus] = useState<AppUpdateStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const lastCheckAtRef = useRef<number>(0);

  const checkForUpdate = useCallback(async () => {
    if (!canCheck) {
      setStatus('unsupported');
      setErrorMessage(null);
      return;
    }
    try {
      setErrorMessage(null);
      setStatus('checking');
      lastCheckAtRef.current = Date.now();
      const check = await Updates.checkForUpdateAsync();
      if (!check.isAvailable) {
        setStatus('up_to_date');
        return;
      }

      setStatus('downloading');
      const fetched = await Updates.fetchUpdateAsync();
      setIsDismissed(false);
      setStatus(fetched.isNew ? 'ready' : 'up_to_date');
    } catch {
      setStatus('error');
      setErrorMessage('No se pudo verificar si hay actualizaciones.');
    }
  }, [canCheck]);

  const applyUpdate = useCallback(async () => {
    if (!canCheck) return;
    try {
      await Updates.reloadAsync();
    } catch {
      setStatus('error');
      setErrorMessage('No se pudo reiniciar para aplicar la actualización.');
    }
  }, [canCheck]);

  useEffect(() => {
    if (!autoCheck || !canCheck) return;
    const timer = setTimeout(() => {
      void checkForUpdate();
    }, 1200);

    const sub = AppState.addEventListener('change', (nextState) => {
      if (
        nextState === 'active' &&
        Date.now() - lastCheckAtRef.current > AUTO_CHECK_INTERVAL_MS
      ) {
        void checkForUpdate();
      }
    });

    return () => {
      clearTimeout(timer);
      sub.remove();
    };
  }, [autoCheck, canCheck, checkForUpdate]);

  return {
    canCheck,
    currentVersion,
    channel,
    shortUpdateId,
    status,
    errorMessage,
    isDismissed,
    dismissBanner: () => setIsDismissed(true),
    checkForUpdate,
    applyUpdate,
  };
}
