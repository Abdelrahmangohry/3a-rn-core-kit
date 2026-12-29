import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useTheme, useThemedStyles } from '@/theme';

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
}

const createStyles = (theme: AppTheme) => ({
  box: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  boxRTL: {
    flexDirection: 'row-reverse' as const,
  },
  icon: {
    fontSize: 15,
    color: theme.colors.textMuted,
  },
  input: {
    flex: 1,
    paddingVertical: 11,
    ...theme.typography.body,
    color: theme.colors.text,
  },
  clearBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.surfaceElevated,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  clearText: {
    fontSize: 11,
    color: theme.colors.textMuted,
    fontWeight: '700' as const,
  },
});

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  onSubmit,
}) => {
  const { theme } = useTheme();
  const { isRTL } = useTranslation();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.box, isRTL && styles.boxRTL]}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
      />
      {value.length > 0 ? (
        <Pressable onPress={() => onChangeText('')} style={styles.clearBtn}>
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      ) : null}
    </View>
  );
};
