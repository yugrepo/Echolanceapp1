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
import { ClientStage } from '../../types';

const stages: { key: ClientStage; label: string; color: string; desc: string }[] = [
  { key: 'Lead', label: 'Lead Inquiries', color: colors.warning, desc: 'Initial contact & evaluation' },
  { key: 'Setup', label: 'In Onboarding Setup', color: colors.info, desc: 'Configuring batches & timetable' },
  { key: 'Live', label: 'Active & Live', color: colors.success, desc: 'Running active student sessions' },
  { key: 'Churned', label: 'Churned / Inactive', color: colors.danger, desc: 'Expired or paused subscription' },
];

export const AdminOnboardingScreen: React.FC = () => {
  const { adminClients, updateClientStage } = useApp();

  const [selectedStageTab, setSelectedStageTab] = useState<ClientStage>('Lead');

  const getNextStage = (current: ClientStage): ClientStage | null => {
    switch (current) {
      case 'Lead':
        return 'Setup';
      case 'Setup':
        return 'Live';
      case 'Live':
        return 'Churned';
      case 'Churned':
        return 'Lead';
    }
  };

  const getPrevStage = (current: ClientStage): ClientStage | null => {
    switch (current) {
      case 'Setup':
        return 'Lead';
      case 'Live':
        return 'Setup';
      case 'Churned':
        return 'Live';
      case 'Lead':
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Onboarding Pipeline"
        subtitle="Kanban Lifecycle & Client Activation Tracker"
      />

      {/* Stage Selector Horizontal Columns */}
      <View style={styles.columnTabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.columnTabsRow}
        >
          {stages.map((stage) => {
            const isSelected = stage.key === selectedStageTab;
            const count = adminClients.filter((c) => c.stage === stage.key).length;
            return (
              <TouchableOpacity
                key={stage.key}
                style={[
                  styles.columnTab,
                  isSelected && styles.columnTabActive,
                ]}
                onPress={() => setSelectedStageTab(stage.key)}
                activeOpacity={0.7}
              >
                <View style={[styles.stageDot, { backgroundColor: stage.color }]} />
                <Text
                  style={[
                    styles.columnTabText,
                    isSelected && styles.columnTabTextActive,
                  ]}
                >
                  {stage.label}
                </Text>
                <View
                  style={[
                    styles.countBadge,
                    isSelected && { backgroundColor: colors.white },
                  ]}
                >
                  <Text
                    style={[
                      styles.countText,
                      isSelected && { color: colors.black },
                    ]}
                  >
                    {count}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stage Header Summary */}
        {(() => {
          const currentStageObj = stages.find((s) => s.key === selectedStageTab);
          const stageClients = adminClients.filter((c) => c.stage === selectedStageTab);

          return (
            <>
              <View style={styles.stageDescriptionBox}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stageDescriptionTitle}>
                    STAGE: {currentStageObj?.label.toUpperCase()}
                  </Text>
                  <Text style={styles.stageDescriptionSub}>
                    {currentStageObj?.desc}
                  </Text>
                </View>
                <Badge
                  label={`${stageClients.length} Institutes`}
                  variant={
                    selectedStageTab === 'Live'
                      ? 'success'
                      : selectedStageTab === 'Setup'
                      ? 'info'
                      : selectedStageTab === 'Lead'
                      ? 'warning'
                      : 'danger'
                  }
                />
              </View>

              {/* Client Cards for this Stage */}
              {stageClients.length === 0 ? (
                <View style={styles.emptyStageBox}>
                  <Ionicons name="folder-open-outline" size={32} color={colors.textMuted} />
                  <Text style={styles.emptyStageText}>
                    No institutes currently in {currentStageObj?.label} stage
                  </Text>
                </View>
              ) : (
                stageClients.map((client) => {
                  const next = getNextStage(client.stage);
                  const prev = getPrevStage(client.stage);

                  return (
                    <AppCard key={client.id} style={styles.kanbanCard}>
                      <View style={styles.kanbanHeader}>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.clientName}>{client.name}</Text>
                          <Text style={styles.clientMeta}>
                            Admin: {client.contactPerson} • {client.email}
                          </Text>
                          <Text style={styles.clientDate}>Joined: {client.joinDate}</Text>
                        </View>
                        <Badge label={client.plan} variant="primary" />
                      </View>

                      {/* Transition Action Controls */}
                      <View style={styles.kanbanActionsRow}>
                        {prev && (
                          <TouchableOpacity
                            style={styles.transitionBtn}
                            onPress={() => updateClientStage(client.id, prev)}
                          >
                            <Ionicons name="arrow-back" size={14} color={colors.textSecondary} />
                            <Text style={styles.transitionText}>Move to {prev}</Text>
                          </TouchableOpacity>
                        )}

                        {next && (
                          <TouchableOpacity
                            style={[styles.transitionBtn, styles.transitionBtnForward]}
                            onPress={() => updateClientStage(client.id, next)}
                          >
                            <Text style={styles.transitionTextForward}>Advance to {next}</Text>
                            <Ionicons name="arrow-forward" size={14} color={colors.accentCyan} />
                          </TouchableOpacity>
                        )}
                      </View>
                    </AppCard>
                  );
                })
              )}
            </>
          );
        })()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  columnTabsContainer: {
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceSubtle,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorderSubtle,
  },
  columnTabsRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  columnTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    gap: 6,
  },
  columnTabActive: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.accentCyan,
  },
  stageDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  columnTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  columnTabTextActive: {
    color: colors.text,
  },
  countBadge: {
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.full,
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  stageDescriptionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.lg,
  },
  stageDescriptionTitle: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: 0.5,
  },
  stageDescriptionSub: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  emptyStageBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
    gap: 8,
  },
  emptyStageText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  kanbanCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  kanbanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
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
  clientDate: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  kanbanActionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
  },
  transitionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    gap: 4,
  },
  transitionBtnForward: {
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
  },
  transitionText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  transitionTextForward: {
    fontSize: 11,
    color: colors.accentCyan,
    fontWeight: '700',
  },
});
