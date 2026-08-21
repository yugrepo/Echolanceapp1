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
import { EmptyState } from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { TimetableSlot } from '../../types';

type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

const daysOfWeek: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const TimetableScreen: React.FC = () => {
  const { timetable, batches, addTimetableSlot, deleteTimetableSlot } = useApp();

  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Monday');
  const [selectedBatchFilter, setSelectedBatchFilter] = useState<string>('all');

  // Add Slot Modal State
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const [slotSubject, setSlotSubject] = useState('');
  const [slotBatchId, setSlotBatchId] = useState(batches[0]?.id || '');
  const [slotStartTime, setSlotStartTime] = useState('04:00 PM');
  const [slotEndTime, setSlotEndTime] = useState('05:30 PM');
  const [slotTeacher, setSlotTeacher] = useState('Dr. Sarah Montgomery');
  const [slotRoom, setSlotRoom] = useState('Room 102');

  const filteredSlots = timetable.filter((slot) => {
    const matchesDay = slot.day === selectedDay;
    const matchesBatch = selectedBatchFilter === 'all' || slot.batchId === selectedBatchFilter;
    return matchesDay && matchesBatch;
  });

  const handleSaveSlot = () => {
    if (!slotSubject.trim()) return;
    const batch = batches.find((b) => b.id === slotBatchId);
    addTimetableSlot({
      day: selectedDay,
      startTime: slotStartTime,
      endTime: slotEndTime,
      subject: slotSubject,
      batchId: slotBatchId,
      batchName: batch ? batch.name : 'General',
      teacher: slotTeacher,
      room: slotRoom,
    });
    setSlotSubject('');
    setShowAddSlotModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Weekly Timetable"
        subtitle={`Schedule for ${selectedDay} • ${filteredSlots.length} Classes`}
        rightAction={
          <AppButton
            title="+ Add Slot"
            size="small"
            variant="primary"
            onPress={() => setShowAddSlotModal(true)}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Day Selector Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daySelectorRow}
        >
          {daysOfWeek.map((day) => {
            const isSelected = day === selectedDay;
            const slotCount = timetable.filter((s) => s.day === day).length;
            return (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayTab,
                  isSelected && styles.dayTabActive,
                ]}
                onPress={() => setSelectedDay(day)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.dayTabText,
                    isSelected && styles.dayTabTextActive,
                  ]}
                >
                  {day.slice(0, 3)}
                </Text>
                <View
                  style={[
                    styles.slotCountPill,
                    isSelected && styles.slotCountPillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.slotCountText,
                      isSelected && styles.slotCountTextActive,
                    ]}
                  >
                    {slotCount}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Batch Filter Pills */}
        <Text style={styles.sectionHeader}>FILTER BATCH</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.batchPillsRow}
        >
          <TouchableOpacity
            style={[
              styles.batchPill,
              selectedBatchFilter === 'all' && styles.batchPillActive,
            ]}
            onPress={() => setSelectedBatchFilter('all')}
          >
            <Text
              style={[
                styles.batchPillText,
                selectedBatchFilter === 'all' && styles.batchPillTextActive,
              ]}
            >
              All Batches
            </Text>
          </TouchableOpacity>

          {batches.map((batch) => (
            <TouchableOpacity
              key={batch.id}
              style={[
                styles.batchPill,
                selectedBatchFilter === batch.id && styles.batchPillActive,
              ]}
              onPress={() => setSelectedBatchFilter(batch.id)}
            >
              <Text
                style={[
                  styles.batchPillText,
                  selectedBatchFilter === batch.id && styles.batchPillTextActive,
                ]}
              >
                {batch.name.split('-')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Class Slots Timeline */}
        <Text style={styles.sectionHeader}>SCHEDULED SESSIONS</Text>

        {filteredSlots.length === 0 ? (
          <EmptyState
            icon="time-outline"
            title={`No classes on ${selectedDay}`}
            description="No lecture or lab session is currently configured for this day and batch."
            actionTitle="+ Add Class Slot"
            onAction={() => setShowAddSlotModal(true)}
          />
        ) : (
          filteredSlots.map((slot) => (
            <AppCard key={slot.id} style={styles.slotCard}>
              <View style={styles.slotCardRow}>
                {/* Time Indicator */}
                <View style={styles.timeBlock}>
                  <Text style={styles.startTimeText}>{slot.startTime}</Text>
                  <Text style={styles.endTimeText}>{slot.endTime}</Text>
                  <Badge label="Active Slot" variant="info" size="small" style={{ marginTop: 6 }} />
                </View>

                {/* Left Colored Timeline Bar */}
                <View style={styles.timelineBar} />

                {/* Slot Details */}
                <View style={styles.slotDetails}>
                  <Text style={styles.slotSubject}>{slot.subject}</Text>
                  <Text style={styles.slotBatchName}>{slot.batchName}</Text>

                  <View style={styles.slotFooterMeta}>
                    <View style={styles.metaRow}>
                      <Ionicons name="person-outline" size={12} color={colors.textSecondary} />
                      <Text style={styles.metaText}>{slot.teacher}</Text>
                    </View>
                    <View style={styles.metaRow}>
                      <Ionicons name="business-outline" size={12} color={colors.textSecondary} />
                      <Text style={styles.metaText}>{slot.room}</Text>
                    </View>
                  </View>
                </View>

                {/* Delete Shortcut */}
                <TouchableOpacity
                  onPress={() => deleteTimetableSlot(slot.id)}
                  style={styles.deleteSlotBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="trash-outline" size={16} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </AppCard>
          ))
        )}
      </ScrollView>

      {/* Add Slot Modal */}
      <ModalSheet
        visible={showAddSlotModal}
        onClose={() => setShowAddSlotModal(false)}
        title={`Add Class Slot • ${selectedDay}`}
        subtitle="Schedule a class lecture or laboratory session"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowAddSlotModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Save Slot"
              variant="primary"
              onPress={handleSaveSlot}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Subject / Topic Title *"
          placeholder="e.g. Kinematics Problem Solving"
          value={slotSubject}
          onChangeText={setSlotSubject}
        />

        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <AppTextInput
            label="Start Time *"
            placeholder="04:00 PM"
            value={slotStartTime}
            onChangeText={setSlotStartTime}
            containerStyle={{ flex: 1 }}
          />
          <AppTextInput
            label="End Time *"
            placeholder="05:30 PM"
            value={slotEndTime}
            onChangeText={setSlotEndTime}
            containerStyle={{ flex: 1 }}
          />
        </View>

        <AppTextInput
          label="Instructor / Teacher *"
          placeholder="e.g. Dr. Sarah Montgomery"
          value={slotTeacher}
          onChangeText={setSlotTeacher}
        />

        <AppTextInput
          label="Classroom / Lab Room *"
          placeholder="e.g. Lab Room 102"
          value={slotRoom}
          onChangeText={setSlotRoom}
        />

        <Text style={styles.selectLabel}>ASSIGN TO BATCH *</Text>
        <View style={styles.batchSelectGrid}>
          {batches.map((b) => (
            <TouchableOpacity
              key={b.id}
              style={[
                styles.batchSelectOption,
                slotBatchId === b.id && styles.batchSelectOptionActive,
              ]}
              onPress={() => setSlotBatchId(b.id)}
            >
              <Text
                style={[
                  styles.batchSelectText,
                  slotBatchId === b.id && styles.batchSelectTextActive,
                ]}
              >
                {b.name}
              </Text>
            </TouchableOpacity>
          ))}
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
  daySelectorRow: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  dayTab: {
    width: 62,
    paddingVertical: 10,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  dayTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryLight,
  },
  dayTabText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  dayTabTextActive: {
    color: colors.white,
  },
  slotCountPill: {
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.full,
  },
  slotCountPillActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  slotCountText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
  },
  slotCountTextActive: {
    color: colors.white,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  batchPillsRow: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  batchPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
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
  slotCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  slotCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBlock: {
    width: 80,
    alignItems: 'flex-start',
  },
  startTimeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  endTimeText: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  timelineBar: {
    width: 2,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 1,
    marginHorizontal: spacing.md,
  },
  slotDetails: {
    flex: 1,
  },
  slotSubject: {
    ...typography.h3,
    fontSize: 15,
    marginBottom: 2,
  },
  slotBatchName: {
    ...typography.caption,
    color: colors.primaryLight,
    marginBottom: 6,
  },
  slotFooterMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  deleteSlotBtn: {
    padding: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSubtle,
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
  batchSelectGrid: {
    gap: 6,
    marginBottom: spacing.md,
  },
  batchSelectOption: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  batchSelectOptionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  batchSelectText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  batchSelectTextActive: {
    color: colors.text,
    fontWeight: '700',
  },
});
