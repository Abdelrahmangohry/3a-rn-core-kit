export type ThemeMode = 'dark' | 'light';

export interface ColorPalette {
  background: string;
  backgroundAlt: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryDark: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  white: string;
  overlay: string;
}

export const darkColors: ColorPalette = {
  background: '#070B14',
  backgroundAlt: '#0D1322',
  surface: '#11192C',
  surfaceElevated: '#17223B',
  border: 'rgba(148, 163, 184, 0.16)',
  borderStrong: 'rgba(99, 102, 241, 0.5)',
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  primary: '#6366F1',
  primaryDark: '#4F46E5',
  primarySoft: 'rgba(99, 102, 241, 0.18)',
  accent: '#22D3EE',
  accentSoft: 'rgba(34, 211, 238, 0.16)',
  success: '#10B981',
  successSoft: 'rgba(16, 185, 129, 0.16)',
  warning: '#F59E0B',
  warningSoft: 'rgba(245, 158, 11, 0.16)',
  danger: '#F43F5E',
  dangerSoft: 'rgba(244, 63, 94, 0.16)',
  white: '#FFFFFF',
  overlay: 'rgba(2, 6, 23, 0.72)',
};

export const lightColors: ColorPalette = {
  background: '#F8FAFC',
  backgroundAlt: '#EEF2FF',
  surface: '#FFFFFF',
  surfaceElevated: '#F1F5F9',
  border: 'rgba(15, 23, 42, 0.1)',
  borderStrong: 'rgba(79, 70, 229, 0.42)',
  text: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  primary: '#4F46E5',
  primaryDark: '#4338CA',
  primarySoft: 'rgba(79, 70, 229, 0.12)',
  accent: '#0891B2',
  accentSoft: 'rgba(8, 145, 178, 0.12)',
  success: '#059669',
  successSoft: 'rgba(5, 150, 105, 0.12)',
  warning: '#D97706',
  warningSoft: 'rgba(217, 119, 6, 0.12)',
  danger: '#E11D48',
  dangerSoft: 'rgba(225, 29, 72, 0.12)',
  white: '#FFFFFF',
  overlay: 'rgba(15, 23, 42, 0.5)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

export const typography = {
  h1: { fontSize: 28, lineHeight: 34, fontWeight: '800' as const },
  h2: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const },
  h3: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyBold: { fontSize: 15, lineHeight: 22, fontWeight: '600' as const },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '500' as const },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '700' as const },
};

export interface AppTheme {
  mode: ThemeMode;
  isDark: boolean;
  colors: ColorPalette;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
}

export function getTheme(mode: ThemeMode): AppTheme {
  return {
    mode,
    isDark: mode === 'dark',
    colors: mode === 'dark' ? darkColors : lightColors,
    spacing,
    radii,
    typography,
  };
}
