import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar } from 'lucide-react-native';
import {
  Card,
  PageHeader,
  PageLoader,
  SegmentedControl,
  StatCard,
} from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { SessionCard } from '../components/SessionCard';
import {
  useTeacherTodaySessions,
  type TodaySessionFilter,
} from '../hooks/useTeacherTodaySessions';

const FILTER_OPTIONS: readonly { value: TodaySessionFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'completed', label: 'Registradas' },
];

export const TeacherTodayScreen: React.FC = () => {
  const router = useRouter();
  const { user } = useAuth();
  const { colors } = useTheme();
  const {
    todayIso,
    sessions,
    counts,
    filter,
    setFilter,
    isLoading,
    isRefreshing,
    error,
    refresh,
  } = useTeacherTodaySessions();

  if (isLoading) {
    return <PageLoader fullScreen message="Cargando tus clases de hoy..." />;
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
          eyebrow="MI JORNADA"
          title={`Hola, ${user?.firstName || 'docente'}.`}
          subtitle={`Sesiones programadas para hoy (${todayIso}).`}
        />

        <View style={styles.statsGrid}>
          <View style={styles.statCol}>
            <StatCard label="Total hoy" value={counts.total} />
          </View>
          <View style={styles.statCol}>
            <StatCard label="Pendientes" value={counts.pending} tone="primary" />
          </View>
          <View style={styles.statCol}>
            <StatCard label="Registradas" value={counts.completed} tone="success" />
          </View>
        </View>

        <SegmentedControl
          options={FILTER_OPTIONS}
          value={filter}
          onChange={setFilter}
        />

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
          </View>
        ) : null}

        {sessions.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Calendar size={30} color={colors.textMuted} />
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              Sin sesiones en esta vista
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Desliza hacia abajo para actualizar o revisa tu horario semanal.
            </Text>
          </Card>
        ) : (
          <View style={styles.list}>
            {sessions.map((ses) => (
              <SessionCard
                key={ses.id}
                session={ses}
                onPress={(item) => router.push(`/sessions/${item.id}/attendance`)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: 110,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCol: {
    flex: 1,
  },
  errorBox: {
    padding: spacing.md,
    borderRadius: radii.md,
  },
  errorText: {
    fontSize: 13,
  },
  list: {
    gap: spacing.md,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
    gap: spacing.sm,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: 12,
    textAlign: 'center',
  },
});
