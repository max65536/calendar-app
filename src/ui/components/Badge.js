import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

export const Badge = ({ children, variant = 'default', style, textStyle }) => (
  <View style={[styles.base, variant === 'outline' ? styles.outline : styles.default, style]}>
    <Text style={[styles.text, textStyle]} numberOfLines={1}>{children}</Text>
  </View>
);

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
  },
  default: {
    backgroundColor: theme.colors.accent,
    borderColor: theme.colors.border,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.border,
  },
  text: {
    fontSize: 12,
    color: theme.colors.fg,
  },
});

