import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'dangerSoft' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const HEIGHT_MAP: Record<ButtonSize, number> = {
  sm: 38,
  md: 46,
  lg: 50,
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  leftIcon,
  children,
  style,
  ...rest
}) => {
  const { colors } = useTheme();
  const isDisabled = Boolean(disabled || isLoading);

  const bgMap: Record<ButtonVariant, string> = {
    primary: colors.primary,
    secondary: colors.surfaceSubtle,
    subtle: colors.primarySoft,
    dangerSoft: colors.dangerSoft,
    ghost: colors.transparent,
  };

  const textMap: Record<ButtonVariant, string> = {
    primary: colors.onPrimary,
    secondary: colors.textPrimary,
    subtle: colors.primaryHover,
    dangerSoft: colors.danger,
    ghost: colors.primaryHover,
  };

  const textColor = textMap[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          height: HEIGHT_MAP[size],
          backgroundColor: bgMap[variant],
          borderColor: variant === 'secondary' ? colors.borderStrong : colors.transparent,
          borderWidth: variant === 'secondary' ? 1 : 0,
          opacity: isDisabled ? 0.55 : pressed ? 0.86 : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.985 : 1 }],
        },
        style,
      ]}
      {...rest}
    >
      <View style={styles.content}>
        {isLoading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : leftIcon ? (
          <View style={styles.icon}>{leftIcon}</View>
        ) : null}
        <Text
          style={[styles.label, { color: textColor, fontSize: size === 'sm' ? 13 : 15 }]}
          numberOfLines={1}
        >
          {children}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: '600',
    letterSpacing: -0.1,
  },
});
