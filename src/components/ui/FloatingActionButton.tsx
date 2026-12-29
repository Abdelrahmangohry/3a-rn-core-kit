import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface FloatingActionButtonProps {
  icon?: string;
  label?: string;
  onPress: () => void;
}

const createStyles = (theme: AppTheme) => ({
  fab: {
    position: 'absolute' as const,
    bottom: 24,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 8,
    minWidth: 56,
    height: 56,
    paddingHorizontal: 18,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    elevation: 6,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  text: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '800' as const,
  },
  label: {
    ...theme.typography.bodyBold,
    color: theme.colors.white,
  },
});

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon = '+',
  label,
  onPress,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.fab,
        isRTL ? { left: 20 } : { right: 20 },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>{icon}</Text>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </Pressable>
  );
};
