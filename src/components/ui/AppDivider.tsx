import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface AppDividerProps {
  label?: string;
  style?: StyleProp<ViewStyle>;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: theme.spacing.md,
    marginVertical: theme.spacing.sm,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
});

export const AppDivider: React.FC<AppDividerProps> = ({ label, style }) => {
  const styles = useThemedStyles(createStyles);

  if (!label) {
    return <View style={[styles.line, { flex: 0, width: '100%' }, style]} />;
  }

  return (
    <View style={[styles.row, style]}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
};
