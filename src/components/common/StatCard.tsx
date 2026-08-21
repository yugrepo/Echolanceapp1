import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../theme/theme';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  accentColor?: string;
  onPress?: () => void;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  progress?: number; // 0 to 100
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  accentColor = colors.primary,
  onPress,
  trend,
  progress,
}) => {
  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent
      style={[styles.container, onPress && styles.touchable]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <View style={[styles.iconContainer, { backgroundColor: `${accentColor}1A` }]}>
          <Ionicons name={icon} size={18} color={accentColor} />
        </View>
      </View>

      <Text style={styles.value} numberOfLines={1}>
        {value}
      </Text>

      {progress !== undefined && (
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${Math.min(100, Math.max(0, progress))}%`, backgroundColor: accentColor },
            ]}
          />
        </View>
      )}

      {(subtitle || trend) && (
        <View style={styles.footerRow}>
          {trend && (
            <View
              style={[
                styles.trendBadge,
                {
                  backgroundColor: trend.isPositive !== false ? colors.successMuted : colors.dangerMuted,
                },
              ]}
            >
              <Ionicons
                name={trend.isPositive !== false ? 'trending-up' : 'trending-down'}
                size={12}
                color={trend.isPositive !== false ? colors.success : colors.danger}
              />
              <Text
                style={[
                  styles.trendText,
                  { color: trend.isPositive !== false ? colors.success : colors.danger },
                ]}
              >
                {trend.value}
              </Text>
            </View>
          )}
          {subtitle && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
      )}
    </CardComponent>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    flex: 1,
    minWidth: 140,
  },
  touchable: {
    // optional interactive feedback
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
    flex: 1,
    marginRight: 4,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    ...typography.h1,
    fontSize: 22,
    color: colors.text,
    marginVertical: 4,
  },
  progressBarBg: {
    height: 4,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: 2,
    marginVertical: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  trendText: {
    fontSize: 10,
    fontWeight: '600',
  },
  subtitle: {
    ...typography.caption,
    color: colors.textMuted,
    flex: 1,
  },
});
