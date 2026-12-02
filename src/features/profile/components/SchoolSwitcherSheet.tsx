import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { BottomSheet, Card } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import type { UserSchoolProfile } from '@/shared/types/auth.types';
import { spacing } from '@/theme';

interface SchoolSwitcherSheetProps {
  visible: boolean;
  profiles: UserSchoolProfile[];
  activeSchoolSlug?: string;
  onSelect: (schoolSlug: string) => void;
  onClose: () => void;
}

export const SchoolSwitcherSheet: React.FC<SchoolSwitcherSheetProps> = ({
  visible,
  profiles,
  activeSchoolSlug,
  onSelect,
  onClose,
}) => {
  const { colors } = useTheme();

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Cambiar colegio"
      subtitle="Selecciona la institución activa para esta sesión"
    >
      <View style={styles.list}>
        {profiles.map((profile) => {
          const isCurrent = profile.schoolSlug === activeSchoolSlug;
          return (
            <Pressable
              key={`${profile.schoolId}-${profile.userId}`}
              onPress={() => {
                onSelect(profile.schoolSlug);
                onClose();
              }}
            >
              <Card
                tone={isCurrent ? 'softBlue' : 'default'}
                style={styles.itemCard}
              >
                <View style={styles.itemText}>
                  <Text style={[styles.schoolName, { color: colors.textPrimary }]}>
                    {profile.schoolName}
                  </Text>
                  <Text style={[styles.roleText, { color: colors.textSecondary }]}>
                    {profile.role === 'teacher'
                      ? profile.isGroupDirector
                        ? 'Docente · Director de grupo'
                        : 'Docente'
                      : profile.role === 'student'
                        ? 'Estudiante'
                        : profile.role}
                  </Text>
                </View>
                {isCurrent ? <Check size={18} color={colors.primary} /> : null}
              </Card>
            </Pressable>
          );
        })}
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  itemText: { flex: 1, gap: 2 },
  schoolName: { fontSize: 15, fontWeight: '600' },
  roleText: { fontSize: 12 },
});
