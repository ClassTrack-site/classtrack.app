import type { PaginatedResponse } from '@/shared/types/api.types';

export type AttendanceStatusType = 'present' | 'absent' | 'late' | 'excused' | 'unregistered';
export type EditableAttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface StudentAttendanceItem {
  studentId: string;
  documentNumber: string;
  documentType: string;
  firstName: string;
  lastName: string;
  email: string;
  recordId: string | null;
  status: AttendanceStatusType;
  remarks: string | null;
  recordedAt: string | null;
}

export interface AttendanceSummary {
  totalStudents: number;
  presents: number;
  absents: number;
  lates: number;
  excused: number;
  unregistered: number;
  attendancePercentage: number;
}

export interface SessionAttendanceResponse {
  sessionId: string;
  sessionDate: string;
  sessionStatus: string;
  summary: AttendanceSummary;
  students: StudentAttendanceItem[];
}

export interface SaveAttendanceRecord {
  studentId: string;
  status: EditableAttendanceStatus;
  remarks?: string;
}

export interface SaveSessionAttendancePayload {
  records: SaveAttendanceRecord[];
  reason?: string;
}

export interface SaveSessionAttendanceResponse {
  message: string;
  sessionId: string;
  recordsSaved: number;
  warning?: string;
}

export interface AttendanceAuditLog {
  id: string;
  previousStatus: string;
  newStatus: string;
  reason: string;
  modifiedAt: string;
  sessionId: string;
  studentDocument: string;
  studentFirstName: string;
  studentLastName: string;
  modifiedByFirstName: string;
  modifiedByLastName: string;
  modifiedByRole: string;
}

export type AttendanceAuditResponse = PaginatedResponse<AttendanceAuditLog>;
