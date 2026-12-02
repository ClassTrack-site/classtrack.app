import { useCallback, useEffect, useMemo, useState } from 'react';
import { sessionsService, type SessionItem } from '@/features/sessions';
import { useAuth } from '@/shared/hooks/useAuth';
import { getApiErrorMessage } from '@/shared/types/api.types';
import type {
  AcademicGroup,
  GroupEnrollmentItem,
  StudentContactProfile,
} from '../interfaces/academic.types';
import { academicService } from '../services/academic.service';

export function useMyGroupDirector() {
  const { activeProfile } = useAuth();
  const directorUserId = activeProfile?.userId;

  const [group, setGroup] = useState<AcademicGroup | null>(null);
  const [students, setStudents] = useState<GroupEnrollmentItem[]>([]);
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [activeTab, setActiveTab] = useState<'students' | 'sessions'>('students');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<GroupEnrollmentItem | null>(null);
  const [guardianProfile, setGuardianProfile] = useState<StudentContactProfile | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadGroupData = useCallback(async () => {
    try {
      const groupsRes = await academicService.getGroups(1, 100);
      const list = groupsRes.data ?? [];
      const directed = list.find((g) => g.directorId === directorUserId) ?? list[0] ?? null;

      if (!directed) {
        setGroup(null);
        setError(null);
        return;
      }
      setGroup(directed);

      const todayIso = new Date().toISOString().slice(0, 10);
      const weekAgoIso = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);

      const [enrollmentsRes, sessionsRes] = await Promise.all([
        academicService.getGroupEnrollments(directed.id, 1, 100),
        sessionsService
          .getSessions({
            groupId: directed.id,
            startDate: weekAgoIso,
            endDate: todayIso,
            limit: 30,
          })
          .catch(() => null),
      ]);
      setStudents(enrollmentsRes.data ?? []);
      setSessions(sessionsRes?.data ?? []);
      setError(null);
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible cargar la información de tu grupo.'));
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [directorUserId]);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadGroupData();
    });
    return () => {
      cancelled = true;
    };
  }, [loadGroupData]);

  const refresh = () => {
    setIsRefreshing(true);
    void loadGroupData();
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (st) =>
        `${st.firstName} ${st.lastName}`.toLowerCase().includes(q) ||
        st.documentNumber.toLowerCase().includes(q),
    );
  }, [students, searchQuery]);

  const openStudentSheet = async (st: GroupEnrollmentItem) => {
    setSelectedStudent(st);
    setGuardianProfile(null);
    try {
      setIsLoadingProfile(true);
      const profile = await academicService.getStudentProfile(st.id);
      setGuardianProfile(profile);
    } catch {
      setGuardianProfile(null);
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const exportBoletin = async (st: GroupEnrollmentItem) => {
    try {
      setIsExporting(true);
      setError(null);
      const year = group?.schoolYear ?? new Date().getFullYear();
      const todayIso = new Date().toISOString().slice(0, 10);
      const cleanName = `${st.firstName}_${st.lastName}`.replace(/\s+/g, '_');
      await academicService.shareStudentBoletin(
        st.id,
        `Boletin_${cleanName}.xlsx`,
        `${year}-01-01`,
        todayIso,
      );
    } catch (err: unknown) {
      setError(getApiErrorMessage(err, 'No fue posible descargar el boletín del estudiante.'));
    } finally {
      setIsExporting(false);
    }
  };

  return {
    group,
    students: filteredStudents,
    totalStudents: students.length,
    sessions,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedStudent,
    closeStudentSheet: () => setSelectedStudent(null),
    guardianProfile,
    isLoadingProfile,
    isExporting,
    isLoading,
    isRefreshing,
    error,
    openStudentSheet,
    exportBoletin,
    refresh,
  };
}
