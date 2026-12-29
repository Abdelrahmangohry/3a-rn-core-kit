import React from 'react';
import { View } from 'react-native';
import { spacing } from '@/theme';

export interface SpacerProps {
  size?: keyof typeof spacing;
  horizontal?: boolean;
}

export const Spacer: React.FC<SpacerProps> = ({
  size = 'md',
  horizontal = false,
}) => {
  const value = spacing[size];
  return <View style={horizontal ? { width: value } : { height: value }} />;
};
