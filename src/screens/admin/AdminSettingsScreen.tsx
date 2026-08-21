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
import { ModalSheet } from '../../components/common/ModalSheet';
import { useApp } from '../../context/AppContext';
import { TeamMember } from '../../types';

export const AdminSettingsScreen: React.FC = () => {
  const { adminProfile, teamMembers, addTeamMember, removeTeamMember, logout } = useApp();

  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberRole, setMemberRole] = useState<TeamMember['role']>('Support Specialist');

  const handleAddMember = () => {
    if (!memberName.trim() || !memberEmail.trim()) return;

    addTeamMember({
      name: memberName,
      email: memberEmail,
      role: memberRole,
      status: 'active',
    });

    setMemberName('');
    setMemberEmail('');
    setShowAddMemberModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Admin Console & Team"
        subtitle="Platform Governance & Workspace Controls"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Admin Profile Card */}
        <AppCard style={styles.adminProfileCard}>
          <View style={styles.profileRow}>
            <View style={styles.adminAvatar}>
              <Ionicons name="shield-checkmark" size={28} color={colors.accentCyan} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.adminName}>{adminProfile.name}</Text>
              <Text style={styles.adminRole}>{adminProfile.role}</Text>
              <Text style={styles.adminEmail}>{adminProfile.email}</Text>
            </View>
          </View>
        </AppCard>

        {/* System Information Card */}
        <Text style={styles.sectionHeader}>SYSTEM SPECIFICATIONS</Text>
        <AppCard style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Build Version</Text>
            <Text style={styles.infoValue}>{adminProfile.appVersion}</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Runtime Environment</Text>
            <Badge label={adminProfile.environment} variant="info" size="small" />
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Architecture Framework</Text>
            <Text style={styles.infoValue}>Expo SDK 52 • React Native 0.76</Text>
          </View>
        </AppCard>

        {/* Team Members List */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeader}>TEAM MEMBERS & ACCESS ({teamMembers.length})</Text>
          <AppButton
            title="+ Invite Member"
            size="small"
            variant="outline"
            onPress={() => setShowAddMemberModal(true)}
          />
        </View>

        <AppCard style={styles.teamCard}>
          {teamMembers.map((member, index) => (
            <React.Fragment key={member.id}>
              <View style={styles.teamMemberRow}>
                <View style={styles.memberAvatarCircle}>
                  <Text style={styles.memberAvatarText}>
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()}
                  </Text>
                </View>

                <View style={{ flex: 1, marginRight: spacing.sm }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <Badge
                      label={member.status}
                      variant={member.status === 'active' ? 'success' : 'neutral'}
                      size="small"
                    />
                  </View>
                  <Text style={styles.memberRole}>{member.role}</Text>
                  <Text style={styles.memberEmail}>{member.email}</Text>
                </View>

                {member.role !== 'Super Admin' && (
                  <TouchableOpacity
                    onPress={() => removeTeamMember(member.id)}
                    style={styles.removeMemberBtn}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Ionicons name="trash-outline" size={16} color={colors.danger} />
                  </TouchableOpacity>
                )}
              </View>
              {index < teamMembers.length - 1 && <View style={styles.infoDivider} />}
            </React.Fragment>
          ))}
        </AppCard>

        {/* Logout Action */}
        <View style={styles.logoutSection}>
          <AppButton
            title="Log Out of Admin Console"
            variant="danger"
            size="large"
            icon="log-out-outline"
            onPress={logout}
          />
          <Text style={styles.logoutNotice}>
            Clears administrative authentication token and returns to login.
          </Text>
        </View>
      </ScrollView>

      {/* Add Team Member Modal */}
      <ModalSheet
        visible={showAddMemberModal}
        onClose={() => setShowAddMemberModal(false)}
        title="Invite Team Member"
        subtitle="Grant administrative access to platform tools"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowAddMemberModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Add Member"
              variant="primary"
              onPress={handleAddMember}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Full Name *"
          placeholder="e.g. Elena Rostova"
          value={memberName}
          onChangeText={setMemberName}
        />

        <AppTextInput
          label="Email Address *"
          placeholder="e.g. elena@echolance.io"
          value={memberEmail}
          onChangeText={setMemberEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.selectLabel}>ASSIGN ROLE *</Text>
        <View style={styles.roleSelectGrid}>
          {(['Support Specialist', 'Account Manager', 'Developer'] as TeamMember['role'][]).map(
            (role) => (
              <TouchableOpacity
                key={role}
                style={[
                  styles.roleSelectOption,
                  memberRole === role && styles.roleSelectOptionActive,
                ]}
                onPress={() => setMemberRole(role)}
              >
                <Text
                  style={[
                    styles.roleSelectText,
                    memberRole === role && styles.roleSelectTextActive,
                  ]}
                >
                  {role}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>
      </ModalSheet>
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
  adminProfileCard: {
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  adminAvatar: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(6, 182, 212, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminName: {
    ...typography.h2,
    fontSize: 18,
  },
  adminRole: {
    ...typography.caption,
    color: colors.accentCyan,
    fontWeight: '600',
    marginTop: 2,
  },
  adminEmail: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  infoCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  infoLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  infoDivider: {
    height: 1,
    backgroundColor: colors.cardBorderSubtle,
    marginVertical: spacing.sm,
  },
  teamCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  teamMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  memberAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  memberAvatarText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  memberRole: {
    ...typography.caption,
    color: colors.accentCyan,
    marginTop: 1,
  },
  memberEmail: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 1,
  },
  removeMemberBtn: {
    padding: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSubtle,
  },
  logoutSection: {
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  logoutNotice: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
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
  roleSelectGrid: {
    gap: 6,
    marginBottom: spacing.md,
  },
  roleSelectOption: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  roleSelectOptionActive: {
    borderColor: colors.accentCyan,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
  },
  roleSelectText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  roleSelectTextActive: {
    color: colors.text,
    fontWeight: '700',
  },
});
