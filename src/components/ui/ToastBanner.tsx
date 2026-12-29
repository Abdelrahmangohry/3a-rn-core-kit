import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hideToast } from '@/store/slices/uiSlice';
import { AppTheme, useTheme, useThemedStyles } from '@/theme';

const createStyles = (theme: AppTheme) => ({
  container: {
    position: 'absolute' as const,
    top: 56,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    zIndex: 100,
  },
  banner: {
    backgroundColor: theme.colors.surfaceElevated,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderLeftWidth: 4,
    borderColor: theme.colors.border,
    padding: theme.spacing.md,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: theme.spacing.sm,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...theme.typography.bodyBold,
    color: theme.colors.text,
  },
  message: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
  close: {
    ...theme.typography.bodyBold,
    color: theme.colors.textMuted,
    paddingHorizontal: 6,
  },
});

export const ToastBanner: React.FC = () => {
  const toast = useAppSelector(state => state.ui.toast);
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const styles = useThemedStyles(createStyles);
  const translateY = useRef(new Animated.Value(-90)).current;

  useEffect(() => {
    if (!toast) {
      return;
    }

    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
      damping: 16,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(translateY, {
        toValue: -90,
        duration: 200,
        useNativeDriver: true,
      }).start(() => dispatch(hideToast()));
    }, 3200);

    return () => clearTimeout(timer);
  }, [toast, dispatch, translateY]);

  if (!toast) {
    return null;
  }

  const accentColor =
    toast.variant === 'success'
      ? theme.colors.success
      : toast.variant === 'warning'
        ? theme.colors.warning
        : toast.variant === 'danger'
          ? theme.colors.danger
          : theme.colors.primary;

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateY }] }]}
      pointerEvents="box-none"
    >
      <View style={[styles.banner, { borderLeftColor: accentColor }]}>
        <View style={styles.content}>
          <Text style={styles.title}>{toast.title}</Text>
          {toast.message ? (
            <Text style={styles.message}>{toast.message}</Text>
          ) : null}
        </View>
        <Pressable onPress={() => dispatch(hideToast())}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
};
