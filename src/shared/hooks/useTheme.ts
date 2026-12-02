import { useContext } from 'react';
import { ThemeContext, type ThemeContextValue } from '@/app/providers/ThemeProvider';

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme debe utilizarse dentro de ThemeProvider.');
  }
  return ctx;
}
