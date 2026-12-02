import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Card } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import type { GroupEnrollmentItem } from '../interfaces/academic.types';

interface GroupMemberRowProps {
  student: GroupEnrollmentItem;
  onPress: (student: GroupEnrollmentItem) => void;
}

export const GroupMemberRow: React.FC<GroupMemberRowProps> = ({
  student,
  onPress,
}) => {
  const { colors } = useTheme();
  const initials = `${student.firstName[0] ?? ''}${student.lastName[0] ?? ''}`;

  return (
    <Pressable onPress={() => onPress(student)}>
      <Card style={styles.rowCard}>
        <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}>
          <Text style={[styles.avatarText, { color: colors.primaryHover }]}>
            {initials}
          </Text>
        </View>
        <View style={styles.rowText}>
          <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
            {student.firstName} {student.lastName}
          </Text>
          <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
            {student.documentType} {student.documentNumber}
          </Text>
        </View>
        <ChevronRight size={18} color={colors.textMuted} />
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    padding: 13,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 13, fontWeight: '700' },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowSub: { fontSize: 12, fontVariant: ['tabular-nums'] },
});
