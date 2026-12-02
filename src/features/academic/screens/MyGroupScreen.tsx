import React from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';
import {
  Badge,
  Card,
  Input,
  PageHeader,
  PageLoader,
  SegmentedControl,
} from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { GroupMemberRow } from '../components/GroupMemberRow';
import { StudentGuardianSheet } from '../components/StudentGuardianSheet';
import { useMyGroupDirector } from '../hooks/useMyGroupDirector';

export const MyGroupScreen: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    group, students, totalStudents, sessions, activeTab, setActiveTab,
    searchQuery, setSearchQuery, selectedStudent, closeStudentSheet,
    guardianProfile, isLoadingProfile, isExporting, isLoading,
    isRefreshing, error, openStudentSheet, exportBoletin, refresh,
  } = useMyGroupDirector();

  if (isLoading) {
    return <PageLoader fullScreen message="Cargando información de tu grupo..." />;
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
          eyebrow="DIRECCIÓN DE GRUPO"
          title={group ? `Grupo ${group.name}` : 'Mi grupo'}
          subtitle={
            group
              ? `Grado ${group.grade} · Año lectivo ${group.schoolYear} · ${totalStudents} estudiantes`
              : 'Sin grupo asignado actualmente'
          }
        />

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft }]}>
            <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
          </View>
        ) : null}

        {!group ? (
          <Card style={styles.emptyCard}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No tienes un grupo asignado como director.
            </Text>
          </Card>
        ) : (
          <>
            <SegmentedControl
              options={[
                { value: 'students', label: `Estudiantes (${totalStudents})` },
                { value: 'sessions', label: `Sesiones (${sessions.length})` },
              ]}
              value={activeTab}
              onChange={setActiveTab}
            />

            {activeTab === 'students' ? (
              <>
                <Input
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Buscar por nombre o documento"
                  leftIcon={<Search size={17} color={colors.textSecondary} />}
                />
                <View style={styles.list}>
                  {students.map((st) => (
                    <GroupMemberRow
                      key={st.id}
                      student={st}
                      onPress={(item) => void openStudentSheet(item)}
                    />
                  ))}
                </View>
              </>
            ) : (
              <View style={styles.list}>
                {sessions.length === 0 ? (
                  <Card style={styles.emptyCard}>
                    <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                      No hay sesiones registradas en los últimos 7 días.
                    </Text>
                  </Card>
                ) : (
                  sessions.map((ses) => (
                    <Pressable
                      key={ses.id}
                      disabled={ses.status === 'cancelled' || ses.status === 'rescheduled'}
                      onPress={() => router.push(`/sessions/${ses.id}/attendance`)}
                    >
                      <Card style={styles.rowCard}>
                        <View style={styles.rowText}>
                          <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                            {ses.subjectName} · {String(ses.date).slice(0, 10)}
                          </Text>
                          <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                            {ses.startTime.slice(0, 5)}–{ses.endTime.slice(0, 5)} · {ses.classroomName}
                          </Text>
                        </View>
                        <Badge size="sm" variant={ses.status === 'completed' ? 'present' : 'sky'}>
                          {ses.status === 'completed' ? 'Registrada' : 'Programada'}
                        </Badge>
                      </Card>
                    </Pressable>
                  ))
                )}
              </View>
            )}
          </>
        )}
      </ScrollView>

      <StudentGuardianSheet
        student={selectedStudent}
        profile={guardianProfile}
        isLoading={isLoadingProfile}
        isExporting={isExporting}
        onClose={closeStudentSheet}
        onExportBoletin={(st) => void exportBoletin(st)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 110 },
  errorBox: { padding: spacing.md, borderRadius: radii.md },
  errorText: { fontSize: 13 },
  emptyCard: { paddingVertical: spacing.xxl, alignItems: 'center' },
  emptyText: { fontSize: 13, textAlign: 'center' },
  list: { gap: spacing.sm },
  rowCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowSub: { fontSize: 12, fontVariant: ['tabular-nums'] },
});
