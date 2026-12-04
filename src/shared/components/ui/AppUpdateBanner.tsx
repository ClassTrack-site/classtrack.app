import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RefreshCw, X } from 'lucide-react-native';
import { useAppUpdates } from '@/shared/hooks/useAppUpdates';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';
import { GlassSurface } from './GlassSurface';

export const AppUpdateBanner: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { status, isDismissed, dismissBanner, applyUpdate } = useAppUpdates(true);

  if (status !== 'ready' || isDismissed) {
    return null;
  }

  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { top: insets.top + spacing.sm }]}>
      <GlassSurface isInteractive style={styles.pill}>
        <View style={[styles.iconBox, { backgroundColor: colors.primarySoft }]}>
          <RefreshCw size={15} color={colors.primary} />
        </View>
        <Text style={[styles.text, { color: colors.textPrimary }]} numberOfLines={1}>
          Nueva versión lista
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Reiniciar para actualizar ClassTrack"
          onPress={() => void applyUpdate()}
          style={[styles.actionBtn, { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.actionText, { color: colors.onPrimary }]}>Actualizar</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cerrar aviso de actualización"
          onPress={dismissBanner}
          hitSlop={8}
        >
          <X size={16} color={colors.textMuted} />
        </Pressable>
      </GlassSurface>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    zIndex: 40,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radii.pill,
    paddingVertical: 8,
    paddingLeft: 10,
    paddingRight: 12,
  },
  iconBox: {
    width: 28,
    height: 28,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
  },
  actionBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radii.pill,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
