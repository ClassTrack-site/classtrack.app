import React from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, MapPin } from 'lucide-react-native';
import { Card, PageHeader, PageLoader } from '@/shared/components/ui';
import { getSubjectColorStyle } from '@/shared/constants/subjectColors';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { CalendarEventsCard } from '../components/CalendarEventsCard';
import { useStudentSchedule } from '../hooks/useStudentSchedule';

const DAY_OPTIONS = [
  { value: 1, label: 'Lun' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Mié' },
  { value: 4, label: 'Jue' },
  { value: 5, label: 'Vie' },
  { value: 6, label: 'Sáb' },
] as const;

export const StudentScheduleScreen: React.FC = () => {
  const { user } = useAuth();
  const { colors } = useTheme();
  const {
    selectedDay, setSelectedDay, groupId, primaryGroupName, daySchedules,
    calendarEvents, isLoading, isRefreshing, error, refresh,
  } = useStudentSchedule();

  if (isLoading) {
    return <PageLoader fullScreen message="Cargando tu horario escolar..." />;
  }

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={refresh} tintColor={colors.primary} />
        }
        showsVerticalScrollIndicator={false}
      >
        <PageHeader
          eyebrow="MI HORARIO"
          title="Tu semana empieza aquí."
          subtitle={`Hola, ${user?.firstName || 'estudiante'}. ${
            primaryGroupName ? `Grupo ${primaryGroupName}.` : 'Horario semanal vigente.'
          }`}
        />

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
          </View>
        ) : null}

        {!groupId ? (
          <Card style={styles.emptyCard}>
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              Sin matrícula activa
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Actualmente no estás matriculado en un grupo académico activo.
            </Text>
          </Card>
        ) : (
          <>
            <View style={styles.dayRow}>
              {DAY_OPTIONS.map((d) => {
                const active = selectedDay === d.value;
                return (
                  <Pressable
                    key={d.value}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: active }}
                    onPress={() => setSelectedDay(d.value)}
                    style={[
                      styles.dayPill,
                      { backgroundColor: active ? colors.primary : colors.surfaceSubtle },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        { color: active ? colors.onPrimary : colors.textSecondary },
                      ]}
                    >
                      {d.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {daySchedules.length === 0 ? (
              <Card style={styles.emptyCard}>
                <Calendar size={28} color={colors.textMuted} />
                <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                  No tienes clases este día
                </Text>
                <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                  Selecciona otro día de la semana.
                </Text>
              </Card>
            ) : (
              <View style={styles.list}>
                {daySchedules.map((item) => {
                  const palette = getSubjectColorStyle(item.subjectName, colors);
                  return (
                    <Card
                      key={item.id}
                      padded={false}
                      style={[styles.slotCard, { backgroundColor: palette.bg }]}
                    >
                      <View style={[styles.accentBar, { backgroundColor: palette.bar }]} />
                      <View style={styles.slotBody}>
                        <Text style={[styles.subjectTitle, { color: palette.title }]}>
                          {item.subjectName}
                        </Text>
                        <Text style={[styles.teacherText, { color: colors.textBody }]}>
                          {item.teacherFirstName} {item.teacherLastName}
                        </Text>
                        <View style={styles.metaRow}>
                          <View style={styles.metaItem}>
                            <Clock size={13} color={colors.textBody} />
                            <Text style={[styles.metaText, { color: colors.textBody }]}>
                              {item.startTime.slice(0, 5)}–{item.endTime.slice(0, 5)}
                            </Text>
                          </View>
                          <View style={styles.metaItem}>
                            <MapPin size={13} color={colors.textBody} />
                            <Text style={[styles.metaText, { color: colors.textBody }]}>
                              {item.classroomName}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </Card>
                  );
                })}
              </View>
            )}

            <CalendarEventsCard events={calendarEvents} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 110 },
  errorBox: { padding: spacing.md, borderRadius: radii.md },
  errorText: { fontSize: 13 },
  dayRow: { flexDirection: 'row', gap: 6 },
  dayPill: { flex: 1, minHeight: 40, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
  dayText: { fontSize: 12, fontWeight: '600' },
  emptyCard: { alignItems: 'center', paddingVertical: spacing.xxl, gap: spacing.sm },
  emptyTitle: { fontSize: 15, fontWeight: '600' },
  emptySub: { fontSize: 12, textAlign: 'center' },
  list: { gap: spacing.md },
  slotCard: { flexDirection: 'row', borderWidth: 0, overflow: 'hidden' },
  accentBar: { width: 4, alignSelf: 'stretch' },
  slotBody: { flex: 1, gap: 4, padding: 14 },
  subjectTitle: { fontSize: 17, fontWeight: '700', letterSpacing: -0.2 },
  teacherText: { fontSize: 13 },
  metaRow: { flexDirection: 'row', gap: spacing.lg, marginTop: 2 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { fontSize: 12, fontVariant: ['tabular-nums'] },
});
