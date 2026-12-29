import React from 'react';
import { Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';
import { AppButton } from './AppButton';

export interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const createStyles = (theme: AppTheme) => ({
  box: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: theme.spacing.xxxl,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: theme.spacing.xs,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    ...theme.typography.h3,
    color: theme.colors.text,
    textAlign: 'center' as const,
  },
  desc: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    textAlign: 'center' as const,
  },
});

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📦',
  title,
  description,
  actionLabel,
  onAction,
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.box}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{description}</Text>
      {actionLabel && onAction ? (
        <AppButton title={actionLabel} onPress={onAction} size="sm" />
      ) : null}
    </View>
  );
};
