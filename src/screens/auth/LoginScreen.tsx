import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../theme/theme';
import { AppTextInput } from '../../components/common/AppTextInput';
import { AppButton } from '../../components/common/AppButton';
import { SegmentedControl } from '../../components/common/SegmentedControl';
import { ModalSheet } from '../../components/common/ModalSheet';
import { useApp } from '../../context/AppContext';

export const LoginScreen: React.FC = () => {
  const { login } = useApp();

  const [selectedRole, setSelectedRole] = useState<'institute' | 'admin'>('institute');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleRoleChange = (role: 'institute' | 'admin') => {
    setSelectedRole(role);
    setError('');
    // Prefill helper placeholders depending on role
    if (role === 'institute') {
      setEmail('director@apexacademy.edu');
      setPassword('apex2026');
    } else {
      setEmail('marcus@echolance.io');
      setPassword('admin2026');
    }
  };

  const handleLogin = () => {
    // Non-empty validation only
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password to proceed');
      return;
    }
    setError('');
    login(selectedRole, email, password);
  };

  const fillQuickCredentials = (role: 'institute' | 'admin') => {
    setSelectedRole(role);
    if (role === 'institute') {
      setEmail('director@apexacademy.edu');
      setPassword('demo123');
    } else {
      setEmail('marcus@echolance.io');
      setPassword('demo123');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Header */}
          <View style={styles.headerSection}>
            <View style={styles.logoBadge}>
              <Ionicons name="flash" size={28} color={colors.primary} />
            </View>
            <Text style={styles.appName}>ECHOLANCE</Text>
            <Text style={styles.appTagline}>
              Institute Management & Platform Administration
            </Text>
          </View>

          {/* Login Card */}
          <View style={styles.loginCard}>
            <Text style={styles.welcomeText}>Welcome back</Text>
            <Text style={styles.instructionsText}>
              Select your role to sign into your workspace
            </Text>

            {/* Role Toggle */}
            <View style={styles.roleToggleSection}>
              <Text style={styles.roleLabel}>Select Workspace Role</Text>
              <SegmentedControl<'institute' | 'admin'>
                options={[
                  { value: 'institute', label: 'Institute' },
                  { value: 'admin', label: 'Admin' },
                ]}
                selectedValue={selectedRole}
                onSelect={handleRoleChange}
              />
            </View>

            {/* Input Fields */}
            <AppTextInput
              label="Email Address"
              placeholder={
                selectedRole === 'institute'
                  ? 'e.g. director@apexacademy.edu'
                  : 'e.g. marcus@echolance.io'
              }
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setError('');
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              leftIcon={<Ionicons name="mail-outline" size={18} color={colors.textSecondary} />}
            />

            <AppTextInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setError('');
              }}
              secureTextEntry
              leftIcon={<Ionicons name="lock-closed-outline" size={18} color={colors.textSecondary} />}
            />

            {error ? (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle" size={16} color={colors.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Forgot Password Trigger */}
            <TouchableOpacity
              onPress={() => setShowForgotModal(true)}
              style={styles.forgotPassBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotPassText}>Forgot password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <AppButton
              title={`Sign In as ${selectedRole === 'institute' ? 'Institute' : 'Admin'}`}
              onPress={handleLogin}
              icon="log-in-outline"
              iconPosition="right"
              variant="primary"
              size="large"
              style={styles.signInButton}
            />

            {/* Demo Quick Fill Shortcuts */}
            <View style={styles.quickFillSection}>
              <Text style={styles.quickFillLabel}>1-Tap Demo Shortcuts</Text>
              <View style={styles.quickButtonsRow}>
                <TouchableOpacity
                  style={[
                    styles.quickDemoBtn,
                    selectedRole === 'institute' && styles.quickDemoBtnActive,
                  ]}
                  onPress={() => fillQuickCredentials('institute')}
                >
                  <Ionicons name="school-outline" size={14} color={colors.primaryLight} />
                  <Text style={styles.quickDemoText}>Demo Institute</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.quickDemoBtn,
                    selectedRole === 'admin' && styles.quickDemoBtnActive,
                  ]}
                  onPress={() => fillQuickCredentials('admin')}
                >
                  <Ionicons name="shield-checkmark-outline" size={14} color={colors.accentCyan} />
                  <Text style={styles.quickDemoText}>Demo Admin</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Forgot Password Static Modal */}
      <ModalSheet
        visible={showForgotModal}
        onClose={() => setShowForgotModal(false)}
        title="Password Reset"
        subtitle="Prototype Information Notice"
      >
        <View style={styles.modalInfoContent}>
          <View style={styles.infoIconBox}>
            <Ionicons name="information-circle" size={32} color={colors.info} />
          </View>
          <Text style={styles.modalHeading}>Static Password Recovery Notice</Text>
          <Text style={styles.modalBody}>
            In this prototype build of Echolance, password authentication is mocked. Any non-empty email and password will instantly log you in to test all dashboards and features.
          </Text>
          <Text style={styles.modalSubtext}>
            In the production build, this will send a secure 6-digit one-time password (OTP) and recovery link to your registered email.
          </Text>
          <AppButton
            title="Understood, Back to Login"
            onPress={() => setShowForgotModal(false)}
            variant="secondary"
            style={{ marginTop: spacing.lg }}
          />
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
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: radius.xl,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 2,
  },
  appTagline: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  loginCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.xl,
  },
  welcomeText: {
    ...typography.h2,
    fontSize: 20,
    marginBottom: 4,
  },
  instructionsText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  roleToggleSection: {
    marginBottom: spacing.lg,
  },
  roleLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.dangerMuted,
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.md,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    fontWeight: '500',
    flex: 1,
  },
  forgotPassBtn: {
    alignSelf: 'flex-end',
    marginBottom: spacing.lg,
  },
  forgotPassText: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  signInButton: {
    width: '100%',
  },
  quickFillSection: {
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
  },
  quickFillLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  quickButtonsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickDemoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: radius.sm,
    gap: 6,
  },
  quickDemoBtnActive: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  quickDemoText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  modalInfoContent: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  infoIconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.infoMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  modalHeading: {
    ...typography.h3,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  modalBody: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  modalSubtext: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
