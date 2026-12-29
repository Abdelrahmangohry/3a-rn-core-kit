import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

const createStyles = (theme: AppTheme) => ({
  box: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden' as const,
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    padding: theme.spacing.md,
  },
  headerRTL: {
    flexDirection: 'row-reverse' as const,
  },
  title: {
    ...theme.typography.bodyBold,
    color: theme.colors.text,
    flex: 1,
  },
  icon: {
    fontSize: 16,
    color: theme.colors.primary,
    fontWeight: '700' as const,
  },
  body: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.sm,
  },
});

export const Accordion: React.FC<AccordionProps> = ({
  title,
  children,
  defaultExpanded = false,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <View style={styles.box}>
      <Pressable
        onPress={() => setExpanded(prev => !prev)}
        style={[styles.header, isRTL && styles.headerRTL]}
      >
        <Text style={[styles.title, { textAlign: isRTL ? 'right' : 'left' }]}>
          {title}
        </Text>
        <Text style={styles.icon}>{expanded ? '−' : '+'}</Text>
      </Pressable>
      {expanded ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
};
