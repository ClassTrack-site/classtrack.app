import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Badge,
  Card,
  PageHeader,
  PageLoader,
  StatCard,
  type BadgeVariant,
} from '@/shared/components/ui';
import type { AttendanceStatusType } from '@/features/attendance';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { useStudentAttendance } from '../hooks/useStudentAttendance';

const STATUS_BADGE: Record<AttendanceStatusType, { label: string; variant: BadgeVariant }> = {
  present: { label: 'Presente', variant: 'present' },
  late: { label: 'Tardanza', variant: 'late' },
  absent: { label: 'Ausente', variant: 'absent' },
  excused: { label: 'Excusa', variant: 'excused' },
  unregistered: { label: 'Sin registro', variant: 'neutral' },
};

export const StudentAttendanceScreen: React.FC = () => {
  const { colors } = useTheme();
  const { summary, records, isLoading, isRefreshing, error, refresh } =
    useStudentAttendance();

  if (isLoading) {
    return <PageLoader fullScreen message="Consultando tu asistencia..." />;
  }

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <PageHeader
          eyebrow="MI ASISTENCIA"
          title="Tu historial al día."
          subtitle="Resumen consolidado y registro detallado por clase."
        />

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
          </View>
        ) : null}

        {summary ? (
          <View style={styles.statsWrap}>
            <View style={styles.row}>
              <View style={styles.col}>
                <StatCard
                  label="Asistencia"
                  value={`${summary.attendancePercentage}%`}
                  tone="primary"
                />
              </View>
              <View style={styles.col}>
                <StatCard label="Presentes" value={summary.presents} tone="success" />
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.col}>
                <StatCard label="Tardanzas" value={summary.lates} tone="warning" />
              </View>
              <View style={styles.col}>
                <StatCard label="Ausencias" value={summary.absents} tone="danger" />
              </View>
            </View>
          </View>
        ) : null}

        <View style={styles.list}>
          {records.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Aún no tienes registros de asistencia.
              </Text>
            </Card>
          ) : (
            records.map((rec) => {
              const badge = STATUS_BADGE[rec.status] ?? {
                label: rec.status,
                variant: 'neutral',
              };
              return (
                <Card key={rec.sessionId} style={styles.itemCard}>
                  <View style={styles.itemHeader}>
                    <Text style={[styles.subject, { color: colors.textPrimary }]} numberOfLines={1}>
                      {rec.subjectName}
                    </Text>
                    <Badge size="sm" variant={badge.variant}>
                      {badge.label}
                    </Badge>
                  </View>
                  <Text style={[styles.meta, { color: colors.textSecondary }]}>
                    {String(rec.date).slice(0, 10)} · {rec.startTime.slice(0, 5)}–
                    {rec.endTime.slice(0, 5)} · {rec.groupName}
                  </Text>
                  {rec.remarks ? (
                    <View style={[styles.remarksBox, { backgroundColor: colors.surfaceSubtle }]}>
                      <Text style={[styles.remarks, { color: colors.textBody }]}>
                        Nota: {rec.remarks}
                      </Text>
                    </View>
                  ) : null}
                </Card>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 110 },
  errorBox: { padding: spacing.md, borderRadius: radii.md },
  errorText: { fontSize: 13 },
  statsWrap: { gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
  col: { flex: 1 },
  list: { gap: spacing.sm },
  emptyCard: { paddingVertical: spacing.xxl, alignItems: 'center' },
  emptyText: { fontSize: 13 },
  itemCard: { gap: 5 },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  subject: { flex: 1, fontSize: 15, fontWeight: '600' },
  meta: { fontSize: 12, fontVariant: ['tabular-nums'] },
  remarksBox: { paddingHorizontal: spacing.sm + 2, paddingVertical: 6, borderRadius: radii.md, marginTop: 4 },
  remarks: { fontSize: 12 },
});
