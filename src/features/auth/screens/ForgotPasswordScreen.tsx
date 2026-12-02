import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { KeyRound, Lock, Mail } from 'lucide-react-native';
import { Button, Input } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { AuthScreenShell } from '../components/AuthScreenShell';
import { useForgotPasswordFlow } from '../hooks/useForgotPasswordFlow';

export const ForgotPasswordScreen: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    step,
    setStep,
    email,
    setEmail,
    code,
    setCode,
    newPassword,
    setNewPassword,
    isSubmitting,
    error,
    infoMsg,
    handleRequestCode,
    handleResetPassword,
  } = useForgotPasswordFlow();

  const handleBack = () => {
    if (step === 'reset') {
      setStep('request');
      return;
    }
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
      eyebrow={`Paso ${step === 'request' ? 1 : 2} de 2`}
      title="Recuperar acceso"
      subtitle="Te enviaremos un código temporal de 6 dígitos válido por 5 minutos."
    >
      {infoMsg ? (
        <View style={[styles.infoBox, { backgroundColor: colors.primarySoft }]}>
          <Text style={[styles.infoText, { color: colors.primaryHover }]}>
            {infoMsg}
          </Text>
        </View>
      ) : null}

      {step === 'request' ? (
        <>
          <Input
            label="Correo institucional"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="nombre@colegio.edu.co"
            leftIcon={<Mail size={17} color={colors.textSecondary} />}
          />
          {error ? (
            <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
              <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
            </View>
          ) : null}
          <Button onPress={() => void handleRequestCode()} isLoading={isSubmitting}>
            Enviar código de recuperación
          </Button>
        </>
      ) : step === 'reset' ? (
        <>
          <Input
            label="Código de 6 dígitos"
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
            maxLength={12}
            placeholder="000000"
            leftIcon={<KeyRound size={17} color={colors.textSecondary} />}
          />
          <Input
            label="Nueva contraseña"
            value={newPassword}
            onChangeText={setNewPassword}
            isPassword
            placeholder="Mínimo 8 caracteres"
            leftIcon={<Lock size={17} color={colors.textSecondary} />}
          />
          {error ? (
            <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
              <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
            </View>
          ) : null}
          <Button onPress={() => void handleResetPassword()} isLoading={isSubmitting}>
            Restablecer contraseña
          </Button>
          <Button variant="ghost" onPress={() => setStep('request')}>
            Cambiar correo o reenviar código
          </Button>
        </>
      ) : (
        <Button onPress={() => router.replace('/(auth)/login')}>
          Ir a iniciar sesión
        </Button>
      )}
    </AuthScreenShell>
  );
};

const styles = StyleSheet.create({
  infoBox: {
    padding: spacing.md,
    borderRadius: radii.md,
  },
  infoText: {
    fontSize: 13,
  },
  errorBox: {
    padding: spacing.md,
    borderRadius: radii.md,
  },
  errorText: {
    fontSize: 13,
  },
});
