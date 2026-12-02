import { useCallback, useEffect, useMemo, useState } from 'react';
import { getApiErrorMessage } from '@/shared/types/api.types';
import type { SessionItem } from '../interfaces/sessions.types';
import { sessionsService } from '../services/sessions.service';

export type TodaySessionFilter = 'all' | 'pending' | 'completed';

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function useTeacherTodaySessions() {
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [filter, setFilter] = useState<TodaySessionFilter>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const todayIso = getLocalTodayIso();

  const fetchSessions = useCallback(async () => {
    try {
      const res = await sessionsService.getSessions({
        startDate: todayIso,
        endDate: todayIso,
        limit: 50,
      });
      const sorted = [...(res.data ?? [])].sort((a, b) =>
        a.startTime.localeCompare(b.startTime),
      );
      setSessions(sorted);
      setError(null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudieron cargar tus clases de hoy.'));
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [todayIso]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void fetchSessions();
    });
    return () => {
      cancelled = true;
    };
  }, [fetchSessions]);

  const refresh = () => {
    setIsRefreshing(true);
    void fetchSessions();
  };

  const counts = useMemo(() => {
    const completed = sessions.filter((s) => s.status === 'completed').length;
    const pending = sessions.filter((s) => s.status === 'scheduled').length;
    return {
      total: sessions.length,
      completed,
      pending,
    };
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    if (filter === 'completed') {
      return sessions.filter((s) => s.status === 'completed');
    }
    if (filter === 'pending') {
      return sessions.filter((s) => s.status === 'scheduled');
    }
    return sessions;
  }, [sessions, filter]);

  return {
    todayIso,
    sessions: filteredSessions,
    counts,
    filter,
    setFilter,
    isLoading,
    isRefreshing,
    error,
    refresh,
  };
}
