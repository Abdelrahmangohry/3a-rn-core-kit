import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { AppTheme, useThemedStyles } from '@/theme';

export interface RatingStarsProps {
  rating: number;
  max?: number;
  count?: number;
  onChange?: (next: number) => void;
}

const createStyles = (theme: AppTheme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 4,
  },
  star: {
    fontSize: 16,
  },
  filled: {
    color: theme.colors.warning,
  },
  empty: {
    color: theme.colors.borderStrong,
  },
  meta: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    marginStart: 6,
  },
});

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  max = 5,
  count,
  onChange,
}) => {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row}>
      {Array.from({ length: max }, (_, idx) => {
        const starVal = idx + 1;
        const filled = starVal <= Math.round(rating);
        return (
          <Pressable
            key={starVal}
            disabled={!onChange}
            onPress={() => onChange?.(starVal)}
          >
            <Text style={[styles.star, filled ? styles.filled : styles.empty]}>
              ★
            </Text>
          </Pressable>
        );
      })}
      <Text style={styles.meta}>
        {rating.toFixed(1)}
        {count !== undefined ? ` (${count})` : ''}
      </Text>
    </View>
  );
};
