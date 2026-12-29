import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface SegmentedControlProps<T extends string = string> {
  segments: { label: string; value: T }[];
  value: T;
  onChange: (next: T) => void;
}

const createStyles = (theme: AppTheme) => ({
  container: {
    flexDirection: 'row' as const,
    backgroundColor: theme.colors.backgroundAlt,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 4,
    gap: 4,
  },
  containerRTL: {
    flexDirection: 'row-reverse' as const,
  },
  item: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: theme.radii.sm,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  itemActive: {
    backgroundColor: theme.colors.primary,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    fontWeight: '700' as const,
  },
  labelActive: {
    color: theme.colors.white,
  },
});

export function SegmentedControl<T extends string = string>({
  segments,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <View style={[styles.container, isRTL && styles.containerRTL]}>
      {segments.map(seg => {
        const active = seg.value === value;
        return (
          <Pressable
            key={seg.value}
            onPress={() => onChange(seg.value)}
            style={[styles.item, active && styles.itemActive]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {seg.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
