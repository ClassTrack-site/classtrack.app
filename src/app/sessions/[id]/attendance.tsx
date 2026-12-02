import { useLocalSearchParams } from 'expo-router';
import { AttendanceSheetScreen } from '@/features/attendance';

export default function SessionAttendanceRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <AttendanceSheetScreen sessionId={String(id ?? '')} />;
}
