import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/shared/hooks/useAuth';
import { getApiErrorMessage } from '@/shared/types/api.types';
import type { ScheduleItem } from '../interfaces/schedules.types';
import { schedulesService } from '../services/schedules.service';

function getInitialWeekday(): number {
  const jsDay = new Date().getDay();
  return jsDay >= 1 && jsDay <= 5 ? jsDay : 1;
}

export function useTeacherSchedule() {
  const { activeProfile } = useAuth();
  const teacherId = activeProfile?.userId;

  const [selectedDay, setSelectedDay] = useState<number>(getInitialWeekday);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSchedule = useCallback(async () => {
    try {
      const res = await schedulesService.getSchedules({ teacherId, limit: 100 });
      setSchedules(res.data ?? []);
      setError(null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo cargar tu horario semanal.'));
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [teacherId]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadSchedule();
    });
    return () => {
      cancelled = true;
    };
  }, [loadSchedule]);

  const refresh = () => {
    setIsRefreshing(true);
    void loadSchedule();
  };

  const daySchedules = useMemo(
    () =>
      schedules
        .filter((s) => s.dayOfWeek === selectedDay)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [schedules, selectedDay],
  );

  return {
    selectedDay,
    setSelectedDay,
    daySchedules,
    isLoading,
    isRefreshing,
    error,
    refresh,
  };
}
