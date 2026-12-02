import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

export type CardTone = 'default' | 'softBlue' | 'subtle';

interface CardProps extends ViewProps {
  tone?: CardTone;
  padded?: boolean;
}

export const Card: React.FC<CardProps> = ({
  tone = 'default',
  padded = true,
  style,
  children,
  ...rest
}) => {
  const { colors } = useTheme();

  const backgroundColor =
    tone === 'softBlue'
      ? colors.heroSoft
      : tone === 'subtle'
        ? colors.surfaceSubtle
        : colors.surface;

  const borderColor = tone === 'softBlue' ? colors.heroBorder : colors.border;

  return (
    <View
      style={[
        styles.base,
        { backgroundColor, borderColor },
        padded && styles.padded,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.xl,
    borderWidth: 1,
  },
  padded: {
    padding: spacing.lg,
  },
});
