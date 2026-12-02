import type { ThemeColors } from '@/theme';

export interface SubjectColorStyle {
  bg: string;
  bar: string;
  title: string;
}

export function getSubjectColorStyle(key: string, colors: ThemeColors): SubjectColorStyle {
  const palette: readonly SubjectColorStyle[] = [
    { bg: colors.primarySoft, bar: colors.primaryHover, title: colors.primaryHover },
    { bg: colors.subjectGreenSoft, bar: colors.subjectGreen, title: colors.subjectGreen },
    { bg: colors.purpleSoft, bar: colors.purple, title: colors.purple },
    { bg: colors.subjectAmberSoft, bar: colors.subjectAmber, title: colors.subjectAmber },
  ];

  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}
