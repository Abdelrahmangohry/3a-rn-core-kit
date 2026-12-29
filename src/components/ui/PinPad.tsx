import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface PinPadProps {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  allowDecimal?: boolean;
}

const createStyles = (theme: AppTheme) => ({
  grid: {
    gap: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row' as const,
    gap: theme.spacing.sm,
  },
  key: {
    flex: 1,
    height: 54,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  keyPressed: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  keyText: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
});

export const PinPad: React.FC<PinPadProps> = ({
  onDigit,
  onBackspace,
  allowDecimal = false,
}) => {
  const styles = useThemedStyles(createStyles);
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    [allowDecimal ? '.' : '', '0', '⌫'],
  ];

  return (
    <View style={styles.grid}>
      {rows.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {row.map((key, colIdx) => {
            if (!key) {
              return <View key={colIdx} style={{ flex: 1 }} />;
            }
            const isBack = key === '⌫';
            return (
              <Pressable
                key={colIdx}
                onPress={() => (isBack ? onBackspace() : onDigit(key))}
                style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}
              >
                <Text style={styles.keyText}>{key}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
};
