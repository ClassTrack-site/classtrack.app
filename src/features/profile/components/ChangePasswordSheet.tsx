import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { BottomSheet, Button, Input } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { useChangePassword } from '../hooks/useChangePassword';

interface ChangePasswordSheetProps {
  visible: boolean;
  onClose: () => void;
}

export const ChangePasswordSheet: React.FC<ChangePasswordSheetProps> = ({
  visible,
  onClose,
}) => {
  const { colors } = useTheme();
  const {
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    isSubmitting,
    error,
    successMsg,
    reset,
    handleSubmit,
  } = useChangePassword();

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={handleClose}
      title="Cambiar contraseña"
      subtitle="Usa al menos 8 caracteres"
    >
      <Input
        label="Contraseña actual"
        value={currentPassword}
        onChangeText={setCurrentPassword}
        isPassword
        leftIcon={<Lock size={16} color={colors.textSecondary} />}
      />
      <Input
        label="Nueva contraseña"
        value={newPassword}
        onChangeText={setNewPassword}
        isPassword
        leftIcon={<Lock size={16} color={colors.textSecondary} />}
      />
      <Input
        label="Confirmar nueva contraseña"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        isPassword
        leftIcon={<Lock size={16} color={colors.textSecondary} />}
      />

      {error ? (
        <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
          <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
        </View>
      ) : null}

      {successMsg ? (
        <View style={[styles.successBox, { backgroundColor: colors.successSoft }]}>
          <Text style={[styles.successText, { color: colors.success }]}>{successMsg}</Text>
        </View>
      ) : null}

      <Button onPress={() => void handleSubmit()} isLoading={isSubmitting}>
        Guardar nueva contraseña
      </Button>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  errorBox: { padding: spacing.md, borderRadius: radii.md },
  errorText: { fontSize: 13 },
  successBox: { padding: spacing.md, borderRadius: radii.md },
  successText: { fontSize: 13, fontWeight: '500' },
});
