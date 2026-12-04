import React, { useEffect } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Stack, useRouter, useSegments } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BiometricLockScreen } from '@/features/auth';
import { AppUpdateBanner, PageLoader } from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import { isTeacherRole } from '@/shared/types/auth.types';
import { AuthProvider } from './providers/AuthProvider';
import { ThemeProvider } from './providers/ThemeProvider';

function RootNavigator() {
  const { isAuthenticated, isLoading, isBiometricLocked, activeProfile } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading || isBiometricLocked) return;

    const firstSegment = segments[0];
    const inAuthGroup = firstSegment === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/login');
      return;
    }

    if (isAuthenticated && inAuthGroup) {
      if (activeProfile?.role === 'student') {
        router.replace('/(tabs)/student-schedule');
      } else if (isTeacherRole(activeProfile?.role)) {
        router.replace('/(tabs)/teacher-today');
      } else {
        router.replace('/(tabs)/profile');
      }
    }
  }, [isAuthenticated, isLoading, isBiometricLocked, activeProfile?.role, segments, router]);

  if (isLoading) {
    return <PageLoader fullScreen message="Cargando ClassTrack..." />;
  }

  if (isAuthenticated && isBiometricLocked) {
    return <BiometricLockScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="sessions/[id]/attendance" />
    </Stack>
  );
}

function ThemedAppShell() {
  const { scheme, colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
      <AppUpdateBanner />
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <ThemedAppShell />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
