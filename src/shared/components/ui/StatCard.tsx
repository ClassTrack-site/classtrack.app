import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTheme } from '@/shared/hooks/useTheme';
import { typography } from '@/theme';
import { Card } from './Card';

export type StatTone = 'default' | 'primary' | 'success' | 'warning' | 'danger';

interface StatCardProps {
  label: string;
  value: string | number;
  caption?: string;
  tone?: StatTone;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  caption,
  tone = 'default',
}) => {
  const { colors } = useTheme();

  const colorMap: Record<StatTone, string> = {
    default: colors.textPrimary,
    primary: colors.primary,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger,
  };

  return (
    <Card style={styles.card}>
      <Text style={[styles.label, { color: colors.textSecondary }]} numberOfLines={1}>
        {label}
      </Text>
      <Text style={[styles.value, { color: colorMap[tone] }]}>{value}</Text>
      {caption ? (
        <Text style={[styles.caption, { color: colors.textMuted }]} numberOfLines={2}>
          {caption}
        </Text>
      ) : null}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { gap: 4, padding: 12 },
  label: { fontSize: typography.caption, fontWeight: '500' },
  value: {
    fontSize: typography.titleMd + 2,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    letterSpacing: -0.5,
  },
  caption: { fontSize: 11 },
});
