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
import { Exam } from '../../types';

export const ResultsScreen: React.FC = () => {
  const { exams, batches, addExam, updateExamScore } = useApp();

  const [selectedBatchId, setSelectedBatchId] = useState<string>('all');
  const [selectedExamForScoreEntry, setSelectedExamForScoreEntry] = useState<Exam | null>(null);

  // Add Exam Modal State
  const [showAddExamModal, setShowAddExamModal] = useState(false);
  const [examName, setExamName] = useState('');
  const [examSubject, setExamSubject] = useState('');
  const [examBatchId, setExamBatchId] = useState(batches[0]?.id || '');
  const [examDate, setExamDate] = useState('2026-08-28');
  const [examTotalMarks, setExamTotalMarks] = useState('100');
  const [examPassingMarks, setExamPassingMarks] = useState('40');

  const filteredExams = exams.filter(
    (e) => selectedBatchId === 'all' || e.batchId === selectedBatchId
  );

  const handleCreateExam = () => {
    if (!examName.trim() || !examSubject.trim()) return;
    addExam({
      name: examName,
      subject: examSubject,
      batchId: examBatchId,
      batchName: batches.find((b) => b.id === examBatchId)?.name || 'General',
      date: examDate,
      totalMarks: parseInt(examTotalMarks, 10) || 100,
      passingMarks: parseInt(examPassingMarks, 10) || 40,
    });
    setExamName('');
    setExamSubject('');
    setShowAddExamModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Exams & Test Results"
        subtitle={`${exams.length} Conducted Exams • Performance Tracker`}
        rightAction={
          <AppButton
            title="+ New Exam"
            size="small"
            variant="primary"
            onPress={() => setShowAddExamModal(true)}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Batch Filter Pills */}
        <Text style={styles.sectionHeader}>FILTER BY BATCH</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterPillsRow}
        >
          <TouchableOpacity
            style={[
              styles.filterPill,
              selectedBatchId === 'all' && styles.filterPillActive,
            ]}
            onPress={() => setSelectedBatchId('all')}
          >
            <Text
              style={[
                styles.filterPillText,
                selectedBatchId === 'all' && styles.filterPillTextActive,
              ]}
            >
              All Batches ({exams.length})
            </Text>
          </TouchableOpacity>

          {batches.map((batch) => (
            <TouchableOpacity
              key={batch.id}
              style={[
                styles.filterPill,
                selectedBatchId === batch.id && styles.filterPillActive,
              ]}
              onPress={() => setSelectedBatchId(batch.id)}
            >
              <Text
                style={[
                  styles.filterPillText,
                  selectedBatchId === batch.id && styles.filterPillTextActive,
                ]}
              >
                {batch.name.split('-')[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Exams List */}
        <Text style={styles.sectionHeader}>SCHEDULED & COMPLETED TESTS</Text>

        {filteredExams.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="No tests found"
            description="Create a test to record scores and generate student report cards."
            actionTitle="Add New Exam"
            onAction={() => setShowAddExamModal(true)}
          />
        ) : (
          filteredExams.map((exam) => {
            const passedStudents = exam.scores.filter((s) => s.passed).length;
            const passRate =
              exam.scores.length > 0
                ? Math.round((passedStudents / exam.scores.length) * 100)
                : 0;

            const averageMarks =
              exam.scores.length > 0
                ? Math.round(
                    exam.scores.reduce((acc, s) => acc + s.marksObtained, 0) /
                      exam.scores.length
                  )
                : 0;

            return (
              <AppCard key={exam.id} style={styles.examCard}>
                <View style={styles.examCardHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.examName}>{exam.name}</Text>
                    <Text style={styles.examBatch}>{exam.batchName}</Text>
                  </View>
                  <Badge
                    label={`${passRate}% Pass Rate`}
                    variant={passRate >= 80 ? 'success' : passRate >= 60 ? 'warning' : 'danger'}
                  />
                </View>

                {/* Exam Meta Info */}
                <View style={styles.examMetaGrid}>
                  <View style={styles.examMetaItem}>
                    <Ionicons name="book-outline" size={13} color={colors.primaryLight} />
                    <Text style={styles.examMetaText}>{exam.subject}</Text>
                  </View>
                  <View style={styles.examMetaItem}>
                    <Ionicons name="calendar-outline" size={13} color={colors.accentCyan} />
                    <Text style={styles.examMetaText}>{exam.date}</Text>
                  </View>
                  <View style={styles.examMetaItem}>
                    <Ionicons name="trophy-outline" size={13} color={colors.warning} />
                    <Text style={styles.examMetaText}>
                      Max: {exam.totalMarks} (Pass: {exam.passingMarks})
                    </Text>
                  </View>
                  <View style={styles.examMetaItem}>
                    <Ionicons name="analytics-outline" size={13} color={colors.textSecondary} />
                    <Text style={styles.examMetaText}>Avg Score: {averageMarks} pts</Text>
                  </View>
                </View>

                {/* Top Student Scores Preview */}
                <View style={styles.scoresPreviewContainer}>
                  <Text style={styles.scoresPreviewTitle}>STUDENT SCORES & GRADES</Text>
                  {exam.scores.slice(0, 3).map((score) => (
                    <View key={score.studentId} style={styles.scoreRow}>
                      <Text style={styles.scoreStudentName}>{score.studentName}</Text>
                      <View style={styles.scoreGradeRow}>
                        <Text style={styles.scoreMarks}>
                          {score.marksObtained}/{score.maxMarks}
                        </Text>
                        <Badge
                          label={score.grade}
                          variant={score.passed ? 'success' : 'danger'}
                          size="small"
                        />
                      </View>
                    </View>
                  ))}
                  {exam.scores.length > 3 && (
                    <Text style={styles.moreScoresText}>
                      + {exam.scores.length - 3} more students recorded
                    </Text>
                  )}
                </View>

                {/* Action to enter/edit scores */}
                <View style={styles.examActionsRow}>
                  <AppButton
                    title="Enter / Edit Student Marks"
                    variant="secondary"
                    size="small"
                    icon="create-outline"
                    onPress={() => setSelectedExamForScoreEntry(exam)}
                    style={{ flex: 1 }}
                  />
                </View>
              </AppCard>
            );
          })
        )}
      </ScrollView>

      {/* Add New Exam Modal */}
      <ModalSheet
        visible={showAddExamModal}
        onClose={() => setShowAddExamModal(false)}
        title="Create New Exam / Test"
        subtitle="Specify grading scheme and target batch"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowAddExamModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Create Exam"
              variant="primary"
              onPress={handleCreateExam}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Exam / Test Title *"
          placeholder="e.g. Unit 3 Kinetics Quiz"
          value={examName}
          onChangeText={setExamName}
        />
        <AppTextInput
          label="Subject / Topic *"
          placeholder="e.g. Chemistry & Reaction Kinetics"
          value={examSubject}
          onChangeText={setExamSubject}
        />
        <AppTextInput
          label="Date of Examination"
          placeholder="YYYY-MM-DD"
          value={examDate}
          onChangeText={setExamDate}
        />
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <AppTextInput
            label="Total Marks *"
            placeholder="100"
            value={examTotalMarks}
            onChangeText={setExamTotalMarks}
            keyboardType="numeric"
            containerStyle={{ flex: 1 }}
          />
          <AppTextInput
            label="Passing Marks *"
            placeholder="40"
            value={examPassingMarks}
            onChangeText={setExamPassingMarks}
            keyboardType="numeric"
            containerStyle={{ flex: 1 }}
          />
        </View>

        <Text style={styles.selectLabel}>TARGET BATCH *</Text>
        <View style={styles.batchSelectGrid}>
          {batches.map((b) => (
            <TouchableOpacity
              key={b.id}
              style={[
                styles.batchSelectOption,
                examBatchId === b.id && styles.batchSelectOptionActive,
              ]}
              onPress={() => setExamBatchId(b.id)}
            >
              <Text
                style={[
                  styles.batchSelectText,
                  examBatchId === b.id && styles.batchSelectTextActive,
                ]}
              >
                {b.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ModalSheet>

      {/* Edit Student Scores Modal */}
      {selectedExamForScoreEntry && (
        <ModalSheet
          visible={!!selectedExamForScoreEntry}
          onClose={() => setSelectedExamForScoreEntry(null)}
          title={`Score Sheet: ${selectedExamForScoreEntry.name}`}
          subtitle={`Max Marks: ${selectedExamForScoreEntry.totalMarks} • Passing: ${selectedExamForScoreEntry.passingMarks}`}
          footer={
            <AppButton
              title="Done & Save Scores"
              variant="primary"
              onPress={() => setSelectedExamForScoreEntry(null)}
            />
          }
        >
          <View style={styles.scoreSheetList}>
            {selectedExamForScoreEntry.scores.map((score) => (
              <View key={score.studentId} style={styles.scoreEntryCard}>
                <View style={{ flex: 1, marginRight: spacing.md }}>
                  <Text style={styles.scoreEntryStudentName}>{score.studentName}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                    <Badge
                      label={`Grade ${score.grade}`}
                      variant={score.passed ? 'success' : 'danger'}
                      size="small"
                    />
                    <Text style={styles.scoreEntryPassText}>
                      {score.passed ? 'Passed' : 'Needs Retest'}
                    </Text>
                  </View>
                </View>

                {/* Score Quick Stepper / Input */}
                <View style={styles.scoreInputWrapper}>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() =>
                      updateExamScore(
                        selectedExamForScoreEntry.id,
                        score.studentId,
                        Math.max(0, score.marksObtained - 5)
                      )
                    }
                  >
                    <Ionicons name="remove" size={16} color={colors.text} />
                  </TouchableOpacity>

                  <Text style={styles.scoreValueDisplay}>
                    {score.marksObtained}
                  </Text>

                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() =>
                      updateExamScore(
                        selectedExamForScoreEntry.id,
                        score.studentId,
                        Math.min(selectedExamForScoreEntry.totalMarks, score.marksObtained + 5)
                      )
                    }
                  >
                    <Ionicons name="add" size={16} color={colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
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
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  filterPillsRow: {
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
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterPillTextActive: {
    color: colors.primaryLight,
  },
  examCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  examCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  examName: {
    ...typography.h3,
    fontSize: 16,
  },
  examBatch: {
    ...typography.caption,
    color: colors.primaryLight,
    marginTop: 2,
  },
  examMetaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    backgroundColor: colors.surfaceSubtle,
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
  },
  examMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 120,
  },
  examMetaText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  scoresPreviewContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
    marginBottom: spacing.md,
  },
  scoresPreviewTitle: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '700',
    marginBottom: 6,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  scoreStudentName: {
    fontSize: 13,
    color: colors.text,
  },
  scoreGradeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  scoreMarks: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  moreScoresText: {
    ...typography.caption,
    color: colors.primaryLight,
    marginTop: 4,
  },
  examActionsRow: {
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
  scoreSheetList: {
    gap: spacing.sm,
  },
  scoreEntryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceSubtle,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  scoreEntryStudentName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  scoreEntryPassText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  scoreInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  stepBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreValueDisplay: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primaryLight,
    paddingHorizontal: 8,
    minWidth: 32,
    textAlign: 'center',
  },
});
