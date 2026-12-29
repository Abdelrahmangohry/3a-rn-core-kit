import React from 'react';
import { Image, Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface AppAvatarProps {
  name: string;
  imageUri?: string;
  size?: number;
  online?: boolean;
}

const createStyles = (theme: AppTheme) => ({
  wrapper: {
    position: 'relative' as const,
  },
  circle: {
    backgroundColor: theme.colors.primarySoft,
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    overflow: 'hidden' as const,
  },
  initials: {
    color: theme.colors.primary,
    fontWeight: '800' as const,
  },
  dot: {
    position: 'absolute' as const,
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.success,
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
});

export const AppAvatar: React.FC<AppAvatarProps> = ({
  name,
  imageUri,
  size = 44,
  online = false,
}) => {
  const styles = useThemedStyles(createStyles);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      <View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
      >
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={{ width: size, height: size }}
            resizeMode="cover"
          />
        ) : (
          <Text style={[styles.initials, { fontSize: Math.round(size * 0.36) }]}>
            {initials || '?'}
          </Text>
        )}
      </View>
      {online ? <View style={styles.dot} /> : null}
    </View>
  );
};
