import React from 'react';
import { Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export type BadgeVariant = 'primary' | 'accent' | 'success' | 'warning' | 'danger';

export interface AppBadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const createStyles = (theme: AppTheme) => ({
  badge: {
    alignSelf: 'flex-start' as const,
    borderRadius: theme.radii.pill,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  text: {
    ...theme.typography.label,
  },
  primary: { backgroundColor: theme.colors.primarySoft },
  primaryText: { color: theme.colors.primary },
  accent: { backgroundColor: theme.colors.accentSoft },
  accentText: { color: theme.colors.accent },
  success: { backgroundColor: theme.colors.successSoft },
  successText: { color: theme.colors.success },
  warning: { backgroundColor: theme.colors.warningSoft },
  warningText: { color: theme.colors.warning },
  danger: { backgroundColor: theme.colors.dangerSoft },
  dangerText: { color: theme.colors.danger },
});

export const AppBadge: React.FC<AppBadgeProps> = ({
  label,
  variant = 'primary',
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.badge, styles[variant]]}>
      <Text style={[styles.text, styles[`${variant}Text`]]}>{label}</Text>
    </View>
  );
};
