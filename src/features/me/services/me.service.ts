import { apiClient } from '@/shared/services/api/apiClient';
import type {
  MyAttendanceResponse,
  MyScheduleResponse,
  QueryMyAttendanceParams,
} from '../interfaces/me.types';

export const meService = {
  async getMySchedule(dayOfWeek?: number): Promise<MyScheduleResponse> {
    const params = dayOfWeek ? { dayOfWeek } : undefined;
    const response = await apiClient.get<MyScheduleResponse>('/me/schedule', { params });
    return response.data;
  },

  async getMyAttendance(params?: QueryMyAttendanceParams): Promise<MyAttendanceResponse> {
    const response = await apiClient.get<MyAttendanceResponse>('/me/attendance', { params });
    return response.data;
  },
};
