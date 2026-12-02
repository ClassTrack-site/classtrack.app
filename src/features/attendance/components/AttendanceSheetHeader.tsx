import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { GlassSurface } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { radii, spacing } from '@/theme';

interface AttendanceSessionHeaderInfo {
  subjectName: string;
  groupName: string;
  date: string | Date;
  startTime: string;
  endTime: string;
  classroomName: string;
}

interface AttendanceSheetHeaderProps {
  session: AttendanceSessionHeaderInfo | null;
  onBack: () => void;
}

export const AttendanceSheetHeader: React.FC<AttendanceSheetHeaderProps> = ({
  session,
  onBack,
}) => {
  const { colors } = useTheme();

  return (
    <GlassSurface style={styles.topBar}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Volver"
        onPress={onBack}
        style={[styles.backBtn, { backgroundColor: colors.surfaceSubtle }]}
      >
        <ChevronLeft size={20} color={colors.primary} />
      </Pressable>
      <View style={styles.topText}>
        <Text style={[styles.topTitle, { color: colors.textPrimary }]} numberOfLines={1}>
          {session ? `${session.subjectName} · ${session.groupName}` : 'Asistencia'}
        </Text>
        {session ? (
          <Text style={[styles.topSub, { color: colors.textSecondary }]} numberOfLines={1}>
            {String(session.date).slice(0, 10)} · {session.startTime.slice(0, 5)}–
            {session.endTime.slice(0, 5)} · {session.classroomName}
          </Text>
        ) : null}
      </View>
    </GlassSurface>
  );
};

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.xl,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topText: { flex: 1, gap: 2 },
  topTitle: { fontSize: 16, fontWeight: '700' },
  topSub: { fontSize: 12, fontVariant: ['tabular-nums'] },
});
