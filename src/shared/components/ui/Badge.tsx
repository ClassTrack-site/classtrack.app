import React from 'react';
import { StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

export type BadgeVariant =
  | 'neutral'
  | 'present'
  | 'absent'
  | 'late'
  | 'excused'
  | 'warning'
  | 'sky'
  | 'purple';

interface BadgeProps extends ViewProps {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'md',
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();

  const paletteMap: Record<BadgeVariant, { bg: string; text: string }> = {
    neutral: { bg: colors.surfaceSubtle, text: colors.textBody },
    present: { bg: colors.successSoft, text: colors.success },
    absent: { bg: colors.dangerSoft, text: colors.danger },
    late: { bg: colors.warningSoft, text: colors.warning },
    excused: { bg: colors.primarySoft, text: colors.primaryHover },
    warning: { bg: colors.warningSoft, text: colors.warning },
    sky: { bg: colors.infoSoft, text: colors.info },
    purple: { bg: colors.purpleSoft, text: colors.purple },
  };

  const palette = paletteMap[variant];

  return (
    <View
      style={[
        styles.base,
        size === 'sm' ? styles.sm : styles.md,
        { backgroundColor: palette.bg },
        style,
      ]}
      {...rest}
    >
      <Text
        style={[
          styles.text,
          { color: palette.text, fontSize: size === 'sm' ? 11 : 12 },
        ]}
        numberOfLines={1}
      >
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sm: { paddingHorizontal: spacing.sm, paddingVertical: 3 },
  md: { paddingHorizontal: 10, paddingVertical: 5 },
  text: { fontWeight: '600', fontVariant: ['tabular-nums'] },
});
