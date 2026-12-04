import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Building2, Fingerprint, KeyRound, LogOut, Palette } from 'lucide-react-native';
import { Button, Card, PageHeader, SegmentedControl } from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import type { ThemePreference } from '@/shared/services/storage/secureStorage';
import { isTeacherRole } from '@/shared/types/auth.types';
import { radii, spacing } from '@/theme';
import { AppUpdateSection } from '../components/AppUpdateSection';
import { ChangePasswordSheet } from '../components/ChangePasswordSheet';
import { ProfileIdentityCard } from '../components/ProfileIdentityCard';
import { SchoolSwitcherSheet } from '../components/SchoolSwitcherSheet';

const THEME_OPTIONS: readonly { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Sistema' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
];

export const ProfileScreen: React.FC = () => {
  const { colors, preference, setPreference } = useTheme();
  const {
    user, activeProfile, availableProfiles, isBiometricSupported,
    isBiometricEnabled, switchProfile, toggleBiometric, logout,
  } = useAuth();

  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);

  const isTeacher = isTeacherRole(activeProfile?.role);
  const isDirector =
    isTeacher &&
    (activeProfile?.role === 'group_director' || Boolean(activeProfile?.isGroupDirector));
  const roleLabel = isTeacher
    ? isDirector
      ? 'Docente · Director de grupo'
      : 'Docente'
    : activeProfile?.role === 'student'
      ? 'Estudiante'
      : activeProfile?.role || 'Usuario';

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <PageHeader eyebrow="MI CUENTA" title="Perfil y seguridad." />

        <ProfileIdentityCard
          firstName={user?.firstName}
          lastName={user?.lastName}
          email={user?.email}
          roleLabel={roleLabel}
          schoolName={activeProfile?.schoolName}
        />

        {!isTeacher && activeProfile?.role !== 'student' ? (
          <Card tone="softBlue" style={styles.sectionCard}>
            <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
              Vista administrativa en versión web
            </Text>
            <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
              Esta app móvil es para docentes, directores y estudiantes. Usa ClassTrack Web para gestión institucional.
            </Text>
          </Card>
        ) : null}

        {availableProfiles.length > 0 ? (
          <Card style={styles.sectionCard}>
            <View style={styles.rowBetween}>
              <View style={styles.rowLeft}>
                <View style={[styles.iconTile, { backgroundColor: colors.primarySoft }]}>
                  <Building2 size={18} color={colors.primaryHover} />
                </View>
                <View style={styles.rowText}>
                  <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                    Institución activa
                  </Text>
                  <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                    {activeProfile?.schoolName}
                  </Text>
                </View>
              </View>
              {availableProfiles.length > 1 ? (
                <Button size="sm" variant="subtle" onPress={() => setIsSwitcherOpen(true)}>
                  Cambiar
                </Button>
              ) : null}
            </View>
          </Card>
        ) : null}

        <Card style={styles.sectionCard}>
          <View style={styles.rowLeft}>
            <Palette size={16} color={colors.primary} />
            <Text style={[styles.eyebrow, { color: colors.textMuted }]}>APARIENCIA</Text>
          </View>
          <SegmentedControl
            options={THEME_OPTIONS}
            value={preference}
            onChange={setPreference}
          />
        </Card>

        <Card style={styles.sectionCard}>
          <Text style={[styles.eyebrow, { color: colors.textMuted }]}>SEGURIDAD</Text>
          {isBiometricSupported ? (
            <>
              <View style={styles.rowBetween}>
                <View style={styles.rowLeft}>
                  <Fingerprint size={18} color={colors.primary} />
                  <View style={styles.rowText}>
                    <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
                      Bloqueo biométrico
                    </Text>
                    <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                      Solicitar huella o Face ID al abrir ClassTrack
                    </Text>
                  </View>
                </View>
                <Switch
                  value={isBiometricEnabled}
                  onValueChange={(next) => void toggleBiometric(next)}
                  trackColor={{ false: colors.surfaceMuted, true: colors.primary }}
                  thumbColor={colors.surface}
                />
              </View>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            </>
          ) : null}

          <View style={styles.rowBetween}>
            <View style={styles.rowLeft}>
              <KeyRound size={18} color={colors.textBody} />
              <View style={styles.rowText}>
                <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>Contraseña</Text>
                <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
                  Actualiza tu clave institucional
                </Text>
              </View>
            </View>
            <Button size="sm" variant="secondary" onPress={() => setIsPasswordOpen(true)}>
              Actualizar
            </Button>
          </View>
        </Card>

        <AppUpdateSection />

        <Button
          variant="dangerSoft"
          leftIcon={<LogOut size={16} color={colors.danger} />}
          onPress={() => void logout()}
        >
          Cerrar sesión
        </Button>
      </ScrollView>

      <ChangePasswordSheet visible={isPasswordOpen} onClose={() => setIsPasswordOpen(false)} />
      <SchoolSwitcherSheet
        visible={isSwitcherOpen}
        profiles={availableProfiles}
        activeSchoolSlug={activeProfile?.schoolSlug}
        onSelect={(slug) => void switchProfile(slug)}
        onClose={() => setIsSwitcherOpen(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 110 },
  sectionCard: { gap: spacing.md },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  iconTile: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { height: 1 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  rowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowSub: { fontSize: 12 },
});
