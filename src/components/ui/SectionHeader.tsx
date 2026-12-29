import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginBottom: theme.spacing.sm,
  },
  rowRTL: {
    flexDirection: 'row-reverse' as const,
  },
  title: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  action: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '700' as const,
  },
});

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionLabel,
  onActionPress,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();

  return (
    <View style={[styles.row, isRTL && styles.rowRTL]}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel && onActionPress ? (
        <Pressable onPress={onActionPress}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
};
