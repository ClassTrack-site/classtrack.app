import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { spacing, typography } from '@/theme';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  action,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.textBlock}>
        {eyebrow ? (
          <Text style={[styles.eyebrow, { color: colors.primaryHover }]}>{eyebrow}</Text>
        ) : null}
        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
        ) : null}
      </View>
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  textBlock: { flex: 1, gap: 4 },
  eyebrow: {
    fontSize: typography.eyebrow,
    fontWeight: '700',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.titleLg,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: typography.caption + 1,
    lineHeight: 19,
  },
  action: { paddingTop: 2 },
});
