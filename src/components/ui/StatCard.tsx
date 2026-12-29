import React from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
}

const createStyles = (theme: AppTheme) => ({
  card: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
  value: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
  deltaPill: {
    alignSelf: 'flex-start' as const,
    borderRadius: theme.radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 2,
  },
  deltaPos: { backgroundColor: theme.colors.successSoft },
  deltaNeg: { backgroundColor: theme.colors.dangerSoft },
  deltaTextPos: { ...theme.typography.label, color: theme.colors.success },
  deltaTextNeg: { ...theme.typography.label, color: theme.colors.danger },
});

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  delta,
  positive = true,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <View style={styles.card}>
      <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>
        {label}
      </Text>
      <Text style={[styles.value, { textAlign: isRTL ? 'right' : 'left' }]}>
        {value}
      </Text>
      {delta ? (
        <View
          style={[
            styles.deltaPill,
            positive ? styles.deltaPos : styles.deltaNeg,
            isRTL && { alignSelf: 'flex-end' },
          ]}
        >
          <Text style={positive ? styles.deltaTextPos : styles.deltaTextNeg}>
            {delta}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
