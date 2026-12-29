import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface RadioOption<T extends string = string> {
  label: string;
  value: T;
  description?: string;
}

export interface AppRadioGroupProps<T extends string = string> {
  options: RadioOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
}

const createStyles = (theme: AppTheme) => ({
  group: {
    gap: theme.spacing.sm,
  },
  option: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.backgroundAlt,
  },
  optionRTL: {
    flexDirection: 'row-reverse' as const,
  },
  optionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primarySoft,
  },
  ring: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.textMuted,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  ringSelected: {
    borderColor: theme.colors.primary,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
  },
  textWrap: {
    flex: 1,
  },
  label: {
    ...theme.typography.bodyBold,
    color: theme.colors.text,
  },
  desc: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
});

export function AppRadioGroup<T extends string = string>({
  options,
  selectedValue,
  onSelect,
}: AppRadioGroupProps<T>) {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <View style={styles.group}>
      {options.map(item => {
        const active = item.value === selectedValue;
        return (
          <Pressable
            key={item.value}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(item.value)}
            style={[
              styles.option,
              isRTL && styles.optionRTL,
              active && styles.optionSelected,
            ]}
          >
            <View style={[styles.ring, active && styles.ringSelected]}>
              {active ? <View style={styles.dot} /> : null}
            </View>
            <View style={styles.textWrap}>
              <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>
                {item.label}
              </Text>
              {item.description ? (
                <Text style={[styles.desc, { textAlign: isRTL ? 'right' : 'left' }]}>
                  {item.description}
                </Text>
              ) : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
