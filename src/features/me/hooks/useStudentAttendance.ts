import { useCallback, useEffect, useState } from 'react';
import { getApiErrorMessage } from '@/shared/types/api.types';
import type { MyAttendanceRecord, MyAttendanceSummary } from '../interfaces/me.types';
import { meService } from '../services/me.service';

export function useStudentAttendance() {
  const [summary, setSummary] = useState<MyAttendanceSummary | null>(null);
  const [records, setRecords] = useState<MyAttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const res = await meService.getMyAttendance({ page: 1, limit: 50 });
      setSummary(res.summary);
      setRecords(res.data ?? []);
      setError(null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo cargar tu historial de asistencia.'));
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

  return {
    summary,
    records,
    isLoading,
    isRefreshing,
    error,
    refresh,
  };
}
