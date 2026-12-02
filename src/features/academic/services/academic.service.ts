import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { apiClient } from '@/shared/services/api/apiClient';
import type { PaginatedResponse } from '@/shared/types/api.types';
import type {
  AcademicGroup,
  CalendarEventItem,
  GroupEnrollmentItem,
  StudentContactProfile,
} from '../interfaces/academic.types';

export const academicService = {
  async getGroups(page = 1, limit = 100): Promise<PaginatedResponse<AcademicGroup>> {
    const response = await apiClient.get<PaginatedResponse<AcademicGroup>>('/academic/groups', {
      params: { page, limit },
    });
    return response.data;
  },

  async getGroupEnrollments(
    groupId: string,
    page = 1,
    limit = 100,
  ): Promise<PaginatedResponse<GroupEnrollmentItem>> {
    const response = await apiClient.get<PaginatedResponse<GroupEnrollmentItem>>(
      `/academic/enrollments/group/${groupId}`,
      { params: { page, limit } },
    );
    return response.data;
  },

  async getCalendarEvents(page = 1, limit = 20): Promise<PaginatedResponse<CalendarEventItem>> {
    const response = await apiClient.get<PaginatedResponse<CalendarEventItem>>(
      '/academic/calendar',
      { params: { page, limit } },
    );
    return response.data;
  },

  async getStudentProfile(studentId: string): Promise<StudentContactProfile> {
    const response = await apiClient.get<StudentContactProfile>(`/users/${studentId}`);
    return response.data;
  },

  async shareStudentBoletin(
    studentId: string,
    filename: string,
    startDate: string,
    endDate: string,
  ): Promise<void> {
    const response = await apiClient.post<ArrayBuffer>(
      `/reports/student/${studentId}/excel`,
      { startDate, endDate },
      { responseType: 'arraybuffer' },
    );
    const bytes = new Uint8Array(response.data);
    const localFile = new File(Paths.cache, filename);
    localFile.write(bytes);

    const canShare = await Sharing.isAvailableAsync();
    if (!canShare) {
      throw new Error('No hay aplicación disponible en el dispositivo para abrir el boletín.');
    }
    await Sharing.shareAsync(localFile.uri, {
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      dialogTitle: 'Compartir boletín de asistencia',
    });
  },
};
