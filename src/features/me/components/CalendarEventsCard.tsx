import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Badge, Card } from '@/shared/components/ui';
import { useTheme } from '@/shared/hooks/useTheme';
import { spacing } from '@/theme';

interface CalendarEventItem {
  id: string;
  name: string;
  startDate: string | Date;
  isNonTeachingDay: boolean;
}

interface CalendarEventsCardProps {
  events: CalendarEventItem[];
}

export const CalendarEventsCard: React.FC<CalendarEventsCardProps> = ({ events }) => {
  const { colors } = useTheme();
  if (events.length === 0) return null;

  return (
    <Card style={styles.calCard}>
      <Text style={[styles.calTitle, { color: colors.textPrimary }]}>
        Próximos eventos del colegio
      </Text>
      {events.slice(0, 4).map((ev) => (
        <View key={ev.id} style={[styles.calRow, { borderTopColor: colors.border }]}>
          <View style={styles.calText}>
            <Text style={[styles.calName, { color: colors.textPrimary }]}>{ev.name}</Text>
            <Text style={[styles.calDate, { color: colors.textSecondary }]}>
              {String(ev.startDate).slice(0, 10)}
            </Text>
          </View>
          <Badge size="sm" variant={ev.isNonTeachingDay ? 'warning' : 'neutral'}>
            {ev.isNonTeachingDay ? 'No lectivo' : 'Evento'}
          </Badge>
        </View>
      ))}
    </Card>
  );
};

const styles = StyleSheet.create({
  calCard: { gap: spacing.md },
  calTitle: { fontSize: 15, fontWeight: '700' },
  calRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
  },
  calText: { flex: 1, gap: 2 },
  calName: { fontSize: 14, fontWeight: '600' },
  calDate: { fontSize: 12, fontVariant: ['tabular-nums'] },
});
