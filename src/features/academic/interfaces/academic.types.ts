export interface AcademicGroup {
  id: string;
  name: string;
  grade: string;
  schoolYear: number;
  directorId?: string | null;
  directorFirstName?: string | null;
  directorLastName?: string | null;
  studentCount: number;
}

export interface GroupEnrollmentItem {
  id: string;
  documentNumber: string;
  documentType: string;
  firstName: string;
  lastName: string;
  email: string;
  enrollmentStartDate: string;
}

export interface StudentContactProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  documentType: string;
  phone?: string | null;
  address?: string | null;
  guardianEmail?: string | null;
  guardianPhone?: string | null;
}

export interface CalendarEventItem {
  id: string;
  name: string;
  type: string;
  startDate: string;
  endDate: string;
  isNonTeachingDay: boolean;
  isActive: boolean;
}
