import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface ListItemProps {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailingText?: string;
  trailing?: React.ReactNode;
  showChevron?: boolean;
  onPress?: () => void;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.md,
  },
  rowRTL: {
    flexDirection: 'row-reverse' as const,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...theme.typography.bodyBold,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
  rightGroup: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: theme.spacing.xs,
  },
  trailingText: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
  chevron: {
    fontSize: 16,
    color: theme.colors.textMuted,
    fontWeight: '700' as const,
  },
});

export const ListItem: React.FC<ListItemProps> = ({
  title,
  subtitle,
  leading,
  trailingText,
  trailing,
  showChevron = false,
  onPress,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      style={[styles.row, isRTL && styles.rowRTL]}
    >
      {leading}
      <View style={styles.content}>
        <Text style={[styles.title, { textAlign: isRTL ? 'right' : 'left' }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { textAlign: isRTL ? 'right' : 'left' }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={[styles.rightGroup, isRTL && styles.rowRTL]}>
        {trailingText ? <Text style={styles.trailingText}>{trailingText}</Text> : null}
        {trailing}
        {showChevron ? (
          <Text style={styles.chevron}>{isRTL ? '‹' : '›'}</Text>
        ) : null}
      </View>
    </Pressable>
  );
};
