import React from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Clock, MapPin } from 'lucide-react-native';
import { Card, PageHeader, PageLoader } from '@/shared/components/ui';
import { getSubjectColorStyle } from '@/shared/constants/subjectColors';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { useTeacherSchedule } from '../hooks/useTeacherSchedule';

const WEEK_DAYS = [
  { value: 1, label: 'Lun' },
  { value: 2, label: 'Mar' },
  { value: 3, label: 'Mié' },
  { value: 4, label: 'Jue' },
  { value: 5, label: 'Vie' },
] as const;

export const TeacherScheduleScreen: React.FC = () => {
  const { colors } = useTheme();
  const {
    selectedDay,
    setSelectedDay,
    daySchedules,
    isLoading,
    isRefreshing,
    error,
    refresh,
  } = useTeacherSchedule();

  if (isLoading) {
    return <PageLoader fullScreen message="Cargando horario docente..." />;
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
          eyebrow="MI HORARIO"
          title="Tu semana académica."
          subtitle="Consulta tus bloques asignados de lunes a viernes."
        />

        <View style={styles.dayRow}>
          {WEEK_DAYS.map((day) => {
            const active = selectedDay === day.value;
            return (
              <Pressable
                key={day.value}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => setSelectedDay(day.value)}
                style={[
                  styles.dayPill,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceSubtle,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    { color: active ? colors.onPrimary : colors.textSecondary },
                  ]}
                >
                  {day.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
          </View>
        ) : null}

        {daySchedules.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Calendar size={28} color={colors.textMuted} />
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              Sin clases este día
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Selecciona otro día hábil para ver tu programación.
            </Text>
          </Card>
        ) : (
          <View style={styles.list}>
            {daySchedules.map((slot) => {
              const palette = getSubjectColorStyle(slot.subjectName, colors);
              return (
                <Card
                  key={slot.id}
                  padded={false}
                  style={[styles.slotCard, { backgroundColor: palette.bg }]}
                >
                  <View style={[styles.accentBar, { backgroundColor: palette.bar }]} />
                  <View style={styles.slotBody}>
                    <Text style={[styles.groupLabel, { color: colors.textSecondary }]}>
                      {slot.groupName} · Grado {slot.grade}
                    </Text>
                    <Text style={[styles.subjectLabel, { color: palette.title }]}>
                      {slot.subjectName}
                    </Text>
                    <View style={styles.metaRow}>
                      <View style={styles.metaItem}>
                        <Clock size={13} color={colors.textBody} />
                        <Text style={[styles.metaText, { color: colors.textBody }]}>
                          {slot.startTime.slice(0, 5)}–{slot.endTime.slice(0, 5)}
                        </Text>
                      </View>
                      <View style={styles.metaItem}>
                        <MapPin size={13} color={colors.textBody} />
                        <Text style={[styles.metaText, { color: colors.textBody }]}>
                          {slot.classroomName}
                        </Text>
                      </View>
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 110 },
  dayRow: { flexDirection: 'row', gap: 6 },
  dayPill: {
    flex: 1,
    minHeight: 42,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: { fontSize: 13, fontWeight: '600' },
  errorBox: { padding: spacing.md, borderRadius: radii.md },
  errorText: { fontSize: 13 },
  emptyCard: { alignItems: 'center', paddingVertical: spacing.xxxl, gap: spacing.sm },
  emptyTitle: { fontSize: 15, fontWeight: '600' },
  emptySub: { fontSize: 12, textAlign: 'center' },
  list: { gap: spacing.md },
  slotCard: { flexDirection: 'row', borderWidth: 0, overflow: 'hidden' },
  accentBar: { width: 4, alignSelf: 'stretch' },
  slotBody: { flex: 1, gap: 4, padding: 14 },
  groupLabel: { fontSize: 12, fontWeight: '600' },
  subjectLabel: { fontSize: 17, fontWeight: '700', letterSpacing: -0.2 },
  metaRow: { flexDirection: 'row', gap: spacing.lg, marginTop: 2 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { fontSize: 12, fontVariant: ['tabular-nums'] },
});
