import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RefreshCw } from 'lucide-react-native';
import { Button, Card } from '@/shared/components/ui';
import { useAppUpdates, type AppUpdateStatus } from '@/shared/hooks/useAppUpdates';
import { useTheme } from '@/shared/hooks/useTheme';
import { spacing } from '@/theme';

function getStatusSubtitle(
  status: AppUpdateStatus,
  channel: string,
  shortUpdateId: string | null,
  errorMessage: string | null,
): string {
  switch (status) {
    case 'checking':
      return 'Buscando actualizaciones en EAS...';
    case 'downloading':
      return 'Descargando nueva versión...';
    case 'ready':
      return 'Actualización descargada y lista para reiniciar.';
    case 'up_to_date':
      return 'Tienes la versión más reciente.';
    case 'unsupported':
      return 'Disponible solo en el APK/IPA compilado (no en Expo Go o Web).';
    case 'error':
      return errorMessage ?? 'No se pudo comprobar actualizaciones.';
    default:
      return shortUpdateId
        ? `Canal ${channel} · Compilación ${shortUpdateId}`
        : `Canal ${channel} · OTA automático activo`;
  }
}

export const AppUpdateSection: React.FC = () => {
  const { colors } = useTheme();
  const {
    currentVersion,
    channel,
    shortUpdateId,
    status,
    errorMessage,
    checkForUpdate,
    applyUpdate,
  } = useAppUpdates(false);

  const isBusy = status === 'checking' || status === 'downloading';
  const subtitle = getStatusSubtitle(status, channel, shortUpdateId, errorMessage);

  return (
    <Card style={styles.card}>
      <Text style={[styles.eyebrow, { color: colors.textMuted }]}>APLICACIÓN</Text>
      <View style={styles.rowBetween}>
        <View style={styles.rowLeft}>
          <RefreshCw size={18} color={colors.primary} />
          <View style={styles.rowText}>
            <Text style={[styles.rowTitle, { color: colors.textPrimary }]}>
              Versión {currentVersion}
            </Text>
            <Text style={[styles.rowSub, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          </View>
        </View>

        {status === 'ready' ? (
          <Button size="sm" variant="primary" onPress={() => void applyUpdate()}>
            Reiniciar
          </Button>
        ) : (
          <Button
            size="sm"
            variant="subtle"
            isLoading={isBusy}
            onPress={() => void checkForUpdate()}
          >
            Buscar
          </Button>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  rowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rowText: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowSub: { fontSize: 12 },
});
