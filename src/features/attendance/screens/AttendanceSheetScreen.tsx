import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CheckCheck } from 'lucide-react-native';
import {
  Button,
  Card,
  Input,
  PageLoader,
  SegmentedControl,
} from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { AttendanceAuditList } from '../components/AttendanceAuditList';
import { AttendanceRemarkSheet } from '../components/AttendanceRemarkSheet';
import { AttendanceSheetHeader } from '../components/AttendanceSheetHeader';
import { AttendanceStudentRow } from '../components/AttendanceStudentRow';
import { useAttendanceSheet } from '../hooks/useAttendanceSheet';
import type { StudentAttendanceItem } from '../interfaces/attendance.types';

interface AttendanceSheetScreenProps {
  sessionId: string;
}

export const AttendanceSheetScreen: React.FC<AttendanceSheetScreenProps> = ({
  sessionId,
}) => {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    session, students, draft, summary, hasSavedRecords, auditLogs,
    activeTab, setActiveTab, reason, setReason, isLoading, isSaving,
    error, saveMessage, setStudentStatus, setStudentRemark, markAllPresent, saveAttendance,
  } = useAttendanceSheet(sessionId);

  const [remarkTarget, setRemarkTarget] = useState<StudentAttendanceItem | null>(null);

  if (isLoading) {
    return <PageLoader fullScreen message="Cargando planilla de asistencia..." />;
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <AttendanceSheetHeader session={session} onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Card tone="softBlue" style={styles.summaryCard}>
          <View style={styles.summaryBlock}>
            <Text style={[styles.summaryEyebrow, { color: colors.primaryHover }]}>
              Resumen
            </Text>
            <Text style={[styles.summaryText, { color: colors.textPrimary }]}>
              P: {summary.presents} · T: {summary.lates} · A: {summary.absents} · E: {summary.excused}
              {summary.unregistered > 0 ? ` · Sin marcar: ${summary.unregistered}` : ''}
            </Text>
          </View>
          <Button
            size="sm"
            variant="subtle"
            style={{ backgroundColor: colors.surface }}
            leftIcon={<CheckCheck size={15} color={colors.primaryHover} />}
            onPress={markAllPresent}
          >
            Todos presentes
          </Button>
        </Card>

        <SegmentedControl
          options={[
            { value: 'sheet', label: `Planilla (${students.length})` },
            { value: 'audit', label: `Auditoría (${auditLogs.length})` },
          ]}
          value={activeTab}
          onChange={setActiveTab}
        />

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
          </View>
        ) : null}

        {saveMessage ? (
          <View style={[styles.successBox, { backgroundColor: colors.successSoft }]}>
            <Text style={[styles.successText, { color: colors.success }]}>{saveMessage}</Text>
          </View>
        ) : null}

        {activeTab === 'sheet' ? (
          <>
            <View style={styles.list}>
              {students.map((st) => (
                <AttendanceStudentRow
                  key={st.studentId}
                  student={st}
                  status={draft[st.studentId]?.status ?? st.status}
                  remarks={draft[st.studentId]?.remarks ?? st.remarks ?? ''}
                  onSelectStatus={(next) => setStudentStatus(st.studentId, next)}
                  onOpenRemark={() => setRemarkTarget(st)}
                />
              ))}
            </View>

            {hasSavedRecords ? (
              <Input
                label="Motivo de modificación (obligatorio al editar)"
                value={reason}
                onChangeText={setReason}
                placeholder="Ej: Corrección solicitada por excusa médica"
              />
            ) : null}

            <Button size="lg" onPress={() => void saveAttendance()} isLoading={isSaving}>
              Guardar asistencia
            </Button>
          </>
        ) : (
          <AttendanceAuditList logs={auditLogs} />
        )}
      </ScrollView>

      <AttendanceRemarkSheet
        key={remarkTarget?.studentId ?? 'closed'}
        visible={Boolean(remarkTarget)}
        studentName={remarkTarget ? `${remarkTarget.firstName} ${remarkTarget.lastName}` : ''}
        initialRemark={remarkTarget ? draft[remarkTarget.studentId]?.remarks ?? '' : ''}
        onClose={() => setRemarkTarget(null)}
        onSave={(text) => {
          if (remarkTarget) setStudentRemark(remarkTarget.studentId, text);
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  summaryBlock: { gap: 2 },
  summaryEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  summaryText: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  errorBox: { padding: spacing.md, borderRadius: radii.md },
  errorText: { fontSize: 13 },
  successBox: { padding: spacing.md, borderRadius: radii.md },
  successText: { fontSize: 13, fontWeight: '500' },
  list: { gap: spacing.md },
});
