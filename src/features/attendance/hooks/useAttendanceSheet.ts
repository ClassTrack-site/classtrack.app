import { useCallback, useEffect, useMemo, useState } from 'react';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { getApiErrorMessage, type PaginationMeta } from '@/shared/types/api.types';
import type {
  AttendanceAuditLog,
  EditableAttendanceStatus,
  SaveAttendanceRecord,
  StudentAttendanceItem,
} from '../interfaces/attendance.types';
import { attendanceService } from '../services/attendance.service';

export interface AttendanceDraftEntry {
  status: EditableAttendanceStatus | 'unregistered';
  remarks: string;
}

export function useAttendanceSheet(sessionId: string) {
  const [session, setSession] = useState<SessionItem | null>(null);
  const [students, setStudents] = useState<StudentAttendanceItem[]>([]);
  const [draft, setDraft] = useState<Record<string, AttendanceDraftEntry>>({});
  const [auditLogs, setAuditLogs] = useState<AttendanceAuditLog[]>([]);
  const [auditMeta, setAuditMeta] = useState<PaginationMeta | null>(null);
  const [activeTab, setActiveTab] = useState<'sheet' | 'audit'>('sheet');
  const [reason, setReason] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    if (!sessionId) {
      setIsLoading(false);
      return;
    }
    try {
      const [ses, sheet, audit] = await Promise.all([
        sessionsService.getSessionById(sessionId),
        attendanceService.getSessionAttendance(sessionId),
        attendanceService.getAttendanceAudit(sessionId, { page: 1, limit: 20 }).catch(() => null),
      ]);

      setSession(ses);
      setStudents(sheet.students ?? []);
      const initial: Record<string, AttendanceDraftEntry> = {};
      for (const st of sheet.students ?? []) {
        initial[st.studentId] = {
          status: st.status,
          remarks: st.remarks ?? '',
        };
      }
      setDraft(initial);
      setAuditLogs(audit?.data ?? []);
      setAuditMeta(audit?.meta ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo cargar la planilla de asistencia.'));
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadAll();
    });
    return () => {
      cancelled = true;
    };
  }, [loadAll]);

  const hasSavedRecords = useMemo(
    () => students.some((st) => st.recordId !== null),
    [students],
  );

  const summary = useMemo(() => {
    let presents = 0;
    let lates = 0;
    let absents = 0;
    let excused = 0;
    let unregistered = 0;
    for (const st of students) {
      const current = draft[st.studentId]?.status ?? st.status;
      if (current === 'present') presents += 1;
      else if (current === 'late') lates += 1;
      else if (current === 'absent') absents += 1;
      else if (current === 'excused') excused += 1;
      else unregistered += 1;
    }
    return { total: students.length, presents, lates, absents, excused, unregistered };
  }, [students, draft]);

  const setStudentStatus = (studentId: string, status: EditableAttendanceStatus) => {
    setSaveMessage(null);
    setError(null);
    setDraft((prev) => ({
      ...prev,
      [studentId]: { status, remarks: prev[studentId]?.remarks ?? '' },
    }));
  };

  const setStudentRemark = (studentId: string, remarks: string) => {
    setSaveMessage(null);
    setDraft((prev) => ({
      ...prev,
      [studentId]: { status: prev[studentId]?.status ?? 'unregistered', remarks },
    }));
  };

  const markAllPresent = () => {
    setSaveMessage(null);
    setDraft((prev) => {
      const next = { ...prev };
      for (const st of students) {
        next[st.studentId] = { status: 'present', remarks: prev[st.studentId]?.remarks ?? '' };
      }
      return next;
    });
  };

  const saveAttendance = async () => {
    const records: SaveAttendanceRecord[] = [];
    for (const st of students) {
      const entry = draft[st.studentId];
      if (!entry || entry.status === 'unregistered') {
        setError(`Falta marcar el estado de ${st.firstName} ${st.lastName}.`);
        return;
      }
      records.push({
        studentId: st.studentId,
        status: entry.status,
        remarks: entry.remarks.trim() || undefined,
      });
    }

    if (hasSavedRecords && !reason.trim()) {
      setError('Ingresa un motivo para actualizar una asistencia ya registrada.');
      return;
    }

    try {
      setIsSaving(true);
      setError(null);
      const res = await attendanceService.saveSessionAttendance(sessionId, {
        records,
        reason: reason.trim() || undefined,
      });
      setSaveMessage(res.warning ? `${res.message} (${res.warning})` : res.message);
      setReason('');
      await loadAll();
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No se pudo guardar la asistencia.'));
    } finally {
      setIsSaving(false);
    }
  };

  return {
    session,
    students,
    draft,
    summary,
    hasSavedRecords,
    auditLogs,
    auditMeta,
    activeTab,
    setActiveTab,
    reason,
    setReason,
    isLoading,
    isSaving,
    error,
    saveMessage,
    setStudentStatus,
    setStudentRemark,
    markAllPresent,
    saveAttendance,
  };
}
