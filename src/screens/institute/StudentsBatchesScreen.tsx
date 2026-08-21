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
import { SegmentedControl } from '../../components/common/SegmentedControl';
import { ModalSheet } from '../../components/common/ModalSheet';
import { EmptyState } from '../../components/common/EmptyState';
import { useApp } from '../../context/AppContext';
import { Student, Batch } from '../../types';

export const StudentsBatchesScreen: React.FC = () => {
  const {
    students,
    batches,
    exams,
    addStudent,
    updateStudent,
    deleteStudent,
    addBatch,
  } = useApp();

  // Active view tab: 'students' vs 'batches'
  const [activeTab, setActiveTab] = useState<'students' | 'batches'>('students');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatchFilter, setSelectedBatchFilter] = useState<string>('all');

  // Student Modals
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState<Student | null>(null);
  const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);

  // Batch Modal
  const [showAddBatchModal, setShowAddBatchModal] = useState(false);

  // Add/Edit Student Form State
  const [formName, setFormName] = useState('');
  const [formContact, setFormContact] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formBatchId, setFormBatchId] = useState(batches[0]?.id || '');
  const [formParentContact, setFormParentContact] = useState('');
  const [formJoinDate, setFormJoinDate] = useState('2026-08-21');
  const [formTotalFees, setFormTotalFees] = useState('480');

  // Batch Form State
  const [batchName, setBatchName] = useState('');
  const [batchTiming, setBatchTiming] = useState('04:00 PM - 05:30 PM');
  const [batchCourse, setBatchCourse] = useState('');
  const [batchDays, setBatchDays] = useState('Mon, Wed, Fri');
  const [batchInstructor, setBatchInstructor] = useState('Dr. Sarah Montgomery');
  const [batchCapacity, setBatchCapacity] = useState('25');

  // Filter students based on search and batch pill
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contact.includes(searchQuery);
    const matchesBatch = selectedBatchFilter === 'all' || s.batchId === selectedBatchFilter;
    return matchesSearch && matchesBatch;
  });

  const openAddStudent = () => {
    setStudentToEdit(null);
    setFormName('');
    setFormContact('');
    setFormEmail('');
    setFormBatchId(batches[0]?.id || '');
    setFormParentContact('');
    setFormJoinDate(new Date().toISOString().split('T')[0]);
    setFormTotalFees('480');
    setShowAddStudentModal(true);
  };

  const openEditStudent = (student: Student) => {
    setStudentToEdit(student);
    setFormName(student.name);
    setFormContact(student.contact);
    setFormEmail(student.email);
    setFormBatchId(student.batchId);
    setFormParentContact(student.parentContact);
    setFormJoinDate(student.joinDate);
    setFormTotalFees(String(student.totalFees || 480));
    setShowAddStudentModal(true);
  };

  const handleSaveStudent = () => {
    if (!formName.trim() || !formContact.trim()) return;

    if (studentToEdit) {
      updateStudent(studentToEdit.id, {
        name: formName,
        contact: formContact,
        email: formEmail || `${formName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        batchId: formBatchId,
        parentContact: formParentContact,
        joinDate: formJoinDate,
      });
    } else {
      addStudent({
        name: formName,
        contact: formContact,
        email: formEmail || `${formName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
        batchId: formBatchId,
        batchName: batches.find((b) => b.id === formBatchId)?.name || 'General',
        joinDate: formJoinDate,
        parentContact: formParentContact || '+1 555-0100',
        totalFees: parseInt(formTotalFees, 10) || 480,
      });
    }

    setShowAddStudentModal(false);
  };

  const handleSaveBatch = () => {
    if (!batchName.trim() || !batchCourse.trim()) return;
    addBatch({
      name: batchName,
      timing: batchTiming,
      course: batchCourse,
      days: batchDays,
      instructor: batchInstructor,
      maxCapacity: parseInt(batchCapacity, 10) || 25,
    });
    setBatchName('');
    setBatchCourse('');
    setShowAddBatchModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Students & Batches"
        subtitle={`${students.length} Enrolled • ${batches.length} Active Batches`}
        rightAction={
          <AppButton
            title={activeTab === 'students' ? '+ Add Student' : '+ New Batch'}
            onPress={activeTab === 'students' ? openAddStudent : () => setShowAddBatchModal(true)}
            size="small"
            variant="primary"
          />
        }
      />

      {/* Main Tab Segment */}
      <View style={styles.tabBarContainer}>
        <SegmentedControl<'students' | 'batches'>
          options={[
            { value: 'students', label: 'Students Roster', count: students.length },
            { value: 'batches', label: 'Batches & Courses', count: batches.length },
          ]}
          selectedValue={activeTab}
          onSelect={setActiveTab}
        />
      </View>

      {activeTab === 'students' ? (
        <View style={styles.contentContainer}>
          {/* Search Bar */}
          <View style={styles.searchSection}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by name, roll no, or phone..."
            />
          </View>

          {/* Batch Filter Horizontal Pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterPillsContainer}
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
                All Batches ({students.length})
              </Text>
            </TouchableOpacity>

            {batches.map((b) => (
              <TouchableOpacity
                key={b.id}
                style={[
                  styles.batchPill,
                  selectedBatchFilter === b.id && styles.batchPillActive,
                ]}
                onPress={() => setSelectedBatchFilter(b.id)}
              >
                <Text
                  style={[
                    styles.batchPillText,
                    selectedBatchFilter === b.id && styles.batchPillTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {b.name.split('-')[0]}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Students List */}
          <ScrollView
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {filteredStudents.length === 0 ? (
              <EmptyState
                icon="people-outline"
                title="No students found"
                description="No student matched your search or batch criteria. Tap '+ Add Student' to enroll."
                actionTitle="Add New Student"
                onAction={openAddStudent}
              />
            ) : (
              filteredStudents.map((student) => (
                <AppCard
                  key={student.id}
                  style={styles.studentCard}
                  onPress={() => setSelectedStudentForDetail(student)}
                >
                  <View style={styles.studentCardRow}>
                    <View style={styles.avatarCircle}>
                      <Text style={styles.avatarInitials}>
                        {student.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()}
                      </Text>
                    </View>

                    <View style={styles.studentInfo}>
                      <View style={styles.studentNameRow}>
                        <Text style={styles.studentName}>{student.name}</Text>
                        <Badge
                          label={student.feeStatus.toUpperCase()}
                          variant={
                            student.feeStatus === 'paid'
                              ? 'success'
                              : student.feeStatus === 'due'
                              ? 'warning'
                              : 'danger'
                          }
                        />
                      </View>

                      <Text style={styles.studentBatch}>{student.batchName}</Text>

                      <View style={styles.studentMetaRow}>
                        <View style={styles.metaItem}>
                          <Ionicons name="card-outline" size={12} color={colors.textMuted} />
                          <Text style={styles.metaText}>{student.rollNo}</Text>
                        </View>
                        <Text style={styles.metaDivider}>•</Text>
                        <View style={styles.metaItem}>
                          <Ionicons name="call-outline" size={12} color={colors.textMuted} />
                          <Text style={styles.metaText}>{student.contact}</Text>
                        </View>
                        <Text style={styles.metaDivider}>•</Text>
                        <View style={styles.metaItem}>
                          <Ionicons name="pie-chart-outline" size={12} color={colors.success} />
                          <Text style={[styles.metaText, { color: colors.success, fontWeight: '700' }]}>
                            {student.attendancePercent}% Att.
                          </Text>
                        </View>
                      </View>
                    </View>

                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                  </View>
                </AppCard>
              ))
            )}
          </ScrollView>
        </View>
      ) : (
        /* Batches Tab Content */
        <ScrollView
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {batches.map((batch) => {
            const batchStudents = students.filter((s) => s.batchId === batch.id);
            const avgAttendance =
              batchStudents.length > 0
                ? Math.round(
                    batchStudents.reduce((acc, s) => acc + s.attendancePercent, 0) / batchStudents.length
                  )
                : 0;

            return (
              <AppCard key={batch.id} style={styles.batchCard}>
                <View style={styles.batchHeader}>
                  <View style={styles.batchTitleWrapper}>
                    <Text style={styles.batchTitle}>{batch.name}</Text>
                    <Text style={styles.batchCourse}>{batch.course}</Text>
                  </View>
                  <Badge label={`${batchStudents.length} Students`} variant="primary" />
                </View>

                <View style={styles.batchDetailsGrid}>
                  <View style={styles.batchDetailItem}>
                    <Ionicons name="time-outline" size={14} color={colors.primaryLight} />
                    <Text style={styles.batchDetailText}>{batch.timing}</Text>
                  </View>
                  <View style={styles.batchDetailItem}>
                    <Ionicons name="calendar-outline" size={14} color={colors.accentCyan} />
                    <Text style={styles.batchDetailText}>{batch.days}</Text>
                  </View>
                  <View style={styles.batchDetailItem}>
                    <Ionicons name="person-outline" size={14} color={colors.textSecondary} />
                    <Text style={styles.batchDetailText}>{batch.instructor}</Text>
                  </View>
                  <View style={styles.batchDetailItem}>
                    <Ionicons name="stats-chart-outline" size={14} color={colors.success} />
                    <Text style={[styles.batchDetailText, { color: colors.success }]}>
                      {avgAttendance}% Avg Attendance
                    </Text>
                  </View>
                </View>
              </AppCard>
            );
          })}
        </ScrollView>
      )}

      {/* Add / Edit Student Modal */}
      <ModalSheet
        visible={showAddStudentModal}
        onClose={() => setShowAddStudentModal(false)}
        title={studentToEdit ? 'Edit Student Details' : 'Enroll New Student'}
        subtitle={studentToEdit ? `Updating ${studentToEdit.rollNo}` : 'Fill in the student roster details'}
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowAddStudentModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title={studentToEdit ? 'Save Changes' : 'Enroll Student'}
              variant="primary"
              onPress={handleSaveStudent}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Full Name *"
          placeholder="e.g. Liam Davis"
          value={formName}
          onChangeText={setFormName}
        />
        <AppTextInput
          label="Student Contact Phone *"
          placeholder="e.g. +1 555-0204"
          value={formContact}
          onChangeText={setFormContact}
          keyboardType="phone-pad"
        />
        <AppTextInput
          label="Email Address"
          placeholder="e.g. liam.d@example.com"
          value={formEmail}
          onChangeText={setFormEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <AppTextInput
          label="Parent / Emergency Contact"
          placeholder="e.g. +1 555-0205"
          value={formParentContact}
          onChangeText={setFormParentContact}
          keyboardType="phone-pad"
        />
        <AppTextInput
          label="Monthly Tuition Fee ($)"
          placeholder="e.g. 480"
          value={formTotalFees}
          onChangeText={setFormTotalFees}
          keyboardType="numeric"
        />

        <Text style={styles.selectLabel}>ASSIGN BATCH *</Text>
        <View style={styles.batchSelectGrid}>
          {batches.map((b) => (
            <TouchableOpacity
              key={b.id}
              style={[
                styles.batchSelectOption,
                formBatchId === b.id && styles.batchSelectOptionActive,
              ]}
              onPress={() => setFormBatchId(b.id)}
            >
              <Text
                style={[
                  styles.batchSelectText,
                  formBatchId === b.id && styles.batchSelectTextActive,
                ]}
              >
                {b.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ModalSheet>

      {/* Add Batch Modal */}
      <ModalSheet
        visible={showAddBatchModal}
        onClose={() => setShowAddBatchModal(false)}
        title="Create New Batch"
        subtitle="Define course, schedule and instructor"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowAddBatchModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Create Batch"
              variant="primary"
              onPress={handleSaveBatch}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Batch Name *"
          placeholder="e.g. Class 11 - Computer Science"
          value={batchName}
          onChangeText={setBatchName}
        />
        <AppTextInput
          label="Course / Subject *"
          placeholder="e.g. Python & Algorithms"
          value={batchCourse}
          onChangeText={setBatchCourse}
        />
        <AppTextInput
          label="Class Timings"
          placeholder="e.g. 04:00 PM - 05:30 PM"
          value={batchTiming}
          onChangeText={setBatchTiming}
        />
        <AppTextInput
          label="Schedule Days"
          placeholder="e.g. Mon, Wed, Fri"
          value={batchDays}
          onChangeText={setBatchDays}
        />
        <AppTextInput
          label="Lead Instructor"
          placeholder="e.g. Dr. Sarah Montgomery"
          value={batchInstructor}
          onChangeText={setBatchInstructor}
        />
        <AppTextInput
          label="Max Seat Capacity"
          placeholder="e.g. 25"
          value={batchCapacity}
          onChangeText={setBatchCapacity}
          keyboardType="numeric"
        />
      </ModalSheet>

      {/* Student Detail View Modal */}
      {selectedStudentForDetail && (
        <ModalSheet
          visible={!!selectedStudentForDetail}
          onClose={() => setSelectedStudentForDetail(null)}
          title={selectedStudentForDetail.name}
          subtitle={`Roll No: ${selectedStudentForDetail.rollNo} • ${selectedStudentForDetail.batchName}`}
          footer={
            <View style={styles.modalFooterRow}>
              <AppButton
                title="Delete"
                variant="danger"
                size="small"
                onPress={() => {
                  deleteStudent(selectedStudentForDetail.id);
                  setSelectedStudentForDetail(null);
                }}
              />
              <AppButton
                title="Edit Student"
                variant="secondary"
                size="small"
                icon="pencil-outline"
                onPress={() => {
                  const s = selectedStudentForDetail;
                  setSelectedStudentForDetail(null);
                  openEditStudent(s);
                }}
                style={{ flex: 1 }}
              />
            </View>
          }
        >
          {/* Key Metrics Row */}
          <View style={styles.detailStatsGrid}>
            <View style={styles.detailStatBox}>
              <Text style={styles.detailStatLabel}>ATTENDANCE</Text>
              <Text
                style={[
                  styles.detailStatValue,
                  {
                    color:
                      selectedStudentForDetail.attendancePercent >= 85
                        ? colors.success
                        : selectedStudentForDetail.attendancePercent >= 75
                        ? colors.warning
                        : colors.danger,
                  },
                ]}
              >
                {selectedStudentForDetail.attendancePercent}%
              </Text>
              <Text style={styles.detailStatSub}>Overall Rate</Text>
            </View>

            <View style={styles.detailStatBox}>
              <Text style={styles.detailStatLabel}>FEE STATUS</Text>
              <Badge
                label={selectedStudentForDetail.feeStatus.toUpperCase()}
                variant={
                  selectedStudentForDetail.feeStatus === 'paid'
                    ? 'success'
                    : selectedStudentForDetail.feeStatus === 'due'
                    ? 'warning'
                    : 'danger'
                }
              />
              <Text style={styles.detailStatSub}>
                {selectedStudentForDetail.amountDue > 0
                  ? `$${selectedStudentForDetail.amountDue} due`
                  : 'Cleared'}
              </Text>
            </View>
          </View>

          {/* Contact Details Card */}
          <Text style={styles.detailSectionTitle}>CONTACT & ENROLLMENT</Text>
          <AppCard style={styles.detailInfoCard}>
            <View style={styles.detailInfoRow}>
              <Text style={styles.detailInfoKey}>Student Contact:</Text>
              <Text style={styles.detailInfoVal}>{selectedStudentForDetail.contact}</Text>
            </View>
            <View style={styles.detailInfoRow}>
              <Text style={styles.detailInfoKey}>Email Address:</Text>
              <Text style={styles.detailInfoVal}>{selectedStudentForDetail.email}</Text>
            </View>
            <View style={styles.detailInfoRow}>
              <Text style={styles.detailInfoKey}>Parent Contact:</Text>
              <Text style={styles.detailInfoVal}>{selectedStudentForDetail.parentContact}</Text>
            </View>
            <View style={styles.detailInfoRow}>
              <Text style={styles.detailInfoKey}>Enrollment Date:</Text>
              <Text style={styles.detailInfoVal}>{selectedStudentForDetail.joinDate}</Text>
            </View>
          </AppCard>

          {/* Exam Results for this student */}
          <Text style={styles.detailSectionTitle}>EXAM SCORES & REPORT</Text>
          {exams.map((exam) => {
            const score = exam.scores.find((s) => s.studentId === selectedStudentForDetail.id);
            if (!score) return null;
            return (
              <AppCard key={exam.id} style={styles.detailExamCard}>
                <View style={styles.detailExamHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.detailExamName}>{exam.name}</Text>
                    <Text style={styles.detailExamDate}>{exam.date} • {exam.subject}</Text>
                  </View>
                  <Badge
                    label={`Grade ${score.grade}`}
                    variant={score.passed ? 'success' : 'danger'}
                  />
                </View>
                <View style={styles.detailScoreRow}>
                  <Text style={styles.detailScoreText}>
                    Score: <Text style={{ color: colors.text, fontWeight: '700' }}>{score.marksObtained}</Text> / {score.maxMarks} marks
                  </Text>
                  <Text style={styles.detailScorePercent}>
                    {Math.round((score.marksObtained / score.maxMarks) * 100)}%
                  </Text>
                </View>
              </AppCard>
            );
          })}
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
  tabBarContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  contentContainer: {
    flex: 1,
  },
  searchSection: {
    paddingHorizontal: spacing.lg,
  },
  filterPillsContainer: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.sm,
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
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.sm,
  },
  studentCard: {
    padding: spacing.md,
  },
  studentCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarInitials: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primaryLight,
  },
  studentInfo: {
    flex: 1,
  },
  studentNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  studentName: {
    ...typography.h3,
    fontSize: 15,
  },
  studentBatch: {
    ...typography.caption,
    color: colors.primaryLight,
    marginBottom: 4,
  },
  studentMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  metaDivider: {
    fontSize: 10,
    color: colors.textMuted,
  },
  batchCard: {
    padding: spacing.lg,
  },
  batchHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  batchTitleWrapper: {
    flex: 1,
    marginRight: spacing.md,
  },
  batchTitle: {
    ...typography.h3,
    fontSize: 16,
    marginBottom: 2,
  },
  batchCourse: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  batchDetailsGrid: {
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.md,
  },
  batchDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  batchDetailText: {
    fontSize: 13,
    color: colors.text,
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
    marginTop: 4,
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
    marginVertical: 2,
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
  detailInfoCard: {
    padding: spacing.md,
    gap: 8,
  },
  detailInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailInfoKey: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  detailInfoVal: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  detailExamCard: {
    padding: spacing.md,
    marginTop: spacing.xs,
  },
  detailExamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  detailExamName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  detailExamDate: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  detailScoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: 6,
  },
  detailScoreText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  detailScorePercent: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primaryLight,
  },
});
