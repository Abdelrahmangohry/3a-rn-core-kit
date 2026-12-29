import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface AppModalProps {
  visible: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children?: React.ReactNode;
}

const createStyles = (theme: AppTheme) => ({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    padding: theme.spacing.xl,
  },
  dialog: {
    width: '100%' as const,
    maxWidth: 400,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.xl,
    borderWidth: 1,
    borderColor: theme.colors.borderStrong,
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  title: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  desc: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
  },
});

export const AppModal: React.FC<AppModalProps> = ({
  visible,
  title,
  description,
  onClose,
  children,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();
  const textAlign = isRTL ? 'right' : 'left';

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={styles.dialog} onStartShouldSetResponder={() => true}>
          <Text style={[styles.title, { textAlign }]}>{title}</Text>
          {description ? (
            <Text style={[styles.desc, { textAlign }]}>{description}</Text>
          ) : null}
          {children}
        </View>
      </Pressable>
    </Modal>
  );
};
