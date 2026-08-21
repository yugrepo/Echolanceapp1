import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Switch,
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

export const InstituteProfileScreen: React.FC = () => {
  const { instituteProfile, updateInstituteProfile, batches, logout } = useApp();

  const [showEditModal, setShowEditModal] = useState(false);
  const [instName, setInstName] = useState(instituteProfile.name);
  const [instTagline, setInstTagline] = useState(instituteProfile.tagline);
  const [instEmail, setInstEmail] = useState(instituteProfile.email);
  const [instPhone, setInstPhone] = useState(instituteProfile.phone);
  const [instAddress, setInstAddress] = useState(instituteProfile.address);
  const [instPrincipal, setInstPrincipal] = useState(instituteProfile.principalName);

  const toggleNotification = (key: keyof typeof instituteProfile.notifications) => {
    updateInstituteProfile({
      notifications: {
        ...instituteProfile.notifications,
        [key]: !instituteProfile.notifications[key],
      },
    });
  };

  const handleSaveProfile = () => {
    updateInstituteProfile({
      name: instName,
      tagline: instTagline,
      email: instEmail,
      phone: instPhone,
      address: instAddress,
      principalName: instPrincipal,
    });
    setShowEditModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Settings & Profile"
        subtitle={`Institute Workspace: ${instituteProfile.code}`}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card Header */}
        <AppCard style={styles.profileHeaderCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarLargeText}>{instituteProfile.logoPlaceholder}</Text>
          </View>
          <Text style={styles.instituteName}>{instituteProfile.name}</Text>
          <Text style={styles.instituteTagline}>{instituteProfile.tagline}</Text>

          <View style={styles.badgeRow}>
            <Badge label={`CODE: ${instituteProfile.code}`} variant="primary" />
            <Badge label={`EST. ${instituteProfile.establishedYear}`} variant="neutral" />
          </View>

          <AppButton
            title="Edit Institute Details"
            variant="secondary"
            size="small"
            icon="pencil-outline"
            onPress={() => setShowEditModal(true)}
            style={styles.editBtn}
          />
        </AppCard>

        {/* Contact Information */}
        <Text style={styles.sectionHeader}>INSTITUTE CONTACT & DIRECTORY</Text>
        <AppCard style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={16} color={colors.primaryLight} />
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Principal / Director</Text>
              <Text style={styles.infoValue}>{instituteProfile.principalName}</Text>
            </View>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={16} color={colors.accentCyan} />
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Official Email</Text>
              <Text style={styles.infoValue}>{instituteProfile.email}</Text>
            </View>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={16} color={colors.success} />
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Helpline Phone</Text>
              <Text style={styles.infoValue}>{instituteProfile.phone}</Text>
            </View>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={16} color={colors.warning} />
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Campus Address</Text>
              <Text style={styles.infoValue}>{instituteProfile.address}</Text>
            </View>
          </View>
        </AppCard>

        {/* Active Batches List */}
        <Text style={styles.sectionHeader}>ACTIVE BATCHES ({batches.length})</Text>
        <AppCard style={styles.batchesCard}>
          {batches.map((batch, index) => (
            <React.Fragment key={batch.id}>
              <View style={styles.batchRow}>
                <View style={styles.batchInfoCol}>
                  <Text style={styles.batchName}>{batch.name}</Text>
                  <Text style={styles.batchMeta}>
                    {batch.timing} • {batch.days}
                  </Text>
                </View>
                <Badge label={`${batch.studentCount} Students`} variant="primary" />
              </View>
              {index < batches.length - 1 && <View style={styles.infoDivider} />}
            </React.Fragment>
          ))}
        </AppCard>

        {/* Notification Preferences */}
        <Text style={styles.sectionHeader}>NOTIFICATION PREFERENCES (MOCK)</Text>
        <AppCard style={styles.preferencesCard}>
          <View style={styles.switchRow}>
            <View style={{ flex: 1, marginRight: spacing.md }}>
              <Text style={styles.switchTitle}>Push Notifications</Text>
              <Text style={styles.switchSub}>Receive alerts on attendance and exam submission</Text>
            </View>
            <Switch
              value={instituteProfile.notifications.pushEnabled}
              onValueChange={() => toggleNotification('pushEnabled')}
              trackColor={{ false: colors.cardBorder, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.switchRow}>
            <View style={{ flex: 1, marginRight: spacing.md }}>
              <Text style={styles.switchTitle}>Automated Fee Reminders</Text>
              <Text style={styles.switchSub}>Send parent reminder triggers for overdue balances</Text>
            </View>
            <Switch
              value={instituteProfile.notifications.feeReminders}
              onValueChange={() => toggleNotification('feeReminders')}
              trackColor={{ false: colors.cardBorder, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.switchRow}>
            <View style={{ flex: 1, marginRight: spacing.md }}>
              <Text style={styles.switchTitle}>Daily Attendance SMS / Email</Text>
              <Text style={styles.switchSub}>Dispatch absent notices to parents automatically</Text>
            </View>
            <Switch
              value={instituteProfile.notifications.attendanceAlerts}
              onValueChange={() => toggleNotification('attendanceAlerts')}
              trackColor={{ false: colors.cardBorder, true: colors.primary }}
              thumbColor={colors.white}
            />
          </View>
        </AppCard>

        {/* Session Logout Action */}
        <View style={styles.logoutSection}>
          <AppButton
            title="Log Out of Institute Workspace"
            variant="danger"
            size="large"
            icon="log-out-outline"
            onPress={logout}
          />
          <Text style={styles.logoutNotice}>
            Clears the mock session and returns you to the login screen.
          </Text>
        </View>
      </ScrollView>

      {/* Edit Institute Modal */}
      <ModalSheet
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Institute Information"
        subtitle="Update public directory and campus details"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowEditModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Save Profile"
              variant="primary"
              onPress={handleSaveProfile}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Institute Name *"
          value={instName}
          onChangeText={setInstName}
        />
        <AppTextInput
          label="Tagline / Motto"
          value={instTagline}
          onChangeText={setInstTagline}
        />
        <AppTextInput
          label="Principal / Director"
          value={instPrincipal}
          onChangeText={setInstPrincipal}
        />
        <AppTextInput
          label="Official Email"
          value={instEmail}
          onChangeText={setInstEmail}
          keyboardType="email-address"
        />
        <AppTextInput
          label="Helpline Phone"
          value={instPhone}
          onChangeText={setInstPhone}
          keyboardType="phone-pad"
        />
        <AppTextInput
          label="Campus Address"
          value={instAddress}
          onChangeText={setInstAddress}
          multiline
        />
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
  profileHeaderCard: {
    alignItems: 'center',
    padding: spacing.xl,
    marginBottom: spacing.xl,
  },
  avatarLarge: {
    width: 68,
    height: 68,
    borderRadius: radius.xl,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarLargeText: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primaryLight,
  },
  instituteName: {
    ...typography.h2,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 4,
  },
  instituteTagline: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  editBtn: {
    minWidth: 180,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  infoCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginTop: 2,
  },
  infoDivider: {
    height: 1,
    backgroundColor: colors.cardBorderSubtle,
    marginVertical: spacing.sm,
  },
  batchesCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  batchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  batchInfoCol: {
    flex: 1,
    marginRight: spacing.md,
  },
  batchName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  batchMeta: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  preferencesCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  switchTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  switchSub: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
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
});
