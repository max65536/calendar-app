import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

export const Button = ({ title, onPress, variant = 'default', size = 'md', style, textStyle, disabled }) => {
  const styles = getStyles(variant, size, disabled);
  return (
    <TouchableOpacity onPress={onPress} style={[styles.base, style]} disabled={disabled} activeOpacity={0.8}>
      <Text style={[styles.text, textStyle]} numberOfLines={1}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

function getStyles(variant, size, disabled) {
  const s = theme.spacing;
  const padY = size === 'sm' ? s - 2 : s;
  const padX = size === 'sm' ? s + 2 : s + 6;
  const base = {
    borderRadius: theme.radius,
    paddingVertical: padY,
    paddingHorizontal: padX,
    borderWidth: 1,
  };
  const text = { fontWeight: '600' };
  switch (variant) {
    case 'outline':
      return {
        base: [
          base,
          { backgroundColor: theme.colors.card, borderColor: theme.colors.border },
          disabled && { opacity: 0.6 },
        ],
        text: [text, { color: theme.colors.fg }],
      };
    case 'ghost':
      return {
        base: [
          base,
          { backgroundColor: 'transparent', borderColor: 'transparent' },
          disabled && { opacity: 0.6 },
        ],
        text: [text, { color: theme.colors.fg }],
      };
    default:
      return {
        base: [
          base,
          { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
          disabled && { opacity: 0.6 },
        ],
        text: [text, { color: theme.colors.primaryFg }],
      };
  }
}

