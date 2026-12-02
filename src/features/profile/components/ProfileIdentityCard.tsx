import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Card } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

interface ProfileIdentityCardProps {
  firstName?: string;
  lastName?: string;
  email?: string;
  roleLabel: string;
  schoolName?: string;
}

export const ProfileIdentityCard: React.FC<ProfileIdentityCardProps> = ({
  firstName,
  lastName,
  email,
  roleLabel,
  schoolName,
}) => {
  const { colors } = useTheme();
  const initials =
    `${firstName?.charAt(0) ?? ''}${lastName?.charAt(0) ?? ''}`.trim() || 'CT';

  return (
    <Card style={styles.identityCard}>
      <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}>
        <Text style={[styles.avatarText, { color: colors.primaryHover }]}>
          {initials}
        </Text>
      </View>
      <Text style={[styles.fullName, { color: colors.textPrimary }]}>
        {firstName} {lastName}
      </Text>
      <Text style={[styles.email, { color: colors.textSecondary }]}>{email}</Text>
      <View style={styles.badgesRow}>
        <Badge size="sm" variant="sky">{roleLabel}</Badge>
        {schoolName ? <Badge size="sm" variant="purple">{schoolName}</Badge> : null}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  identityCard: { alignItems: 'center', paddingVertical: spacing.xl, gap: 6 },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  avatarText: { fontSize: 24, fontWeight: '700' },
  fullName: { fontSize: 19, fontWeight: '700', textAlign: 'center' },
  email: { fontSize: 13, textAlign: 'center' },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginTop: 6,
  },
});
