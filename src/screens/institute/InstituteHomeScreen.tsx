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
import { StatCard } from '../../components/common/StatCard';
import { AppCard } from '../../components/common/AppCard';
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const InstituteHomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const {
    instituteProfile,
    students,
    batches,
    fees,
    exams,
    timetable,
    announcements,
  } = useApp();

  // Calculated KPI Metrics
  const totalStudentsCount = students.length;
  const activeBatchesCount = batches.length;
  
  // Attendance calculation for today
  const totalAttendanceRate = Math.round(
    students.reduce((acc, s) => acc + s.attendancePercent, 0) / (students.length || 1)
  );

  // Fee metrics
  const totalDueAmount = students.reduce((acc, s) => acc + s.amountDue, 0);
  const totalCollected = fees
    .filter((f) => f.status === 'paid')
    .reduce((acc, f) => acc + f.amount, 0);
  const pendingStudentsCount = students.filter((s) => s.feeStatus !== 'paid').length;

  // Upcoming Tests
  const upcomingTestsCount = exams.length;

  // Today's classes (Monday/default mock day)
  const todayClasses = timetable.filter((t) => t.day === 'Monday').slice(0, 3);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title={instituteProfile.name}
        subtitle={`Code: ${instituteProfile.code} • Academic Term 2026`}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <View style={styles.welcomeInfo}>
            <Text style={styles.welcomeGreeting}>Welcome Back, Principal</Text>
            <Text style={styles.welcomeTitle}>{instituteProfile.principalName}</Text>
            <Text style={styles.welcomeTagline}>{instituteProfile.tagline}</Text>
          </View>
          <View style={styles.academyLogo}>
            <Text style={styles.academyLogoText}>{instituteProfile.logoPlaceholder}</Text>
          </View>
        </View>

        {/* Primary KPI Grid */}
        <Text style={styles.sectionHeader}>INSTITUTE OVERVIEW</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard
              title="Total Students"
              value={totalStudentsCount}
              subtitle={`${activeBatchesCount} active batches`}
              icon="people-outline"
              accentColor={colors.primary}
              onPress={() => navigation.navigate('StudentsTab')}
              trend={{ value: '+12% this term', isPositive: true }}
            />
            <StatCard
              title="Today's Attendance"
              value={`${totalAttendanceRate}%`}
              subtitle="Average campus rate"
              icon="calendar-outline"
              accentColor={colors.success}
              progress={totalAttendanceRate}
              onPress={() => navigation.navigate('AttendanceTab')}
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              title="Fees Due"
              value={`$${totalDueAmount.toLocaleString()}`}
              subtitle={`${pendingStudentsCount} students pending`}
              icon="cash-outline"
              accentColor={colors.warning}
              onPress={() => navigation.navigate('FeesTab')}
            />
            <StatCard
              title="Upcoming Exams"
              value={upcomingTestsCount}
              subtitle="Next: Physics Midterm"
              icon="document-text-outline"
              accentColor={colors.accentCyan}
              onPress={() => navigation.navigate('MoreTab', { screen: 'Results' })}
            />
          </View>
        </View>

        {/* Quick Action Shortcuts */}
        <Text style={styles.sectionHeader}>QUICK ACTIONS</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('AttendanceTab')}
            activeOpacity={0.7}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: colors.successMuted }]}>
              <Ionicons name="checkbox-outline" size={20} color={colors.success} />
            </View>
            <Text style={styles.actionLabel}>Mark Attendance</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('StudentsTab')}
            activeOpacity={0.7}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: colors.primaryMuted }]}>
              <Ionicons name="person-add-outline" size={20} color={colors.primaryLight} />
            </View>
            <Text style={styles.actionLabel}>Add Student</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('MoreTab', { screen: 'Announcements' })}
            activeOpacity={0.7}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: colors.warningMuted }]}>
              <Ionicons name="megaphone-outline" size={20} color={colors.warning} />
            </View>
            <Text style={styles.actionLabel}>Post Notice</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('MoreTab', { screen: 'AIChatbot' })}
            activeOpacity={0.7}
          >
            <View style={[styles.actionIconCircle, { backgroundColor: 'rgba(6, 182, 212, 0.15)' }]}>
              <Ionicons name="sparkles" size={20} color={colors.accentCyan} />
            </View>
            <Text style={styles.actionLabel}>Test AI Bot</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Schedule Glance */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>TODAY'S SCHEDULE</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('MoreTab', { screen: 'Timetable' })}
          >
            <Text style={styles.viewAllText}>Full Schedule →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scheduleList}>
          {todayClasses.map((item) => (
            <AppCard key={item.id} style={styles.scheduleCard}>
              <View style={styles.scheduleTimeCol}>
                <Text style={styles.scheduleTimeText}>{item.startTime}</Text>
                <Text style={styles.scheduleEndText}>{item.endTime}</Text>
              </View>
              <View style={styles.scheduleDivider} />
              <View style={styles.scheduleDetailCol}>
                <Text style={styles.scheduleSubject}>{item.subject}</Text>
                <Text style={styles.scheduleBatch}>{item.batchName}</Text>
                <View style={styles.scheduleMetaRow}>
                  <Ionicons name="location-outline" size={12} color={colors.textMuted} />
                  <Text style={styles.scheduleMeta}>{item.room}</Text>
                  <Text style={styles.scheduleMetaDot}>•</Text>
                  <Ionicons name="person-outline" size={12} color={colors.textMuted} />
                  <Text style={styles.scheduleMeta}>{item.teacher}</Text>
                </View>
              </View>
            </AppCard>
          ))}
        </View>

        {/* Recent Announcements */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>LATEST NOTICE</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('MoreTab', { screen: 'Announcements' })}
          >
            <Text style={styles.viewAllText}>All Notices →</Text>
          </TouchableOpacity>
        </View>

        {announcements.slice(0, 2).map((ann) => (
          <AppCard key={ann.id} style={styles.announcementCard}>
            <View style={styles.annHeader}>
              <Badge
                label={ann.targetBatchName}
                variant={ann.isImportant ? 'danger' : 'primary'}
              />
              <Text style={styles.annDate}>{ann.date}</Text>
            </View>
            <Text style={styles.annTitle}>{ann.title}</Text>
            <Text style={styles.annMessage} numberOfLines={2}>
              {ann.message}
            </Text>
          </AppCard>
        ))}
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
  welcomeBanner: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  welcomeInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  welcomeGreeting: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  welcomeTitle: {
    ...typography.h2,
    fontSize: 18,
    marginTop: 2,
    marginBottom: 4,
  },
  welcomeTagline: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  academyLogo: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  academyLogoText: {
    color: colors.primaryLight,
    fontWeight: '800',
    fontSize: 16,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.md,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  viewAllText: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  statsGrid: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  scheduleList: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  scheduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  scheduleTimeCol: {
    alignItems: 'flex-start',
    width: 70,
  },
  scheduleTimeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  scheduleEndText: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  scheduleDivider: {
    width: 2,
    height: 36,
    backgroundColor: colors.primary,
    borderRadius: 1,
    marginHorizontal: spacing.md,
  },
  scheduleDetailCol: {
    flex: 1,
  },
  scheduleSubject: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  scheduleBatch: {
    ...typography.caption,
    color: colors.primaryLight,
    marginBottom: 4,
  },
  scheduleMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scheduleMeta: {
    fontSize: 11,
    color: colors.textMuted,
  },
  scheduleMetaDot: {
    fontSize: 10,
    color: colors.textMuted,
    marginHorizontal: 2,
  },
  announcementCard: {
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  annHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  annDate: {
    ...typography.caption,
    color: colors.textMuted,
  },
  annTitle: {
    ...typography.h3,
    fontSize: 15,
    marginBottom: 4,
  },
  annMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
});
