import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../theme/theme';
import { Header } from '../../components/common/Header';
import { AppCard } from '../../components/common/AppCard';
import { useApp } from '../../context/AppContext';

interface AdminMenuItem {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  screen: string;
  badge?: string;
}

export const AdminMoreScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { teamMembers, logout } = useApp();

  const menuItems: AdminMenuItem[] = [
    {
      id: 'usage',
      title: 'Usage & Consumption',
      subtitle: 'Comparative client storage, query limits & telemetry',
      icon: 'speedometer-outline',
      color: colors.accentCyan,
      screen: 'AdminUsage',
    },
    {
      id: 'billing',
      title: 'Billing & Invoicing',
      subtitle: 'MRR tracking, plan subscription tiers & invoices',
      icon: 'card-outline',
      color: colors.success,
      screen: 'AdminBilling',
    },
    {
      id: 'settings',
      title: 'Admin Governance & Team',
      subtitle: 'Admin accounts, roles, access permissions & build info',
      icon: 'settings-outline',
      color: colors.accentPurple,
      screen: 'AdminSettings',
      badge: `${teamMembers.length} Members`,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Admin Operations"
        subtitle="Infrastructure governance & system settings"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionHeader}>ADMINISTRATION MODULES</Text>

        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <AppCard
              key={item.id}
              style={styles.menuCard}
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={styles.menuCardRow}>
                <View style={[styles.iconCircle, { backgroundColor: `${item.color}1A` }]}>
                  <Ionicons name={item.icon} size={22} color={item.color} />
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.titleRow}>
                    <Text style={styles.menuTitle}>{item.title}</Text>
                    {item.badge && (
                      <View style={[styles.badgePill, { backgroundColor: `${item.color}20` }]}>
                        <Text style={[styles.badgeText, { color: item.color }]}>
                          {item.badge}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.menuSub}>{item.subtitle}</Text>
                </View>

                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </View>
            </AppCard>
          ))}
        </View>

        {/* Fast Logout Action */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={18} color={colors.danger} />
          <Text style={styles.logoutText}>Sign Out of Super Admin Console</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.md,
  },
  menuList: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  menuCard: {
    padding: spacing.md,
  },
  menuCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  menuTitle: {
    ...typography.h3,
    fontSize: 15,
  },
  badgePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  menuSub: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    gap: 8,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.danger,
  },
});
