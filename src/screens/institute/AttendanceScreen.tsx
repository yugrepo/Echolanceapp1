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
import { EmptyState } from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { AttendanceStatus } from '../../types';

export const AttendanceScreen: React.FC = () => {
  const {
    students,
    batches,
    markAttendance,
    markBatchAll,
    getAttendanceForBatchDate,
  } = useApp();

  const [selectedBatchId, setSelectedBatchId] = useState<string>(batches[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-21');

  // Dates for the horizontal day calendar picker (past 5 days + today)
  const calendarDates = [
    { label: 'Mon', dayNum: '17', dateStr: '2026-08-17' },
    { label: 'Tue', dayNum: '18', dateStr: '2026-08-18' },
    { label: 'Wed', dayNum: '19', dateStr: '2026-08-19' },
    { label: 'Thu', dayNum: '20', dateStr: '2026-08-20' },
    { label: 'Fri', dayNum: '21', dateStr: '2026-08-21', isToday: true },
    { label: 'Sat', dayNum: '22', dateStr: '2026-08-22' },
  ];

  const currentBatch = batches.find((b) => b.id === selectedBatchId) || batches[0];
  const batchStudents = students.filter((s) => s.batchId === selectedBatchId);
  const attendanceMap = getAttendanceForBatchDate(selectedDate, selectedBatchId);

  // Calculated summary for this batch on this date
  let presentCount = 0;
  let absentCount = 0;
  let lateCount = 0;

  batchStudents.forEach((student) => {
    const status = attendanceMap[student.id] || 'present';
    if (status === 'present') presentCount++;
    else if (status === 'absent') absentCount++;
    else if (status === 'late') lateCount++;
  });

  const attendancePercentForBatch =
    batchStudents.length > 0
      ? Math.round(((presentCount + lateCount * 0.5) / batchStudents.length) * 100)
      : 0;

  const handleToggleStatus = (studentId: string, status: AttendanceStatus) => {
    markAttendance(selectedDate, selectedBatchId, studentId, status);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Daily Attendance"
        subtitle={`${selectedDate} • Batch: ${currentBatch?.name.split('-')[0] || ''}`}
        rightAction={
          <AppButton
            title="Mark All Present"
            size="small"
            variant="outline"
            icon="checkmark-done-outline"
            onPress={() => markBatchAll(selectedDate, selectedBatchId, 'present')}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Selector Calendar Strip */}
        <Text style={styles.sectionHeader}>SELECT DATE</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.calendarStrip}
        >
          {calendarDates.map((item) => {
            const isSelected = item.dateStr === selectedDate;
            return (
              <TouchableOpacity
                key={item.dateStr}
                style={[
                  styles.calendarDayCard,
                  isSelected && styles.calendarDayCardSelected,
                ]}
                onPress={() => setSelectedDate(item.dateStr)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.dayNameText,
                    isSelected && styles.dayNameTextSelected,
                  ]}
                >
                  {item.label}
                </Text>
                <Text
                  style={[
                    styles.dayNumText,
                    isSelected && styles.dayNumTextSelected,
                  ]}
                >
                  {item.dayNum}
                </Text>
                {item.isToday && (
                  <View
                    style={[
                      styles.todayIndicator,
                      isSelected && { backgroundColor: colors.white },
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Batch Picker Pills */}
        <Text style={styles.sectionHeader}>SELECT BATCH</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.batchPillsRow}
        >
          {batches.map((batch) => {
            const isSelected = batch.id === selectedBatchId;
            return (
              <TouchableOpacity
                key={batch.id}
                style={[
                  styles.batchPill,
                  isSelected && styles.batchPillActive,
                ]}
                onPress={() => setSelectedBatchId(batch.id)}
              >
                <Text
                  style={[
                    styles.batchPillText,
                    isSelected && styles.batchPillTextActive,
                  ]}
                >
                  {batch.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Daily KPI Card for this Batch */}
        <AppCard style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <View>
              <Text style={styles.statsTitle}>{currentBatch?.name}</Text>
              <Text style={styles.statsTiming}>{currentBatch?.timing}</Text>
            </View>
            <View style={styles.percentBadge}>
              <Text style={styles.percentNumber}>{attendancePercentForBatch}%</Text>
              <Text style={styles.percentLabel}>Attendance</Text>
            </View>
          </View>

          <View style={styles.countersRow}>
            <View style={styles.counterBox}>
              <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
              <Text style={styles.counterNumber}>{presentCount}</Text>
              <Text style={styles.counterText}>Present</Text>
            </View>

            <View style={styles.counterBox}>
              <View style={[styles.statusDot, { backgroundColor: colors.warning }]} />
              <Text style={styles.counterNumber}>{lateCount}</Text>
              <Text style={styles.counterText}>Late</Text>
            </View>

            <View style={styles.counterBox}>
              <View style={[styles.statusDot, { backgroundColor: colors.danger }]} />
              <Text style={styles.counterNumber}>{absentCount}</Text>
              <Text style={styles.counterText}>Absent</Text>
            </View>

            <View style={styles.counterBox}>
              <View style={[styles.statusDot, { backgroundColor: colors.primaryLight }]} />
              <Text style={styles.counterNumber}>{batchStudents.length}</Text>
              <Text style={styles.counterText}>Total</Text>
            </View>
          </View>
        </AppCard>

        {/* Student Attendance List */}
        <Text style={styles.sectionHeader}>STUDENT ROSTER ({batchStudents.length})</Text>

        {batchStudents.length === 0 ? (
          <EmptyState
            icon="people-outline"
            title="No students in this batch"
            description="Assign students to this batch in the Students tab."
          />
        ) : (
          batchStudents.map((student) => {
            const currentStatus: AttendanceStatus = attendanceMap[student.id] || 'present';

            return (
              <AppCard key={student.id} style={styles.studentAttendanceCard}>
                <View style={styles.studentInfoRow}>
                  <View style={styles.studentAvatar}>
                    <Text style={styles.avatarLetter}>
                      {student.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.studentName}>{student.name}</Text>
                    <Text style={styles.studentMeta}>
                      Roll: {student.rollNo} • Term avg: {student.attendancePercent}%
                    </Text>
                  </View>
                </View>

                {/* Status Toggle Buttons: P / L / A */}
                <View style={styles.statusButtonsRow}>
                  <TouchableOpacity
                    style={[
                      styles.statusToggleBtn,
                      currentStatus === 'present' && styles.statusPresentActive,
                    ]}
                    onPress={() => handleToggleStatus(student.id, 'present')}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="checkmark"
                      size={14}
                      color={currentStatus === 'present' ? colors.white : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.statusToggleText,
                        currentStatus === 'present' && styles.statusToggleTextActive,
                      ]}
                    >
                      Present
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.statusToggleBtn,
                      currentStatus === 'late' && styles.statusLateActive,
                    ]}
                    onPress={() => handleToggleStatus(student.id, 'late')}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="time-outline"
                      size={14}
                      color={currentStatus === 'late' ? colors.white : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.statusToggleText,
                        currentStatus === 'late' && styles.statusToggleTextActive,
                      ]}
                    >
                      Late
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.statusToggleBtn,
                      currentStatus === 'absent' && styles.statusAbsentActive,
                    ]}
                    onPress={() => handleToggleStatus(student.id, 'absent')}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="close"
                      size={14}
                      color={currentStatus === 'absent' ? colors.white : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.statusToggleText,
                        currentStatus === 'absent' && styles.statusToggleTextActive,
                      ]}
                    >
                      Absent
                    </Text>
                  </TouchableOpacity>
                </View>
              </AppCard>
            );
          })
        )}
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
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  calendarStrip: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  calendarDayCard: {
    width: 54,
    height: 68,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  calendarDayCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryLight,
  },
  dayNameText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  dayNameTextSelected: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  dayNumText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginTop: 2,
  },
  dayNumTextSelected: {
    color: colors.white,
  },
  todayIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
    marginTop: 4,
  },
  batchPillsRow: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  batchPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  batchPillActive: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  batchPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  batchPillTextActive: {
    color: colors.primaryLight,
  },
  statsCard: {
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  statsTitle: {
    ...typography.h3,
    fontSize: 15,
  },
  statsTiming: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  percentBadge: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  percentNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.success,
  },
  percentLabel: {
    fontSize: 9,
    color: colors.textMuted,
  },
  countersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.md,
  },
  counterBox: {
    flex: 1,
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginBottom: 4,
  },
  counterNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  counterText: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  studentAttendanceCard: {
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  studentInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  studentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarLetter: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primaryLight,
  },
  studentName: {
    ...typography.h3,
    fontSize: 14,
  },
  studentMeta: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 1,
  },
  statusButtonsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
  },
  statusToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    gap: 4,
  },
  statusPresentActive: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  statusLateActive: {
    backgroundColor: colors.warning,
    borderColor: colors.warning,
  },
  statusAbsentActive: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  statusToggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  statusToggleTextActive: {
    color: colors.white,
  },
});
