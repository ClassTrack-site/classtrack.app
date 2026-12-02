import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronRight, Clock, MapPin } from 'lucide-react-native';
import { Badge, Card, type BadgeVariant } from '@/shared/components/ui';
import { getSubjectColorStyle } from '@/shared/constants/subjectColors';
import { useTheme } from '@/shared/hooks/useTheme';
import { spacing } from '@/theme';
import type { SessionItem } from '../interfaces/sessions.types';

interface SessionCardProps {
  session: SessionItem;
  onPress: (session: SessionItem) => void;
}

const STATUS_META: Record<
  SessionItem['status'],
  { label: string; variant: BadgeVariant }
> = {
  scheduled: { label: 'Pendiente', variant: 'sky' },
  completed: { label: 'Registrada', variant: 'present' },
  cancelled: { label: 'Cancelada', variant: 'absent' },
  rescheduled: { label: 'Reprogramada', variant: 'warning' },
};

export const SessionCard: React.FC<SessionCardProps> = ({ session, onPress }) => {
  const { colors } = useTheme();
  const palette = getSubjectColorStyle(session.subjectName, colors);
  const statusMeta = STATUS_META[session.status] ?? {
    label: session.status,
    variant: 'neutral',
  };
  const blocked = session.status === 'cancelled' || session.status === 'rescheduled';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir asistencia de ${session.subjectName} en ${session.groupName}`}
      disabled={blocked}
      onPress={() => onPress(session)}
      style={({ pressed }) => [pressed && !blocked && styles.pressed]}
    >
      <Card padded={false} style={[styles.card, blocked && styles.blocked]}>
        <View style={[styles.accentBar, { backgroundColor: palette.bar }]} />

        <View style={styles.body}>
          <View style={styles.content}>
            <View style={styles.topRow}>
              <Text style={[styles.groupText, { color: colors.textSecondary }]}>
                {session.groupName} · Grado {session.grade}
              </Text>
              <Badge variant={statusMeta.variant} size="sm">
                {statusMeta.label}
              </Badge>
            </View>

            <Text
              style={[styles.subjectText, { color: palette.title }]}
              numberOfLines={1}
            >
              {session.subjectName}
            </Text>

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Clock size={13} color={colors.textSecondary} />
                <Text style={[styles.metaText, { color: colors.textBody }]}>
                  {session.startTime.slice(0, 5)}–{session.endTime.slice(0, 5)}
                </Text>
              </View>
              <View style={styles.metaItem}>
                <MapPin size={13} color={colors.textSecondary} />
                <Text
                  style={[styles.metaText, { color: colors.textBody }]}
                  numberOfLines={1}
                >
                  {session.classroomName}
                </Text>
              </View>
            </View>
          </View>

          {!blocked ? (
            <View style={styles.chevronBox}>
              <ChevronRight size={18} color={colors.textMuted} />
            </View>
          ) : null}
        </View>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.85,
  },
  card: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  blocked: {
    opacity: 0.55,
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: spacing.md,
  },
  content: {
    flex: 1,
    gap: 5,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  groupText: {
    fontSize: 12,
    fontWeight: '600',
  },
  subjectText: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  chevronBox: {
    paddingLeft: spacing.xs,
  },
});
