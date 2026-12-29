import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    alignSelf: 'flex-start' as const,
    backgroundColor: theme.colors.backgroundAlt,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 4,
    gap: theme.spacing.sm,
  },
  btn: {
    width: 30,
    height: 30,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.surfaceElevated,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  btnPrimary: {
    backgroundColor: theme.colors.primary,
  },
  btnText: {
    fontSize: 16,
    fontWeight: '800' as const,
    color: theme.colors.text,
  },
  btnPrimaryText: {
    color: theme.colors.white,
  },
  value: {
    minWidth: 24,
    textAlign: 'center' as const,
    ...theme.typography.bodyBold,
    color: theme.colors.text,
  },
});

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  min = 1,
  max = 99,
  onChange,
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row}>
      <Pressable
        disabled={value <= min}
        onPress={() => onChange(Math.max(min, value - 1))}
        style={[styles.btn, { opacity: value <= min ? 0.4 : 1 }]}
      >
        <Text style={styles.btnText}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        disabled={value >= max}
        onPress={() => onChange(Math.min(max, value + 1))}
        style={[styles.btn, styles.btnPrimary, { opacity: value >= max ? 0.4 : 1 }]}
      >
        <Text style={[styles.btnText, styles.btnPrimaryText]}>+</Text>
      </Pressable>
    </View>
  );
};
