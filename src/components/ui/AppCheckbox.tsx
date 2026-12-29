import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface AppCheckboxProps {
  checked: boolean;
  onToggle: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: theme.spacing.sm,
  },
  rowRTL: {
    flexDirection: 'row-reverse' as const,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: theme.colors.borderStrong,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: theme.colors.backgroundAlt,
  },
  boxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  check: {
    color: theme.colors.white,
    fontSize: 13,
    fontWeight: '800' as const,
  },
  label: {
    ...theme.typography.body,
    color: theme.colors.text,
    flex: 1,
  },
});

export const AppCheckbox: React.FC<AppCheckboxProps> = ({
  checked,
  onToggle,
  label,
  disabled = false,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => onToggle(!checked)}
      style={[styles.row, isRTL && styles.rowRTL, { opacity: disabled ? 0.5 : 1 }]}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked ? <Text style={styles.check}>✓</Text> : null}
      </View>
      <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>{label}</Text>
    </Pressable>
  );
};
