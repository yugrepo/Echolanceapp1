import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../theme/theme';
import { Header } from '../../components/common/Header';
import { AppCard } from '../../components/common/AppCard';
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const AdminUsageScreen: React.FC = () => {
  const { adminClients } = useApp();

  const totalQueries = adminClients.reduce((acc, c) => acc + c.chatbotQueriesMonth, 0);
  const totalStorageMB = adminClients.reduce((acc, c) => acc + c.storageUsedMB, 0);
  const totalStudents = adminClients.reduce((acc, c) => acc + c.activeStudents, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Usage Analytics"
        subtitle="Cross-Client Resource Consumption & Comparison"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Global Aggregate Cards */}
        <Text style={styles.sectionHeader}>PLATFORM CONSUMPTION TOTALS</Text>
        <View style={styles.totalsGrid}>
          <AppCard style={styles.totalCard}>
            <View style={styles.totalIconBox}>
              <Ionicons name="sparkles" size={20} color={colors.accentCyan} />
            </View>
            <Text style={styles.totalValue}>{totalQueries.toLocaleString()}</Text>
            <Text style={styles.totalLabel}>Chatbot API Requests / mo</Text>
          </AppCard>

          <AppCard style={styles.totalCard}>
            <View style={[styles.totalIconBox, { backgroundColor: 'rgba(99, 102, 241, 0.15)' }]}>
              <Ionicons name="cloud-outline" size={20} color={colors.primaryLight} />
            </View>
            <Text style={styles.totalValue}>{(totalStorageMB / 1024).toFixed(1)} GB</Text>
            <Text style={styles.totalLabel}>Total Storage Provisioned</Text>
          </AppCard>
        </View>

        {/* Client Comparison Breakdown */}
        <Text style={styles.sectionHeader}>PER-CLIENT RESOURCE BREAKDOWN</Text>

        {adminClients.map((client) => {
          const queryPercent = Math.min(
            100,
            Math.round((client.chatbotQueriesMonth / (client.queryLimit || 5000)) * 100)
          );
          const storagePercent = Math.min(
            100,
            Math.round((client.storageUsedMB / (client.storageLimitMB || 5000)) * 100)
          );

          return (
            <AppCard key={client.id} style={styles.clientUsageCard}>
              <View style={styles.clientUsageHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.clientName}>{client.name}</Text>
                  <Text style={styles.clientSub}>
                    {client.instituteCode} • {client.activeStudents} Active Students
                  </Text>
                </View>
                <Badge label={client.plan} variant="primary" />
              </View>

              {/* Chatbot Queries Bar */}
              <View style={styles.metricSection}>
                <View style={styles.metricRow}>
                  <View style={styles.metricLabelRow}>
                    <Ionicons name="sparkles-outline" size={14} color={colors.accentCyan} />
                    <Text style={styles.metricTitle}>AI Queries This Month</Text>
                  </View>
                  <Text style={styles.metricValue}>
                    {client.chatbotQueriesMonth.toLocaleString()} / {client.queryLimit.toLocaleString()} ({queryPercent}%)
                  </Text>
                </View>
                <View style={styles.barBg}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${queryPercent}%`,
                        backgroundColor:
                          queryPercent > 85 ? colors.danger : colors.accentCyan,
                      },
                    ]}
                  />
                </View>
              </View>

              {/* Storage Bar */}
              <View style={styles.metricSection}>
                <View style={styles.metricRow}>
                  <View style={styles.metricLabelRow}>
                    <Ionicons name="cloud-outline" size={14} color={colors.primaryLight} />
                    <Text style={styles.metricTitle}>Cloud Storage</Text>
                  </View>
                  <Text style={styles.metricValue}>
                    {client.storageUsedMB} MB / {client.storageLimitMB} MB ({storagePercent}%)
                  </Text>
                </View>
                <View style={styles.barBg}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${storagePercent}%`,
                        backgroundColor:
                          storagePercent > 85 ? colors.danger : colors.primaryLight,
                      },
                    ]}
                  />
                </View>
              </View>
            </AppCard>
          );
        })}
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
  totalsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  totalCard: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
  },
  totalIconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  totalLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },
  clientUsageCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  clientUsageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  clientName: {
    ...typography.h3,
    fontSize: 15,
  },
  clientSub: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  metricSection: {
    marginTop: spacing.sm,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  metricLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricTitle: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.text,
  },
  barBg: {
    height: 6,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
});
