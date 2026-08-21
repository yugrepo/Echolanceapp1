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
import { Student } from '../../types';

export const FeesScreen: React.FC = () => {
  const { students, fees, recordFeePayment } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'due' | 'paid' | 'overdue'>('all');

  // Payment Recording Modal State
  const [selectedStudentForPayment, setSelectedStudentForPayment] = useState<Student | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState('Online Bank Transfer');

  // Financial Calculations
  const totalRevenuePotential = students.reduce((acc, s) => acc + (s.totalFees || 480), 0);
  const totalDuePending = students.reduce((acc, s) => acc + s.amountDue, 0);
  const totalCollected = Math.max(0, totalRevenuePotential - totalDuePending);
  const collectionPercentage = totalRevenuePotential > 0 ? Math.round((totalCollected / totalRevenuePotential) * 100) : 0;

  const paidCount = students.filter((s) => s.feeStatus === 'paid').length;
  const dueCount = students.filter((s) => s.feeStatus === 'due').length;
  const overdueCount = students.filter((s) => s.feeStatus === 'overdue').length;

  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.batchName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || s.feeStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const openPaymentModal = (student: Student) => {
    setSelectedStudentForPayment(student);
    setPaymentAmount(String(student.amountDue > 0 ? student.amountDue : student.totalFees || 480));
    setPaymentDate(new Date().toISOString().split('T')[0]);
    setPaymentMethod('Online Bank Transfer');
  };

  const handleConfirmPayment = () => {
    if (!selectedStudentForPayment || !paymentAmount) return;
    const amt = parseFloat(paymentAmount);
    if (isNaN(amt) || amt <= 0) return;

    recordFeePayment(selectedStudentForPayment.id, amt, paymentMethod);
    setSelectedStudentForPayment(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Fee Management"
        subtitle={`Term Collection: $${totalCollected.toLocaleString()} (${collectionPercentage}%)`}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Monthly Financial Summary Card */}
        <AppCard style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryCaption}>AUGUST 2026 FEE RECOVERY</Text>
              <Text style={styles.summaryTotal}>${totalCollected.toLocaleString()}</Text>
            </View>
            <View style={styles.summaryPercentageBadge}>
              <Text style={styles.summaryPercentageText}>{collectionPercentage}%</Text>
              <Text style={styles.summaryPercentageSub}>Collected</Text>
            </View>
          </View>

          {/* Visual Progress Bar */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${collectionPercentage}%` }]} />
          </View>

          {/* Detailed Numbers Breakdown */}
          <View style={styles.metricsRow}>
            <View style={styles.metricItem}>
              <View style={[styles.metricDot, { backgroundColor: colors.success }]} />
              <Text style={styles.metricLabel}>Collected</Text>
              <Text style={styles.metricValue}>${totalCollected.toLocaleString()}</Text>
              <Text style={styles.metricSub}>{paidCount} students</Text>
            </View>

            <View style={styles.metricDivider} />

            <View style={styles.metricItem}>
              <View style={[styles.metricDot, { backgroundColor: colors.warning }]} />
              <Text style={styles.metricLabel}>Pending Due</Text>
              <Text style={[styles.metricValue, { color: colors.warning }]}>
                ${totalDuePending.toLocaleString()}
              </Text>
              <Text style={styles.metricSub}>{dueCount + overdueCount} students</Text>
            </View>

            <View style={styles.metricDivider} />

            <View style={styles.metricItem}>
              <View style={[styles.metricDot, { backgroundColor: colors.primaryLight }]} />
              <Text style={styles.metricLabel}>Total Expected</Text>
              <Text style={styles.metricValue}>${totalRevenuePotential.toLocaleString()}</Text>
              <Text style={styles.metricSub}>{students.length} total</Text>
            </View>
          </View>
        </AppCard>

        {/* Filter Pills and Search */}
        <View style={styles.filterSection}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by student or batch..."
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.statusPillsRow}
          >
            <TouchableOpacity
              style={[
                styles.statusPill,
                filterStatus === 'all' && styles.statusPillActive,
              ]}
              onPress={() => setFilterStatus('all')}
            >
              <Text
                style={[
                  styles.statusPillText,
                  filterStatus === 'all' && styles.statusPillTextActive,
                ]}
              >
                All ({students.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statusPill,
                filterStatus === 'due' && styles.statusPillActive,
              ]}
              onPress={() => setFilterStatus('due')}
            >
              <Text
                style={[
                  styles.statusPillText,
                  filterStatus === 'due' && styles.statusPillTextActive,
                ]}
              >
                Due ({dueCount})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statusPill,
                filterStatus === 'overdue' && styles.statusPillActive,
              ]}
              onPress={() => setFilterStatus('overdue')}
            >
              <Text
                style={[
                  styles.statusPillText,
                  filterStatus === 'overdue' && styles.statusPillTextActive,
                ]}
              >
                Overdue ({overdueCount})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statusPill,
                filterStatus === 'paid' && styles.statusPillActive,
              ]}
              onPress={() => setFilterStatus('paid')}
            >
              <Text
                style={[
                  styles.statusPillText,
                  filterStatus === 'paid' && styles.statusPillTextActive,
                ]}
              >
                Paid ({paidCount})
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Student Fee List */}
        <Text style={styles.sectionHeader}>STUDENT ROSTER & PAYMENT STATUS</Text>

        {filteredStudents.length === 0 ? (
          <EmptyState
            icon="cash-outline"
            title="No fee records found"
            description="No student records matched your search query or selected status."
          />
        ) : (
          filteredStudents.map((student) => {
            const feeRecord = fees.find((f) => f.studentId === student.id);

            return (
              <AppCard key={student.id} style={styles.feeCard}>
                <View style={styles.feeCardTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.studentName}>{student.name}</Text>
                    <Text style={styles.studentBatch}>{student.batchName}</Text>
                    <Text style={styles.studentRoll}>Roll: {student.rollNo}</Text>
                  </View>

                  <View style={styles.statusCol}>
                    <Badge
                      label={student.feeStatus.toUpperCase()}
                      variant={
                        student.feeStatus === 'paid'
                          ? 'success'
                          : student.feeStatus === 'due'
                          ? 'warning'
                          : 'danger'
                      }
                      size="medium"
                    />
                    <Text style={styles.amountDisplay}>
                      {student.feeStatus === 'paid'
                        ? `$${student.totalFees || 480} Paid`
                        : `$${student.amountDue} Due`}
                    </Text>
                  </View>
                </View>

                {feeRecord?.lastPaymentDate && (
                  <View style={styles.paymentMetaRow}>
                    <Ionicons name="checkmark-circle-outline" size={14} color={colors.success} />
                    <Text style={styles.paymentMetaText}>
                      Last paid: {feeRecord.lastPaymentDate} via {feeRecord.paymentMethod || 'Online'}
                    </Text>
                  </View>
                )}

                <View style={styles.feeActionsRow}>
                  {student.feeStatus !== 'paid' ? (
                    <AppButton
                      title="Record Payment"
                      variant="primary"
                      size="small"
                      icon="card-outline"
                      onPress={() => openPaymentModal(student)}
                      style={{ flex: 1 }}
                    />
                  ) : (
                    <AppButton
                      title="Generate Receipt"
                      variant="secondary"
                      size="small"
                      icon="receipt-outline"
                      onPress={() => openPaymentModal(student)}
                      style={{ flex: 1 }}
                    />
                  )}
                </View>
              </AppCard>
            );
          })
        )}
      </ScrollView>

      {/* Record Payment Modal */}
      {selectedStudentForPayment && (
        <ModalSheet
          visible={!!selectedStudentForPayment}
          onClose={() => setSelectedStudentForPayment(null)}
          title="Record Fee Payment"
          subtitle={`Student: ${selectedStudentForPayment.name} (${selectedStudentForPayment.rollNo})`}
          footer={
            <View style={styles.modalFooterRow}>
              <AppButton
                title="Cancel"
                variant="ghost"
                onPress={() => setSelectedStudentForPayment(null)}
                style={{ flex: 1 }}
              />
              <AppButton
                title="Confirm & Issue Receipt"
                variant="success"
                icon="checkmark-outline"
                onPress={handleConfirmPayment}
                style={{ flex: 2 }}
              />
            </View>
          }
        >
          <AppTextInput
            label="Payment Amount ($) *"
            placeholder="e.g. 480"
            value={paymentAmount}
            onChangeText={setPaymentAmount}
            keyboardType="numeric"
          />

          <AppTextInput
            label="Date of Payment *"
            placeholder="YYYY-MM-DD"
            value={paymentDate}
            onChangeText={setPaymentDate}
          />

          <Text style={styles.selectLabel}>PAYMENT METHOD *</Text>
          <View style={styles.paymentMethodGrid}>
            {[
              'Online Bank Transfer',
              'Credit / Debit Card',
              'UPI / Electronic',
              'Cash at Reception',
            ].map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.paymentMethodOption,
                  paymentMethod === method && styles.paymentMethodOptionActive,
                ]}
                onPress={() => setPaymentMethod(method)}
              >
                <Ionicons
                  name={
                    method.includes('Bank')
                      ? 'business-outline'
                      : method.includes('Card')
                      ? 'card-outline'
                      : method.includes('Cash')
                      ? 'cash-outline'
                      : 'phone-portrait-outline'
                  }
                  size={16}
                  color={paymentMethod === method ? colors.primaryLight : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.paymentMethodText,
                    paymentMethod === method && styles.paymentMethodTextActive,
                  ]}
                >
                  {method}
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
  summaryCard: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryCaption: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
  },
  summaryTotal: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginTop: 2,
  },
  summaryPercentageBadge: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
  },
  summaryPercentageText: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.success,
  },
  summaryPercentageSub: {
    fontSize: 10,
    color: colors.textMuted,
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.cardBorderSubtle,
  },
  metricDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 4,
  },
  metricLabel: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textMuted,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: 2,
  },
  metricSub: {
    fontSize: 10,
    color: colors.textMuted,
  },
  filterSection: {
    marginBottom: spacing.md,
  },
  statusPillsRow: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  statusPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  statusPillActive: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  statusPillTextActive: {
    color: colors.primaryLight,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  feeCard: {
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  feeCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  studentName: {
    ...typography.h3,
    fontSize: 15,
  },
  studentBatch: {
    ...typography.caption,
    color: colors.primaryLight,
    marginTop: 2,
  },
  studentRoll: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  statusCol: {
    alignItems: 'flex-end',
  },
  amountDisplay: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: 6,
  },
  paymentMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surfaceSubtle,
    padding: 8,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  paymentMetaText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  feeActionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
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
  paymentMethodGrid: {
    gap: 8,
    marginBottom: spacing.md,
  },
  paymentMethodOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    gap: 10,
  },
  paymentMethodOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  paymentMethodText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  paymentMethodTextActive: {
    color: colors.text,
    fontWeight: '700',
  },
});
