import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { MessageSquare } from 'lucide-react-native';
import { Card } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing, type ThemeColors } from '@/theme';
import type {
  AttendanceStatusType,
  EditableAttendanceStatus,
  StudentAttendanceItem,
} from '../interfaces/attendance.types';

interface AttendanceStudentRowProps {
  student: StudentAttendanceItem;
  status: AttendanceStatusType;
  remarks: string;
  onSelectStatus: (status: EditableAttendanceStatus) => void;
  onOpenRemark: () => void;
}

const STATUS_META: readonly {
  value: EditableAttendanceStatus;
  shortLabel: string;
  label: string;
}[] = [
  { value: 'present', shortLabel: 'P', label: 'Presente' },
  { value: 'late', shortLabel: 'T', label: 'Tardanza' },
  { value: 'absent', shortLabel: 'A', label: 'Ausente' },
  { value: 'excused', shortLabel: 'E', label: 'Excusa' },
];

function getToneColor(status: EditableAttendanceStatus, colors: ThemeColors): string {
  switch (status) {
    case 'present':
      return colors.success;
    case 'late':
      return colors.warning;
    case 'absent':
      return colors.danger;
    case 'excused':
      return colors.primary;
  }
}

export const AttendanceStudentRow: React.FC<AttendanceStudentRowProps> = ({
  student,
  status,
  remarks,
  onSelectStatus,
  onOpenRemark,
}) => {
  const { colors } = useTheme();
  const hasRemark = Boolean(remarks.trim());

  const handleSelect = (next: EditableAttendanceStatus) => {
    if (Platform.OS !== 'web') {
      void Haptics.selectionAsync();
    }
    onSelectStatus(next);
  };

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.infoBlock}>
          <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>
            {student.firstName} {student.lastName}
          </Text>
          <Text style={[styles.doc, { color: colors.textSecondary }]}>
            {student.documentType} {student.documentNumber}
          </Text>
          {hasRemark ? (
            <Text
              style={[styles.remarkPreview, { color: colors.primaryHover }]}
              numberOfLines={2}
            >
              Nota: {remarks.trim()}
            </Text>
          ) : null}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Observación para ${student.firstName}`}
          onPress={onOpenRemark}
          hitSlop={6}
          style={[
            styles.remarkBtn,
            {
              backgroundColor: hasRemark ? colors.primarySoft : colors.surfaceSubtle,
            },
          ]}
        >
          <MessageSquare
            size={16}
            color={hasRemark ? colors.primary : colors.textSecondary}
          />
        </Pressable>
      </View>

      <View style={styles.controlsRow}>
        {STATUS_META.map((btn) => {
          const active = status === btn.value;
          const toneColor = getToneColor(btn.value, colors);

          return (
            <Pressable
              key={btn.value}
              accessibilityRole="button"
              accessibilityLabel={`${btn.label} para ${student.firstName}`}
              accessibilityState={{ selected: active }}
              onPress={() => handleSelect(btn.value)}
              style={[
                styles.statusBtn,
                {
                  backgroundColor: active ? toneColor : colors.surfaceSubtle,
                  borderColor: active ? toneColor : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.statusCode,
                  { color: active ? colors.onPrimary : toneColor },
                ]}
              >
                {btn.shortLabel}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    padding: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  infoBlock: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
  },
  doc: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  remarkBtn: {
    width: 38,
    height: 38,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  remarkPreview: {
    fontSize: 12,
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statusBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCode: {
    fontSize: 15,
    fontWeight: '700',
  },
});
