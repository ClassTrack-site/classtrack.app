import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Lock, Mail } from 'lucide-react-native';
import { Button, Input } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { AuthScreenShell } from '../components/AuthScreenShell';
import { useLoginForm } from '../hooks/useLoginForm';

export const LoginScreen: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { email, setEmail, password, setPassword, isSubmitting, error, handleSubmit } =
    useLoginForm();

  return (
    <AuthScreenShell
      centeredBrand
      title="Inicia sesión"
      subtitle="Accede con tu correo institucional como docente o estudiante."
      footer={
        <View style={styles.footerLinks}>
          <Pressable onPress={() => router.push('/(auth)/forgot-password')} hitSlop={8}>
            <Text style={[styles.link, { color: colors.primary }]}>
              ¿Olvidaste tu contraseña?
            </Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(auth)/activate')} hitSlop={8}>
            <Text style={[styles.secondaryLink, { color: colors.textSecondary }]}>
              ¿Primera vez?{' '}
              <Text style={[styles.linkInline, { color: colors.primary }]}>
                Activa tu cuenta
              </Text>
            </Text>
          </Pressable>
        </View>
      }
    >
      <Input
        label="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        textContentType="emailAddress"
        placeholder="nombre@colegio.edu.co"
        leftIcon={<Mail size={17} color={colors.textSecondary} />}
      />

      <Input
        label="Contraseña"
        value={password}
        onChangeText={setPassword}
        isPassword
        textContentType="password"
        placeholder="Tu contraseña"
        leftIcon={<Lock size={17} color={colors.textSecondary} />}
      />

      {error ? (
        <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
          <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
        </View>
      ) : null}

      <Button onPress={() => void handleSubmit()} isLoading={isSubmitting}>
        Entrar a ClassTrack
      </Button>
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
  footerLinks: {
    alignItems: 'center',
    gap: spacing.md,
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryLink: {
    fontSize: 13,
  },
  linkInline: {
    fontWeight: '600',
  },
});
