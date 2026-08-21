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
import { AppButton } from '../../components/common/AppButton';
import { AppTextInput } from '../../components/common/AppTextInput';
import { Badge } from '../../components/common/Badge';
import { SearchBar } from '../../components/common/SearchBar';
import { ModalSheet } from '../../components/common/ModalSheet';
import { EmptyState } from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { AdminClient, ClientPlan, ClientStage } from '../../types';

export const AdminClientsScreen: React.FC = () => {
  const { adminClients, addAdminClient, updateClientStage, updateClientPlan } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState<string>('all');
  const [selectedClientForDetail, setSelectedClientForDetail] = useState<AdminClient | null>(null);

  // Add Client Modal State
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [clientName, setClientName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientPlan, setClientPlan] = useState<ClientPlan>('Pro');
  const [clientStage, setClientStage] = useState<ClientStage>('Lead');

  const filteredClients = adminClients.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instituteCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlan = selectedPlanFilter === 'all' || c.plan === selectedPlanFilter;
    return matchesSearch && matchesPlan;
  });

  const handleCreateClient = () => {
    if (!clientName.trim() || !contactPerson.trim()) return;

    const mrr = clientPlan === 'Enterprise' ? 799 : clientPlan === 'Pro' ? 449 : 199;
    const code = `INS-${Math.floor(1000 + Math.random() * 9000)}`;

    addAdminClient({
      name: clientName,
      instituteCode: code,
      contactPerson,
      email: clientEmail || `${clientName.toLowerCase().replace(/\s+/g, '')}@institute.edu`,
      phone: clientPhone || '+1 555-0199',
      plan: clientPlan,
      stage: clientStage,
      mrr,
      billingStatus: 'paid',
      activeStudents: 25,
      storageLimitMB: clientPlan === 'Enterprise' ? 10000 : 5000,
      queryLimit: clientPlan === 'Enterprise' ? 5000 : 2500,
    });

    setClientName('');
    setContactPerson('');
    setClientEmail('');
    setClientPhone('');
    setShowAddClientModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Institute Clients"
        subtitle={`${adminClients.length} Organizations Enrolled • Multi-Tenant`}
        rightAction={
          <AppButton
            title="+ Add Client"
            size="small"
            variant="primary"
            onPress={() => setShowAddClientModal(true)}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by institute name, contact, or code..."
        />

        {/* Plan Filter Horizontal Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterPillsRow}
        >
          {['all', 'Enterprise', 'Pro', 'Starter'].map((plan) => (
            <TouchableOpacity
              key={plan}
              style={[
                styles.filterPill,
                selectedPlanFilter === plan && styles.filterPillActive,
              ]}
              onPress={() => setSelectedPlanFilter(plan)}
            >
              <Text
                style={[
                  styles.filterPillText,
                  selectedPlanFilter === plan && styles.filterPillTextActive,
                ]}
              >
                {plan === 'all' ? `All Plans (${adminClients.length})` : `${plan} Tier`}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Clients Directory */}
        <Text style={styles.sectionHeader}>CLIENT ACCOUNTS ({filteredClients.length})</Text>

        {filteredClients.length === 0 ? (
          <EmptyState
            icon="business-outline"
            title="No client institutes found"
            description="No client matched your search or tier filter. Tap '+ Add Client' to register a new institute."
            actionTitle="+ Onboard New Client"
            onAction={() => setShowAddClientModal(true)}
          />
        ) : (
          filteredClients.map((client) => (
            <AppCard
              key={client.id}
              style={styles.clientCard}
              onPress={() => setSelectedClientForDetail(client)}
            >
              <View style={styles.clientCardTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.clientName}>{client.name}</Text>
                  <Text style={styles.clientMeta}>
                    Code: {client.instituteCode} • Joined {client.joinDate}
                  </Text>
                  <Text style={styles.clientContact}>
                    Contact: {client.contactPerson} ({client.phone})
                  </Text>
                </View>

                <View style={styles.badgesCol}>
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
                  <Badge label={client.plan} variant="primary" style={{ marginTop: 4 }} />
                </View>
              </View>

              {/* Quick Metrics Strip */}
              <View style={styles.metricsStrip}>
                <View style={styles.metricItem}>
                  <Ionicons name="people-outline" size={12} color={colors.textMuted} />
                  <Text style={styles.metricText}>{client.activeStudents} Students</Text>
                </View>
                <Text style={styles.metricDivider}>•</Text>
                <View style={styles.metricItem}>
                  <Ionicons name="sparkles-outline" size={12} color={colors.accentCyan} />
                  <Text style={styles.metricText}>{client.chatbotQueriesMonth} Queries/mo</Text>
                </View>
                <Text style={styles.metricDivider}>•</Text>
                <View style={styles.metricItem}>
                  <Ionicons name="wallet-outline" size={12} color={colors.success} />
                  <Text style={styles.metricText}>${client.mrr}/mo</Text>
                </View>
              </View>
            </AppCard>
          ))
        )}
      </ScrollView>

      {/* Add Client Modal */}
      <ModalSheet
        visible={showAddClientModal}
        onClose={() => setShowAddClientModal(false)}
        title="Add New Institute Client"
        subtitle="Provision a new tenant organization on Echolance"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowAddClientModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Register Client"
              variant="primary"
              onPress={handleCreateClient}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Institute / Organization Name *"
          placeholder="e.g. Apex Learning Institute"
          value={clientName}
          onChangeText={setClientName}
        />
        <AppTextInput
          label="Primary Administrator / Contact Person *"
          placeholder="e.g. Dr. Arthur Pendelton"
          value={contactPerson}
          onChangeText={setContactPerson}
        />
        <AppTextInput
          label="Admin Email Address"
          placeholder="e.g. admin@apexlearning.edu"
          value={clientEmail}
          onChangeText={setClientEmail}
          keyboardType="email-address"
        />
        <AppTextInput
          label="Phone Number"
          placeholder="e.g. +1 555-4490"
          value={clientPhone}
          onChangeText={setClientPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.selectLabel}>SUBSCRIPTION PLAN TIER *</Text>
        <View style={styles.tierSelectRow}>
          {(['Starter', 'Pro', 'Enterprise'] as ClientPlan[]).map((tier) => (
            <TouchableOpacity
              key={tier}
              style={[
                styles.tierOption,
                clientPlan === tier && styles.tierOptionActive,
              ]}
              onPress={() => setClientPlan(tier)}
            >
              <Text
                style={[
                  styles.tierOptionTitle,
                  clientPlan === tier && styles.tierOptionTitleActive,
                ]}
              >
                {tier}
              </Text>
              <Text style={styles.tierOptionPrice}>
                {tier === 'Enterprise' ? '$799/mo' : tier === 'Pro' ? '$449/mo' : '$199/mo'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.selectLabel}>INITIAL PIPELINE STAGE</Text>
        <View style={styles.stageSelectGrid}>
          {(['Lead', 'Setup', 'Live'] as ClientStage[]).map((stage) => (
            <TouchableOpacity
              key={stage}
              style={[
                styles.stageOption,
                clientStage === stage && styles.stageOptionActive,
              ]}
              onPress={() => setClientStage(stage)}
            >
              <Text
                style={[
                  styles.stageOptionText,
                  clientStage === stage && styles.stageOptionTextActive,
                ]}
              >
                {stage}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ModalSheet>

      {/* Client Detail View Modal */}
      {selectedClientForDetail && (
        <ModalSheet
          visible={!!selectedClientForDetail}
          onClose={() => setSelectedClientForDetail(null)}
          title={selectedClientForDetail.name}
          subtitle={`Code: ${selectedClientForDetail.instituteCode} • Joined ${selectedClientForDetail.joinDate}`}
          footer={
            <AppButton
              title="Close Details"
              variant="secondary"
              onPress={() => setSelectedClientForDetail(null)}
            />
          }
        >
          {/* Quick Metrics */}
          <View style={styles.detailStatsGrid}>
            <View style={styles.detailStatBox}>
              <Text style={styles.detailStatLabel}>MRR</Text>
              <Text style={styles.detailStatValue}>${selectedClientForDetail.mrr}</Text>
              <Text style={styles.detailStatSub}>{selectedClientForDetail.plan} Plan</Text>
            </View>

            <View style={styles.detailStatBox}>
              <Text style={styles.detailStatLabel}>STAGE</Text>
              <Badge
                label={selectedClientForDetail.stage}
                variant={
                  selectedClientForDetail.stage === 'Live'
                    ? 'success'
                    : selectedClientForDetail.stage === 'Setup'
                    ? 'info'
                    : selectedClientForDetail.stage === 'Lead'
                    ? 'warning'
                    : 'danger'
                }
              />
              <Text style={styles.detailStatSub}>{selectedClientForDetail.billingStatus.toUpperCase()}</Text>
            </View>
          </View>

          {/* Usage Metrics */}
          <Text style={styles.detailSectionTitle}>RESOURCE USAGE</Text>
          <AppCard style={styles.detailUsageCard}>
            <View style={styles.usageRow}>
              <Text style={styles.usageLabel}>AI Chatbot Queries:</Text>
              <Text style={styles.usageValue}>
                {selectedClientForDetail.chatbotQueriesMonth} / {selectedClientForDetail.queryLimit}
              </Text>
            </View>
            <View style={styles.usageBarBg}>
              <View
                style={[
                  styles.usageBarFill,
                  {
                    width: `${Math.min(
                      100,
                      (selectedClientForDetail.chatbotQueriesMonth /
                        selectedClientForDetail.queryLimit) *
                        100
                    )}%`,
                    backgroundColor: colors.accentCyan,
                  },
                ]}
              />
            </View>

            <View style={[styles.usageRow, { marginTop: spacing.md }]}>
              <Text style={styles.usageLabel}>Cloud Storage Used:</Text>
              <Text style={styles.usageValue}>
                {selectedClientForDetail.storageUsedMB} MB / {selectedClientForDetail.storageLimitMB} MB
              </Text>
            </View>
            <View style={styles.usageBarBg}>
              <View
                style={[
                  styles.usageBarFill,
                  {
                    width: `${Math.min(
                      100,
                      (selectedClientForDetail.storageUsedMB /
                        selectedClientForDetail.storageLimitMB) *
                        100
                    )}%`,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            </View>
          </AppCard>

          {/* Pipeline Stage Quick Switcher */}
          <Text style={styles.detailSectionTitle}>CHANGE ONBOARDING STAGE</Text>
          <View style={styles.stageSwitchRow}>
            {(['Lead', 'Setup', 'Live', 'Churned'] as ClientStage[]).map((stage) => (
              <TouchableOpacity
                key={stage}
                style={[
                  styles.stageSwitchBtn,
                  selectedClientForDetail.stage === stage && styles.stageSwitchBtnActive,
                ]}
                onPress={() => {
                  updateClientStage(selectedClientForDetail.id, stage);
                  setSelectedClientForDetail({ ...selectedClientForDetail, stage });
                }}
              >
                <Text
                  style={[
                    styles.stageSwitchText,
                    selectedClientForDetail.stage === stage && styles.stageSwitchTextActive,
                  ]}
                >
                  {stage}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ModalSheet>
      )}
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
  filterPillsRow: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
    paddingVertical: spacing.xs,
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
  clientCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  clientCardTop: {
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
    color: colors.accentCyan,
    marginTop: 2,
  },
  clientContact: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  badgesCol: {
    alignItems: 'flex-end',
  },
  metricsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  metricDivider: {
    fontSize: 10,
    color: colors.textMuted,
  },
  modalFooterRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  selectLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  tierSelectRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tierOption: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    alignItems: 'center',
  },
  tierOptionActive: {
    borderColor: colors.accentCyan,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
  },
  tierOptionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  tierOptionTitleActive: {
    color: colors.accentCyan,
  },
  tierOptionPrice: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  stageSelectGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  stageOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    alignItems: 'center',
  },
  stageOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  stageOptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  stageOptionTextActive: {
    color: colors.text,
  },
  detailStatsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  detailStatBox: {
    flex: 1,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    alignItems: 'center',
  },
  detailStatLabel: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '700',
    marginBottom: 4,
  },
  detailStatValue: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  detailStatSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  detailSectionTitle: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  detailUsageCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  usageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  usageLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  usageValue: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  usageBarBg: {
    height: 6,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: 3,
    overflow: 'hidden',
  },
  usageBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  stageSwitchRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  stageSwitchBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    alignItems: 'center',
  },
  stageSwitchBtnActive: {
    borderColor: colors.accentCyan,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
  },
  stageSwitchText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  stageSwitchTextActive: {
    color: colors.accentCyan,
  },
});
