import React from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { FileSpreadsheet, Mail, Phone } from 'lucide-react-native';
import { BottomSheet, Button, Card, PageLoader } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { spacing } from '@/theme';
import type {
  GroupEnrollmentItem,
  StudentContactProfile,
} from '../interfaces/academic.types';

interface StudentGuardianSheetProps {
  student: GroupEnrollmentItem | null;
  profile: StudentContactProfile | null;
  isLoading: boolean;
  isExporting: boolean;
  onClose: () => void;
  onExportBoletin: (student: GroupEnrollmentItem) => void;
}

export const StudentGuardianSheet: React.FC<StudentGuardianSheetProps> = ({
  student,
  profile,
  isLoading,
  isExporting,
  onClose,
  onExportBoletin,
}) => {
  const { colors } = useTheme();

  return (
    <BottomSheet
      visible={Boolean(student)}
      onClose={onClose}
      title="Acudiente"
      subtitle={
        student
          ? `${student.firstName} ${student.lastName} · ${student.documentType} ${student.documentNumber}`
          : undefined
      }
    >
      {isLoading ? (
        <PageLoader message="Consultando ficha de acudiente..." />
      ) : (
        <View style={styles.content}>
          <Card tone="subtle" style={styles.infoCard}>
            <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
              ACUDIENTE Y CONTACTO
            </Text>
            <Text style={[styles.rowText, { color: colors.textBody }]}>
              Correo acudiente: {profile?.guardianEmail || 'No registrado'}
            </Text>
            <Text style={[styles.rowText, { color: colors.textBody }]}>
              Teléfono acudiente: {profile?.guardianPhone || 'No registrado'}
            </Text>
            <Text style={[styles.rowText, { color: colors.textBody }]}>
              Teléfono estudiante: {profile?.phone || 'No registrado'}
            </Text>
            <Text style={[styles.rowText, { color: colors.textBody }]}>
              Dirección: {profile?.address || 'No registrada'}
            </Text>
          </Card>

          <View style={styles.quickRow}>
            {profile?.guardianPhone ? (
              <Button
                variant="subtle"
                style={styles.flex}
                leftIcon={<Phone size={16} color={colors.primaryHover} />}
                onPress={() => void Linking.openURL(`tel:${profile.guardianPhone}`)}
              >
                Llamar acudiente
              </Button>
            ) : null}

            {profile?.guardianEmail ? (
              <Button
                variant="subtle"
                style={styles.flex}
                leftIcon={<Mail size={16} color={colors.primaryHover} />}
                onPress={() => void Linking.openURL(`mailto:${profile.guardianEmail}`)}
              >
                Enviar correo
              </Button>
            ) : null}
          </View>

          {student ? (
            <Button
              variant="primary"
              isLoading={isExporting}
              leftIcon={<FileSpreadsheet size={16} color={colors.onPrimary} />}
              onPress={() => onExportBoletin(student)}
            >
              Exportar boletín Excel
            </Button>
          ) : null}
        </View>
      )}
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  infoCard: { gap: 6 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  rowText: { fontSize: 13 },
  quickRow: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
