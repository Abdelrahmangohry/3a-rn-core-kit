import React, { useState } from 'react';
import {
  Pressable,
  StyleProp,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useTheme, useThemedStyles } from '@/theme';

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  isPassword?: boolean;
}

const createStyles = (theme: AppTheme) => ({
  wrapper: {
    gap: theme.spacing.xs,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '600' as const,
  },
  inputBox: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: theme.colors.backgroundAlt,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.md,
  },
  inputBoxRTL: {
    flexDirection: 'row-reverse' as const,
  },
  inputFocused: {
    borderColor: theme.colors.primary,
  },
  inputError: {
    borderColor: theme.colors.danger,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    ...theme.typography.body,
    color: theme.colors.text,
  },
  toggleBtn: {
    paddingHorizontal: theme.spacing.xs,
  },
  toggleText: {
    ...theme.typography.label,
    color: theme.colors.primary,
  },
  errorText: {
    ...theme.typography.caption,
    color: theme.colors.danger,
  },
});

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  containerStyle,
  isPassword = false,
  onFocus,
  onBlur,
  ...rest
}) => {
  const { theme } = useTheme();
  const { isRTL } = useTranslation();
  const styles = useThemedStyles(createStyles);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(isPassword);

  const textAlign = isRTL ? 'right' : 'left';

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={[styles.label, { textAlign }]}>{label}</Text> : null}

      <View
        style={[
          styles.inputBox,
          isRTL && styles.inputBoxRTL,
          focused && styles.inputFocused,
          !!error && styles.inputError,
        ]}
      >
        <TextInput
          {...rest}
          secureTextEntry={hidden}
          placeholderTextColor={theme.colors.textMuted}
          style={[styles.input, { textAlign }]}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setHidden(prev => !prev)}
            style={styles.toggleBtn}
          >
            <Text style={styles.toggleText}>{hidden ? 'SHOW' : 'HIDE'}</Text>
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text style={[styles.errorText, { textAlign }]}>{error}</Text>
      ) : null}
    </View>
  );
};
