import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, typography } from '../../theme/theme';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'primary' | 'neutral';
  size?: 'small' | 'medium';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'neutral',
  size = 'small',
  style,
}) => {
  const getColors = () => {
    switch (variant) {
      case 'success':
        return { bg: colors.successMuted, text: colors.success, border: 'rgba(16, 185, 129, 0.3)' };
      case 'warning':
        return { bg: colors.warningMuted, text: colors.warning, border: 'rgba(245, 158, 11, 0.3)' };
      case 'danger':
        return { bg: colors.dangerMuted, text: colors.danger, border: 'rgba(239, 68, 68, 0.3)' };
      case 'info':
        return { bg: colors.infoMuted, text: colors.info, border: 'rgba(59, 130, 246, 0.3)' };
      case 'primary':
        return { bg: colors.primaryMuted, text: colors.primaryLight, border: colors.primaryGlow };
      case 'neutral':
      default:
        return { bg: colors.surfaceSubtle, text: colors.textSecondary, border: colors.border };
    }
  };

  const c = getColors();

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: c.bg, borderColor: c.border },
        size === 'small' ? styles.small : styles.medium,
        style,
      ]}
    >
      <Text style={[styles.text, { color: c.text }, size === 'small' ? styles.smallText : styles.mediumText]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.xs + 2,
    borderWidth: 1,
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  medium: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  text: {
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  smallText: {
    fontSize: 11,
  },
  mediumText: {
    fontSize: 13,
  },
});
