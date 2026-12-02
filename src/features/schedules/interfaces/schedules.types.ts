export interface ScheduleItem {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  validFrom: string;
  validTo?: string | null;
  isActive: boolean;
  classroomId: string;
  classroomName: string;
  classroomCapacity: number;
  groupId: string;
  groupName: string;
  grade: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherFirstName: string;
  teacherLastName: string;
}

export interface QueryScheduleParams {
  groupId?: string;
  teacherId?: string;
  dayOfWeek?: number;
  page?: number;
  limit?: number;
}
