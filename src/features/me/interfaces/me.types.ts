import type { AttendanceStatusType } from '@/features/attendance';
import type { PaginationMeta } from '@/shared/types/api.types';

export interface MyScheduleItem {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  validFrom: string;
  validTo?: string | null;
  groupId: string;
  groupName: string;
  grade: string;
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  classroomId: string;
  classroomName: string;
  teacherFirstName: string;
  teacherLastName: string;
}

export interface MyScheduleResponse {
  groupId: string | null;
  date: string;
  schedules: MyScheduleItem[];
}

export interface MyAttendanceSummary {
  totalSessions: number;
  presents: number;
  absents: number;
  lates: number;
  excused: number;
  unregistered: number;
  attendancePercentage: number;
}

export interface MyAttendanceRecord {
  sessionId: string;
  date: string;
  startTime: string;
  endTime: string;
  groupName: string;
  subjectId: string;
  subjectName: string;
  status: AttendanceStatusType;
  remarks: string | null;
  recordedAt: string | null;
}

export interface MyAttendanceResponse {
  summary: MyAttendanceSummary;
  data: MyAttendanceRecord[];
  meta: PaginationMeta;
}

export interface QueryMyAttendanceParams {
  page?: number;
  limit?: number;
}
