import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { KeyRound, Lock } from 'lucide-react-native';
import { Button, Input } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { AuthScreenShell } from '../components/AuthScreenShell';
import { useActivateAccount } from '../hooks/useActivateAccount';

export const ActivateAccountScreen: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ token?: string }>();
  const {
    token,
    setToken,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    isSubmitting,
    error,
    successMsg,
    handleSubmit,
  } = useActivateAccount(typeof params.token === 'string' ? params.token : '');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    <AuthScreenShell
      onBack={handleBack}
      outsideHeading
      eyebrow="Primera vez"
      title="Activa tu cuenta"
      subtitle="Ingresa el token recibido en tu correo institucional y define tu contraseña."
    >
      {successMsg ? (
        <View style={styles.successBlock}>
          <View style={[styles.successBox, { backgroundColor: colors.successSoft }]}>
            <Text style={[styles.successText, { color: colors.success }]}>
              {successMsg}
            </Text>
          </View>
          <Button onPress={() => router.replace('/(auth)/login')}>
            Ir a iniciar sesión
          </Button>
        </View>
      ) : (
        <>
          <Input
            label="Token de activación"
            hint="Válido por 48 horas desde el envío."
            value={token}
            onChangeText={setToken}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="Pega tu token aquí"
            leftIcon={<KeyRound size={17} color={colors.textSecondary} />}
          />
          <Input
            label="Nueva contraseña"
            value={password}
            onChangeText={setPassword}
            isPassword
            placeholder="Mínimo 8 caracteres"
            leftIcon={<Lock size={17} color={colors.textSecondary} />}
          />
          <Input
            label="Confirmar contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            placeholder="Repite la contraseña"
            leftIcon={<Lock size={17} color={colors.textSecondary} />}
          />

          {error ? (
            <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
              <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
            </View>
          ) : null}

          <Button onPress={() => void handleSubmit()} isLoading={isSubmitting}>
            Activar cuenta
          </Button>
        </>
      )}
    </AuthScreenShell>
  );
};

const styles = StyleSheet.create({
  errorBox: {
    padding: spacing.md,
    borderRadius: radii.md,
  },
  errorText: {
    fontSize: 13,
  },
  successBlock: {
    gap: spacing.lg,
  },
  successBox: {
    padding: spacing.md,
    borderRadius: radii.md,
  },
  successText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
