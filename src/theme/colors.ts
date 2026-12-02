/**
 * Única fuente de verdad de colores para ClassTrack Móvil (Light & Dark iOS 27).
 * Alineada con el prototipo ClassTrack y classtrack.web.
 */
export interface ThemeColors {
  primary: string;
  primaryHover: string;
  primaryActive: string;
  primarySoft: string;
  primarySoftHover: string;
  primaryTint: string;
  heroSoft: string;
  heroBorder: string;
  onPrimary: string;
  brandAccent: string;

  background: string;
  surface: string;
  surfaceSubtle: string;
  surfaceMuted: string;
  surfaceControl: string;
  inputSurface: string;
  glassSurface: string;
  glassBorder: string;
  glassPill: string;

  textPrimary: string;
  textSecondary: string;
  textBody: string;
  textMuted: string;
  accentInk: string;
  accentInkMuted: string;

  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerVivid: string;
  dangerSoft: string;
  purple: string;
  purpleSoft: string;
  info: string;
  infoSoft: string;

  subjectGreen: string;
  subjectGreenSoft: string;
  subjectAmber: string;
  subjectAmberSoft: string;

  border: string;
  borderStrong: string;
  borderSubtle: string;
  borderControl: string;
  overlay: string;
  shadow: string;
  transparent: string;
}

export const lightColors: ThemeColors = {
  primary: '#0071e3',
  primaryHover: '#0063c7',
  primaryActive: '#0051a8',
  primarySoft: '#ebf3ff',
  primarySoftHover: '#dfeafb',
  primaryTint: '#f4f8ff',
  heroSoft: '#e8f2ff',
  heroBorder: '#c9dcf6',
  onPrimary: '#ffffff',
  brandAccent: '#5ba8f0',

  background: '#f5f6f8',
  surface: '#ffffff',
  surfaceSubtle: '#f5f5f7',
  surfaceMuted: '#e9e9ee',
  surfaceControl: '#ececf2',
  inputSurface: '#fafafc',
  glassSurface: 'rgba(255, 255, 255, 0.82)',
  glassBorder: 'rgba(255, 255, 255, 0.85)',
  glassPill: 'rgba(0, 113, 227, 0.11)',

  textPrimary: '#1d1d1f',
  textSecondary: '#6e6e73',
  textBody: '#515159',
  textMuted: '#92929a',
  accentInk: '#153b65',
  accentInkMuted: '#3f6288',

  success: '#217b50',
  successSoft: '#eaf7ef',
  warning: '#926014',
  warningSoft: '#fff5e2',
  danger: '#b14949',
  dangerVivid: '#a14141',
  dangerSoft: '#fceeee',
  purple: '#7053a2',
  purpleSoft: '#f1edfb',
  info: '#0063c7',
  infoSoft: '#ebf3ff',

  subjectGreen: '#23724a',
  subjectGreenSoft: '#ecf7f1',
  subjectAmber: '#96611f',
  subjectAmberSoft: '#fff3e5',

  border: '#ececf0',
  borderStrong: '#dedee5',
  borderSubtle: '#dadfe8',
  borderControl: '#e5e5ea',
  overlay: 'rgba(29, 29, 31, 0.35)',
  shadow: 'rgba(21, 59, 101, 0.12)',
  transparent: 'transparent',
};

export const darkColors: ThemeColors = {
  primary: '#0a84ff',
  primaryHover: '#409cff',
  primaryActive: '#0066cc',
  primarySoft: 'rgba(10, 132, 255, 0.18)',
  primarySoftHover: 'rgba(10, 132, 255, 0.28)',
  primaryTint: 'rgba(10, 132, 255, 0.10)',
  heroSoft: 'rgba(10, 132, 255, 0.14)',
  heroBorder: 'rgba(64, 156, 255, 0.30)',
  onPrimary: '#ffffff',
  brandAccent: '#64b5ff',

  background: '#0b0c0f',
  surface: '#16181e',
  surfaceSubtle: '#1e212a',
  surfaceMuted: '#2a2e39',
  surfaceControl: '#1f232d',
  inputSurface: '#12141a',
  glassSurface: 'rgba(26, 29, 37, 0.80)',
  glassBorder: 'rgba(255, 255, 255, 0.14)',
  glassPill: 'rgba(10, 132, 255, 0.22)',

  textPrimary: '#f5f5f7',
  textSecondary: '#a1a1aa',
  textBody: '#d4d4dc',
  textMuted: '#787882',
  accentInk: '#d8e9ff',
  accentInkMuted: '#98bce8',

  success: '#32d74b',
  successSoft: 'rgba(50, 215, 75, 0.16)',
  warning: '#ffd60a',
  warningSoft: 'rgba(255, 214, 10, 0.15)',
  danger: '#ff6961',
  dangerVivid: '#ff453a',
  dangerSoft: 'rgba(255, 105, 97, 0.16)',
  purple: '#bf5af2',
  purpleSoft: 'rgba(191, 90, 242, 0.17)',
  info: '#64b5ff',
  infoSoft: 'rgba(10, 132, 255, 0.18)',

  subjectGreen: '#32d74b',
  subjectGreenSoft: 'rgba(50, 215, 75, 0.14)',
  subjectAmber: '#ffb340',
  subjectAmberSoft: 'rgba(255, 179, 64, 0.14)',

  border: 'rgba(255, 255, 255, 0.09)',
  borderStrong: 'rgba(255, 255, 255, 0.16)',
  borderSubtle: 'rgba(255, 255, 255, 0.10)',
  borderControl: 'rgba(255, 255, 255, 0.12)',
  overlay: 'rgba(0, 0, 0, 0.62)',
  shadow: 'rgba(0, 0, 0, 0.45)',
  transparent: 'transparent',
};

export function getThemeColors(scheme: 'light' | 'dark'): ThemeColors {
  return scheme === 'dark' ? darkColors : lightColors;
}
