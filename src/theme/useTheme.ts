import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setThemeMode, toggleThemeMode } from '@/store/slices/themeSlice';
import { AppTheme, getTheme, ThemeMode } from './tokens';

export function useTheme() {
  const mode = useAppSelector(state => state.theme.mode);
  const dispatch = useAppDispatch();

  const theme = useMemo(() => getTheme(mode), [mode]);

  return {
    theme,
    mode,
    isDark: theme.isDark,
    toggleTheme: () => dispatch(toggleThemeMode()),
    setTheme: (next: ThemeMode) => dispatch(setThemeMode(next)),
  };
}

/**
 * Memoizes pure React Native StyleSheet creation per theme change
 * for zero runtime overhead and smooth 60fps rendering.
 */
export function useThemedStyles<T extends StyleSheet.NamedStyles<T>>(
  factory: (theme: AppTheme) => T,
): T {
  const { theme } = useTheme();
  return useMemo(() => StyleSheet.create(factory(theme)), [theme, factory]);
}
