import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

interface InputProps extends TextInputProps {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  isPassword?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  leftIcon,
  isPassword = false,
  secureTextEntry,
  style,
  ...rest
}) => {
  const { colors } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const shouldHide = isPassword ? !isVisible : Boolean(secureTextEntry);

  return (
    <View style={styles.wrapper}>
      {label ? (
        <Text style={[styles.label, { color: colors.textBody }]}>{label}</Text>
      ) : null}
      <View
        style={[
          styles.field,
          {
            borderColor: error ? colors.danger : colors.borderStrong,
            backgroundColor: colors.inputSurface,
          },
        ]}
      >
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
        <TextInput
          placeholderTextColor={colors.textMuted}
          secureTextEntry={shouldHide}
          style={[styles.input, { color: colors.textPrimary }, style]}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            onPress={() => setIsVisible((prev) => !prev)}
            hitSlop={8}
            style={styles.eyeButton}
          >
            {isVisible ? (
              <EyeOff size={18} color={colors.textSecondary} />
            ) : (
              <Eye size={18} color={colors.textSecondary} />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
      ) : hint ? (
        <Text style={[styles.hintText, { color: colors.textMuted }]}>{hint}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { fontSize: 12, fontWeight: '600' },
  field: {
    minHeight: 46,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  leftIcon: { marginRight: spacing.sm },
  input: { flex: 1, fontSize: 15, paddingVertical: 10 },
  eyeButton: { marginLeft: spacing.sm, padding: 4 },
  errorText: { fontSize: 12 },
  hintText: { fontSize: 12 },
});
