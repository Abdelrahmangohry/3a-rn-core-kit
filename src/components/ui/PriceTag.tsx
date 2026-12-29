import React from 'react';
import { Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface PriceTagProps {
  amount: number;
  oldAmount?: number;
  currency?: string;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'baseline' as const,
    gap: theme.spacing.sm,
  },
  current: {
    ...theme.typography.h2,
    color: theme.colors.accent,
  },
  old: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textDecorationLine: 'line-through' as const,
  },
  badge: {
    backgroundColor: theme.colors.successSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: theme.radii.pill,
  },
  badgeText: {
    ...theme.typography.label,
    color: theme.colors.success,
  },
});

export const PriceTag: React.FC<PriceTagProps> = ({
  amount,
  oldAmount,
  currency = '$',
}) => {
  const styles = useThemedStyles(createStyles);
  const discount =
    oldAmount && oldAmount > amount
      ? Math.round(((oldAmount - amount) / oldAmount) * 100)
      : 0;

  return (
    <View style={styles.row}>
      <Text style={styles.current}>
        {currency}
        {amount.toFixed(2)}
      </Text>
      {oldAmount && oldAmount > amount ? (
        <Text style={styles.old}>
          {currency}
          {oldAmount.toFixed(2)}
        </Text>
      ) : null}
      {discount > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>-{discount}%</Text>
        </View>
      ) : null}
    </View>
  );
};
