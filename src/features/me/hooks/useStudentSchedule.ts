import { useCallback, useEffect, useMemo, useState } from 'react';
import { academicService, type CalendarEventItem } from '@/features/academic';
import { getApiErrorMessage } from '@/shared/types/api.types';
import type { MyScheduleItem } from '../interfaces/me.types';
import { meService } from '../services/me.service';

function getInitialDay(): number {
  const jsDay = new Date().getDay();
  return jsDay >= 1 && jsDay <= 6 ? jsDay : 1;
}

export function useStudentSchedule() {
  const [selectedDay, setSelectedDay] = useState<number>(getInitialDay);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [referenceDate, setReferenceDate] = useState<string>('');
  const [schedules, setSchedules] = useState<MyScheduleItem[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const [scheduleRes, calRes] = await Promise.all([
        meService.getMySchedule(),
        academicService.getCalendarEvents(1, 10).catch(() => null),
      ]);

      setGroupId(scheduleRes.groupId);
      setReferenceDate(scheduleRes.date);
      setSchedules(scheduleRes.schedules ?? []);
      setCalendarEvents((calRes?.data ?? []).filter((e) => e.isActive));
      setError(null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo cargar tu horario semanal.'));
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadData();
    });
    return () => {
      cancelled = true;
    };
  }, [loadData]);

  const refresh = () => {
    setIsRefreshing(true);
    void loadData();
  };

  const daySchedules = useMemo(
    () =>
      schedules
        .filter((item) => item.dayOfWeek === selectedDay)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [schedules, selectedDay],
  );

  const primaryGroupName = schedules[0]?.groupName ?? '';

  return {
    selectedDay,
    setSelectedDay,
    groupId,
    referenceDate,
    primaryGroupName,
    daySchedules,
    calendarEvents,
    isLoading,
    isRefreshing,
    error,
    refresh,
  };
}
