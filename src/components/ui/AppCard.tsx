import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface AppCardProps {
  children: React.ReactNode;
  highlighted?: boolean;
  style?: StyleProp<ViewStyle>;
}

const createStyles = (theme: AppTheme) => ({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  highlighted: {
    borderColor: theme.colors.borderStrong,
  },
});

export const AppCard: React.FC<AppCardProps> = ({
  children,
  highlighted = false,
  style,
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.card, highlighted && styles.highlighted, style]}>
      {children}
    </View>
  );
};
