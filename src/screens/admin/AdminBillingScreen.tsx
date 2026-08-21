import React, { useState } from 'react';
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
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const AdminBillingScreen: React.FC = () => {
  const { adminClients, updateClientPlan } = useApp();

  const [filterBilling, setFilterBilling] = useState<'all' | 'paid' | 'overdue'>('all');

  const totalMRR = adminClients.reduce((acc, c) => acc + c.mrr, 0);
  const paidMRR = adminClients
    .filter((c) => c.billingStatus === 'paid')
    .reduce((acc, c) => acc + c.mrr, 0);
  const overdueMRR = totalMRR - paidMRR;

  const filteredClients = adminClients.filter(
    (c) => filterBilling === 'all' || c.billingStatus === filterBilling
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Billing & Revenue"
        subtitle={`Total Platform MRR: $${totalMRR.toLocaleString()}/mo`}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* MRR Summary Card */}
        <AppCard style={styles.revenueCard}>
          <View style={styles.revenueHeader}>
            <View>
              <Text style={styles.revenueCaption}>MONTHLY RECURRING REVENUE (MRR)</Text>
              <Text style={styles.revenueTotal}>${totalMRR.toLocaleString()}</Text>
            </View>
            <View style={styles.healthBadge}>
              <Ionicons name="trending-up" size={16} color={colors.success} />
              <Text style={styles.healthText}>Healthy</Text>
            </View>
          </View>

          {/* Revenue Breakdown */}
          <View style={styles.breakdownRow}>
            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownLabel}>Collected This Cycle</Text>
              <Text style={[styles.breakdownValue, { color: colors.success }]}>
                ${paidMRR.toLocaleString()}
              </Text>
              <Text style={styles.breakdownSub}>
                {adminClients.filter((c) => c.billingStatus === 'paid').length} institutes
              </Text>
            </View>

            <View style={styles.breakdownDivider} />

            <View style={styles.breakdownItem}>
              <Text style={styles.breakdownLabel}>Overdue Invoices</Text>
              <Text style={[styles.breakdownValue, { color: colors.danger }]}>
                ${overdueMRR.toLocaleString()}
              </Text>
              <Text style={styles.breakdownSub}>
                {adminClients.filter((c) => c.billingStatus === 'overdue').length} institutes
              </Text>
            </View>
          </View>
        </AppCard>

        {/* Filter Pills */}
        <View style={styles.filterPillsRow}>
          {[
            { key: 'all', label: `All Accounts (${adminClients.length})` },
            { key: 'paid', label: 'Paid Current' },
            { key: 'overdue', label: 'Overdue Dues' },
          ].map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.filterPill,
                filterBilling === item.key && styles.filterPillActive,
              ]}
              onPress={() => setFilterBilling(item.key as any)}
            >
              <Text
                style={[
                  styles.filterPillText,
                  filterBilling === item.key && styles.filterPillTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Client Subscriptions List */}
        <Text style={styles.sectionHeader}>INSTITUTE SUBSCRIPTIONS</Text>

        {filteredClients.map((client) => (
          <AppCard key={client.id} style={styles.billingCard}>
            <View style={styles.billingCardTop}>
              <View style={{ flex: 1 }}>
                <Text style={styles.clientName}>{client.name}</Text>
                <Text style={styles.clientMeta}>
                  {client.instituteCode} • {client.plan} Plan
                </Text>
              </View>

              <View style={{ alignItems: 'flex-end' }}>
                <Badge
                  label={client.billingStatus.toUpperCase()}
                  variant={client.billingStatus === 'paid' ? 'success' : 'danger'}
                />
                <Text style={styles.clientPlanPrice}>${client.mrr} / month</Text>
              </View>
            </View>

            <View style={styles.billingFooter}>
              <View style={styles.billingMetaItem}>
                <Ionicons name="calendar-outline" size={12} color={colors.textMuted} />
                <Text style={styles.billingMetaText}>Joined: {client.joinDate}</Text>
              </View>
              <View style={styles.billingMetaItem}>
                <Ionicons name="card-outline" size={12} color={colors.textMuted} />
                <Text style={styles.billingMetaText}>Auto-Debit Enabled</Text>
              </View>
            </View>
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
  revenueCard: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  revenueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  revenueCaption: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
  },
  revenueTotal: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginTop: 2,
  },
  healthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successMuted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.md,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  healthText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.success,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.md,
  },
  breakdownItem: {
    flex: 1,
    alignItems: 'center',
  },
  breakdownDivider: {
    width: 1,
    height: 44,
    backgroundColor: colors.cardBorderSubtle,
  },
  breakdownLabel: {
    ...typography.caption,
    color: colors.textMuted,
    fontSize: 11,
  },
  breakdownValue: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  breakdownSub: {
    fontSize: 10,
    color: colors.textMuted,
  },
  filterPillsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  filterPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  filterPillActive: {
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderColor: colors.accentCyan,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterPillTextActive: {
    color: colors.accentCyan,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  billingCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  billingCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  clientName: {
    ...typography.h3,
    fontSize: 15,
  },
  clientMeta: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  clientPlanPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: 4,
  },
  billingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
  },
  billingMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  billingMetaText: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
