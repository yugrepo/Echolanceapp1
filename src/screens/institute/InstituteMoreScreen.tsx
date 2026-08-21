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

interface MoreItem {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  screen: string;
  badge?: string;
}

export const InstituteMoreScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { exams, announcements, faqRules, logout } = useApp();

  const menuItems: MoreItem[] = [
    {
      id: 'results',
      title: 'Exams & Test Results',
      subtitle: 'Record test scores, compute grades, pass/fail analytics',
      icon: 'document-text-outline',
      color: colors.accentCyan,
      screen: 'Results',
      badge: `${exams.length} Tests`,
    },
    {
      id: 'timetable',
      title: 'Weekly Timetable',
      subtitle: 'Manage class schedule slots, lab sessions & timings',
      icon: 'calendar-outline',
      color: colors.primaryLight,
      screen: 'Timetable',
    },
    {
      id: 'announcements',
      title: 'Announcements Feed',
      subtitle: 'Post batch notices, holiday alerts, and circulars',
      icon: 'megaphone-outline',
      color: colors.warning,
      screen: 'Announcements',
      badge: `${announcements.length} Notices`,
    },
    {
      id: 'ai-chatbot',
      title: 'AI Chatbot Preview & Knowledge',
      subtitle: 'Interactive test chat & customize automated FAQ rules',
      icon: 'sparkles',
      color: colors.accentPurple,
      screen: 'AIChatbot',
      badge: `${faqRules.length} Rules`,
    },
    {
      id: 'profile',
      title: 'Institute Profile & Settings',
      subtitle: 'Campus directory, notification preferences & controls',
      icon: 'business-outline',
      color: colors.success,
      screen: 'Profile',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Institute Tools Suite"
        subtitle="Academic operations, communication & settings"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionHeader}>MANAGEMENT MODULES</Text>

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
          <Text style={styles.logoutText}>Sign Out of Institute Workspace</Text>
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
