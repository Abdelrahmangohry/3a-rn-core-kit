import React from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface ProgressBarProps {
  progress: number; // 0 to 100
  label?: string;
  valueLabel?: string;
  height?: number;
}

const createStyles = (theme: AppTheme) => ({
  wrapper: {
    gap: 6,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
  },
  headerRTL: {
    flexDirection: 'row-reverse' as const,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '600' as const,
  },
  value: {
    ...theme.typography.label,
    color: theme.colors.accent,
  },
  track: {
    width: '100%' as const,
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radii.pill,
    overflow: 'hidden' as const,
  },
  fill: {
    height: '100%' as const,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.pill,
  },
});

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  label,
  valueLabel,
  height = 8,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <View style={styles.wrapper}>
      {label || valueLabel ? (
        <View style={[styles.header, isRTL && styles.headerRTL]}>
          <Text style={styles.label}>{label ?? ''}</Text>
          <Text style={styles.value}>{valueLabel ?? `${clamped}%`}</Text>
        </View>
      ) : null}
      <View style={[styles.track, { height }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${clamped}%`,
              alignSelf: isRTL ? 'flex-end' : 'flex-start',
            },
          ]}
        />
      </View>
    </View>
  );
};
