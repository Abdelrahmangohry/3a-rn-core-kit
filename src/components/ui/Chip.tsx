import React from 'react';
import { Pressable, Text } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

const createStyles = (theme: AppTheme) => ({
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  chipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '600' as const,
  },
  labelSelected: {
    color: theme.colors.white,
  },
});

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </Pressable>
  );
};
