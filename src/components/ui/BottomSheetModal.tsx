import React, { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, Text, View } from 'react-native';
import { useTranslation } from '@/i18n';
import { AppTheme, useThemedStyles } from '@/theme';

export interface BottomSheetModalProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const createStyles = (theme: AppTheme) => ({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end' as const,
  },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    borderTopWidth: 1,
    borderColor: theme.colors.borderStrong,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxxl,
    gap: theme.spacing.md,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.border,
    alignSelf: 'center' as const,
    marginBottom: theme.spacing.xs,
  },
  title: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
});

export const BottomSheetModal: React.FC<BottomSheetModalProps> = ({
  visible,
  title,
  onClose,
  children,
}) => {
  const styles = useThemedStyles(createStyles);
  const { isRTL } = useTranslation();
  const slideY = useRef(new Animated.Value(320)).current;

  useEffect(() => {
    if (visible) {
      slideY.setValue(320);
      Animated.spring(slideY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 18,
      }).start();
    }
  }, [visible, slideY]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View
          style={[styles.sheet, { transform: [{ translateY: slideY }] }]}
          onStartShouldSetResponder={() => true}
        >
          <View style={styles.handle} />
          <Text style={[styles.title, { textAlign: isRTL ? 'right' : 'left' }]}>
            {title}
          </Text>
          {children}
        </Animated.View>
      </Pressable>
    </Modal>
  );
};
