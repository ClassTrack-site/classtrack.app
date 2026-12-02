import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Fingerprint } from 'lucide-react-native';
import { ClassTrackLogo } from '@/shared/components/brand/ClassTrackLogo';
import { Button, GlassSurface } from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { AuthScreenShell } from '../components/AuthScreenShell';

export const BiometricLockScreen: React.FC = () => {
  const { user, activeProfile, unlockWithBiometrics, logout } = useAuth();
  const { colors } = useTheme();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    void unlockWithBiometrics();
  }, [unlockWithBiometrics]);

  const handleRetry = async () => {
    setFailed(false);
    const ok = await unlockWithBiometrics();
    if (!ok) setFailed(true);
  };

  return (
    <AuthScreenShell bareContent>
      <View style={styles.container}>
        <View style={styles.centerBlock}>
          <ClassTrackLogo size={52} />

          <GlassSurface
            style={[styles.iconBox, { backgroundColor: colors.primarySoft }]}
          >
            <Fingerprint size={38} color={colors.primary} />
          </GlassSurface>

          <View style={styles.textGroup}>
            <Text style={[styles.greeting, { color: colors.textPrimary }]}>
              Hola, {user?.firstName || 'usuario'}
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {activeProfile
                ? `${activeProfile.schoolName} · Verifica tu identidad para continuar`
                : 'Verifica tu identidad para acceder a tu sesión'}
            </Text>
          </View>

          {failed ? (
            <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
              <Text style={[styles.errorText, { color: colors.danger }]}>
                No pudimos validar tu biometría. Intenta nuevamente o cierra sesión.
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.actions}>
          <Button onPress={() => void handleRetry()}>Desbloquear con biometría</Button>
          <Button variant="ghost" onPress={() => void logout()}>
            Cerrar sesión y usar contraseña
          </Button>
        </View>
      </View>
    </AuthScreenShell>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: spacing.xl,
    gap: spacing.xxl,
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  iconBox: {
    width: 82,
    height: 82,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textGroup: {
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
  },
  greeting: {
    fontSize: 23,
    fontWeight: '700',
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  errorBox: {
    padding: spacing.md,
    borderRadius: radii.md,
  },
  errorText: {
    fontSize: 13,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
  },
});
