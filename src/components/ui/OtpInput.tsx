import React, { useRef } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface OtpInputProps {
  value: string;
  onChange: (code: string) => void;
  length?: number;
}

const createStyles = (theme: AppTheme) => ({
  wrapper: {
    position: 'relative' as const,
  },
  hiddenInput: {
    position: 'absolute' as const,
    opacity: 0,
    width: 1,
    height: 1,
  },
  row: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    gap: theme.spacing.sm,
  },
  cell: {
    flex: 1,
    height: 54,
    borderRadius: theme.radii.md,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.backgroundAlt,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  cellActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primarySoft,
  },
  digit: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
});

export const OtpInput: React.FC<OtpInputProps> = ({
  value,
  onChange,
  length = 4,
}) => {
  const styles = useThemedStyles(createStyles);
  const inputRef = useRef<TextInput>(null);
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? '');

  return (
    <Pressable style={styles.wrapper} onPress={() => inputRef.current?.focus()}>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={text => onChange(text.replace(/[^0-9]/g, '').slice(0, length))}
        keyboardType="number-pad"
        maxLength={length}
        style={styles.hiddenInput}
      />
      <View style={styles.row}>
        {digits.map((char, index) => {
          const isCurrent = index === value.length;
          return (
            <View
              key={index}
              style={[styles.cell, (char !== '' || isCurrent) && styles.cellActive]}
            >
              <Text style={styles.digit}>{char}</Text>
            </View>
          );
        })}
      </View>
    </Pressable>
  );
};
