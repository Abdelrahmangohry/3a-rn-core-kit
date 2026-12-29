import React from 'react';
import { Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';
import { AppButton } from './AppButton';

export interface ErrorStateProps {
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}

const createStyles = (theme: AppTheme) => ({
  box: {
    alignItems: 'center' as const,
    padding: theme.spacing.xxl,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.dangerSoft,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.danger,
  },
  title: {
    ...theme.typography.h3,
    color: theme.colors.danger,
    textAlign: 'center' as const,
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center' as const,
  },
});

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message,
  retryLabel = 'Try Again',
  onRetry,
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.box}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <AppButton title={retryLabel} variant="danger" size="sm" onPress={onRetry} />
      ) : null}
    </View>
  );
};
