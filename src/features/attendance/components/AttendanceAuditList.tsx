import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Card } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { spacing } from '@/theme';
import type { AttendanceAuditLog } from '../interfaces/attendance.types';

interface AttendanceAuditListProps {
  logs: AttendanceAuditLog[];
}

export const AttendanceAuditList: React.FC<AttendanceAuditListProps> = ({ logs }) => {
  const { colors } = useTheme();

  if (logs.length === 0) {
    return (
      <Card style={styles.emptyCard}>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          No hay modificaciones registradas en la bitácora de auditoría para esta clase.
        </Text>
      </Card>
    );
  }

  return (
    <View style={styles.list}>
      {logs.map((log) => (
        <Card key={log.id} style={styles.item}>
          <View style={styles.row}>
            <Text
              style={[styles.studentName, { color: colors.textPrimary }]}
              numberOfLines={1}
            >
              {log.studentFirstName} {log.studentLastName}
            </Text>
            <Badge variant="neutral" size="sm">
              {log.previousStatus} → {log.newStatus}
            </Badge>
          </View>
          <Text style={[styles.reason, { color: colors.textBody }]}>
            Motivo: {log.reason}
          </Text>
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            Por {log.modifiedByFirstName} {log.modifiedByLastName} ·{' '}
            {new Date(log.modifiedAt).toLocaleString('es-CO')}
          </Text>
        </Card>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  item: {
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  studentName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  reason: {
    fontSize: 13,
  },
  meta: {
    fontSize: 11,
  },
  emptyCard: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
  },
});
