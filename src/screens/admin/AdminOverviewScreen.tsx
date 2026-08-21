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

export const AdminOverviewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { adminClients, supportTickets } = useApp();

  const totalClients = adminClients.length;
  const liveClients = adminClients.filter((c) => c.stage === 'Live').length;
  const setupClients = adminClients.filter((c) => c.stage === 'Setup').length;
  const leadClients = adminClients.filter((c) => c.stage === 'Lead').length;
  const churnedClients = adminClients.filter((c) => c.stage === 'Churned').length;

  const totalMRR = adminClients.reduce((acc, c) => acc + c.mrr, 0);
  const openTicketsCount = supportTickets.filter((t) => t.status === 'open').length;

  // Platform total queries
  const totalBotQueries = adminClients.reduce((acc, c) => acc + c.chatbotQueriesMonth, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Echolance Super Admin"
        subtitle="SaaS Platform Operations & Analytics Hub"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Executive Card */}
        <AppCard style={styles.executiveCard}>
          <View style={styles.executiveRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.execCaption}>PLATFORM OVERVIEW</Text>
              <Text style={styles.execTitle}>Enterprise Management Console</Text>
              <Text style={styles.execSub}>
                {liveClients} live institutes running on Echolance Engine
              </Text>
            </View>
            <View style={styles.execIconCircle}>
              <Ionicons name="shield-checkmark" size={24} color={colors.accentCyan} />
            </View>
          </View>
        </AppCard>

        {/* Primary KPI Grid */}
        <Text style={styles.sectionHeader}>PLATFORM METRICS</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard
              title="Total Clients"
              value={totalClients}
              subtitle={`${liveClients} Live • ${setupClients} In Setup`}
              icon="business-outline"
              accentColor={colors.accentCyan}
              onPress={() => navigation.navigate('AdminClientsTab')}
              trend={{ value: '+2 this month', isPositive: true }}
            />
            <StatCard
              title="Monthly MRR"
              value={`$${totalMRR.toLocaleString()}`}
              subtitle="Active subscription revenue"
              icon="wallet-outline"
              accentColor={colors.success}
              onPress={() => navigation.navigate('AdminMoreTab', { screen: 'AdminBilling' })}
              trend={{ value: '+18.4% YoY', isPositive: true }}
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              title="Open Tickets"
              value={openTicketsCount}
              subtitle={`${supportTickets.length} total tickets logged`}
              icon="headset-outline"
              accentColor={openTicketsCount > 0 ? colors.warning : colors.success}
              onPress={() => navigation.navigate('AdminSupportTab')}
            />
            <StatCard
              title="AI Queries / Mo"
              value={totalBotQueries.toLocaleString()}
              subtitle="Chatbot API requests"
              icon="sparkles-outline"
              accentColor={colors.accentPurple}
              onPress={() => navigation.navigate('AdminMoreTab', { screen: 'AdminUsage' })}
            />
          </View>
        </View>

        {/* Client Pipeline Breakdown */}
        <Text style={styles.sectionHeader}>ONBOARDING PIPELINE BREAKDOWN</Text>
        <AppCard style={styles.pipelineCard}>
          <View style={styles.pipelineRow}>
            <TouchableOpacity
              style={styles.pipelineStage}
              onPress={() => navigation.navigate('AdminPipelineTab')}
            >
              <View style={[styles.pipelineDot, { backgroundColor: colors.warning }]} />
              <Text style={styles.pipelineCount}>{leadClients}</Text>
              <Text style={styles.pipelineLabel}>Leads</Text>
            </TouchableOpacity>

            <View style={styles.pipelineArrow}>
              <Ionicons name="arrow-forward" size={14} color={colors.textMuted} />
            </View>

            <TouchableOpacity
              style={styles.pipelineStage}
              onPress={() => navigation.navigate('AdminPipelineTab')}
            >
              <View style={[styles.pipelineDot, { backgroundColor: colors.info }]} />
              <Text style={styles.pipelineCount}>{setupClients}</Text>
              <Text style={styles.pipelineLabel}>Setup</Text>
            </TouchableOpacity>

            <View style={styles.pipelineArrow}>
              <Ionicons name="arrow-forward" size={14} color={colors.textMuted} />
            </View>

            <TouchableOpacity
              style={styles.pipelineStage}
              onPress={() => navigation.navigate('AdminPipelineTab')}
            >
              <View style={[styles.pipelineDot, { backgroundColor: colors.success }]} />
              <Text style={styles.pipelineCount}>{liveClients}</Text>
              <Text style={styles.pipelineLabel}>Live</Text>
            </TouchableOpacity>

            <View style={styles.pipelineArrow}>
              <Ionicons name="arrow-forward" size={14} color={colors.textMuted} />
            </View>

            <TouchableOpacity
              style={styles.pipelineStage}
              onPress={() => navigation.navigate('AdminPipelineTab')}
            >
              <View style={[styles.pipelineDot, { backgroundColor: colors.danger }]} />
              <Text style={styles.pipelineCount}>{churnedClients}</Text>
              <Text style={styles.pipelineLabel}>Churned</Text>
            </TouchableOpacity>
          </View>
        </AppCard>

        {/* Recent Client Institutes */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>REGISTERED INSTITUTES</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('AdminClientsTab')}
          >
            <Text style={styles.viewAllText}>View All Clients →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.clientList}>
          {adminClients.slice(0, 3).map((client) => (
            <AppCard
              key={client.id}
              style={styles.clientCard}
              onPress={() => navigation.navigate('AdminClientsTab')}
            >
              <View style={styles.clientTopRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.clientName}>{client.name}</Text>
                  <Text style={styles.clientContact}>
                    {client.contactPerson} • {client.phone}
                  </Text>
                </View>

                <View style={{ alignItems: 'flex-end', gap: 4 }}>
                  <Badge
                    label={client.stage}
                    variant={
                      client.stage === 'Live'
                        ? 'success'
                        : client.stage === 'Setup'
                        ? 'info'
                        : client.stage === 'Lead'
                        ? 'warning'
                        : 'danger'
                    }
                  />
                  <Text style={styles.clientMRR}>${client.mrr}/mo</Text>
                </View>
              </View>
            </AppCard>
          ))}
        </View>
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
  executiveCard: {
    backgroundColor: colors.card,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  executiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  execCaption: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.accentCyan,
    letterSpacing: 0.8,
  },
  execTitle: {
    ...typography.h2,
    fontSize: 18,
    marginTop: 2,
    marginBottom: 2,
  },
  execSub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  execIconCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(6, 182, 212, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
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
    color: colors.accentCyan,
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
  pipelineCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  pipelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pipelineStage: {
    alignItems: 'center',
    flex: 1,
  },
  pipelineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 4,
  },
  pipelineCount: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  pipelineLabel: {
    ...typography.caption,
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  pipelineArrow: {
    paddingHorizontal: 2,
  },
  clientList: {
    gap: spacing.sm,
  },
  clientCard: {
    padding: spacing.md,
  },
  clientTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clientName: {
    ...typography.h3,
    fontSize: 15,
  },
  clientContact: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  clientMRR: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
  },
});
