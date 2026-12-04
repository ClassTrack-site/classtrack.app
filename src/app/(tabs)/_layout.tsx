import React from 'react';
import { Tabs } from 'expo-router';
import { Calendar, CheckCircle2, LayoutGrid, User, Users } from 'lucide-react-native';
import { FloatingGlassTabBar } from '@/shared/components/navigation/FloatingGlassTabBar';
import { useAuth } from '@/shared/hooks/useAuth';
import { useTheme } from '@/shared/hooks/useTheme';
import { isTeacherRole } from '@/shared/types/auth.types';

export default function TabsLayout() {
  const { activeProfile } = useAuth();
  const { colors } = useTheme();
  const role = activeProfile?.role;
  const isTeacher = isTeacherRole(role);
  const isDirector =
    isTeacher && (role === 'group_director' || Boolean(activeProfile?.isGroupDirector));
  const isStudent = role === 'student';

  return (
    <Tabs
      tabBar={(props) => <FloatingGlassTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tabs.Screen
        name="teacher-today"
        options={{
          title: 'Hoy',
          href: isTeacher ? '/(tabs)/teacher-today' : null,
          tabBarIcon: ({ color, size }) => <LayoutGrid size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="teacher-schedule"
        options={{
          title: 'Horario',
          href: isTeacher ? '/(tabs)/teacher-schedule' : null,
          tabBarIcon: ({ color, size }) => <Calendar size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="my-group"
        options={{
          title: 'Mi grupo',
          href: isDirector ? '/(tabs)/my-group' : null,
          tabBarIcon: ({ color, size }) => <Users size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="student-schedule"
        options={{
          title: 'Horario',
          href: isStudent ? '/(tabs)/student-schedule' : null,
          tabBarIcon: ({ color, size }) => <Calendar size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="student-attendance"
        options={{
          title: 'Asistencia',
          href: isStudent ? '/(tabs)/student-attendance' : null,
          tabBarIcon: ({ color, size }) => <CheckCircle2 size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
