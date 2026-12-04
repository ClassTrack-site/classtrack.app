import { Redirect } from 'expo-router';
import { PageLoader } from '@/shared/components/ui';
import { useAuth } from '@/shared/hooks/useAuth';
import { isTeacherRole } from '@/shared/types/auth.types';

export default function Index() {
  const { isAuthenticated, isLoading, activeProfile } = useAuth();

  if (isLoading) {
    return <PageLoader fullScreen />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  if (activeProfile?.role === 'student') {
    return <Redirect href="/(tabs)/student-schedule" />;
  }

  if (isTeacherRole(activeProfile?.role)) {
    return <Redirect href="/(tabs)/teacher-today" />;
  }

  return <Redirect href="/(tabs)/profile" />;
}
