import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useTheme } from '@/theme';

export type TextVariant = keyof AppTheme['typography'];
export type TextTone = 'primary' | 'secondary' | 'muted' | 'accent' | 'success' | 'danger' | 'inverse';

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: TextTone;
  align?: 'auto' | 'left' | 'center' | 'right';
  style?: StyleProp<TextStyle>;
}

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  tone = 'primary',
  align = 'auto',
  style,
  children,
  ...rest
}) => {
  const { theme } = useTheme();
  const { isRTL } = useTranslation();

  const colorMap: Record<TextTone, string> = {
    primary: theme.colors.text,
    secondary: theme.colors.textSecondary,
    muted: theme.colors.textMuted,
    accent: theme.colors.accent,
    success: theme.colors.success,
    danger: theme.colors.danger,
    inverse: theme.colors.white,
  };

  const textAlign = align === 'auto' ? (isRTL ? 'right' : 'left') : align;

  return (
    <Text
      {...rest}
      style={[theme.typography[variant], { color: colorMap[tone], textAlign }, style]}
    >
      {children}
    </Text>
  );
};
