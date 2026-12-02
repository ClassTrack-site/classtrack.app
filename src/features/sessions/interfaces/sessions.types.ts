import type { PaginatedResponse } from '@/shared/types/api.types';

export interface SessionItem {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  cancellationReason?: string | null;
  originalSessionId?: string | null;
  substituteTeacherId?: string | null;
  directorId?: string | null;
  classroomCapacity?: number;
  groupId: string;
  groupName: string;
  grade: string;
  subjectId: string;
  subjectName: string;
  classroomId: string;
  classroomName: string;
  teacherId: string;
  teacherFirstName: string;
  teacherLastName: string;
}

export type SessionListResponse = PaginatedResponse<SessionItem>;

export interface QuerySessionParams {
  startDate?: string;
  endDate?: string;
  teacherId?: string;
  groupId?: string;
  status?: string;
  page?: number;
  limit?: number;
}
