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

export const AnnouncementsScreen: React.FC = () => {
  const { announcements, batches, postAnnouncement, deleteAnnouncement } = useApp();

  const [showPostModal, setShowPostModal] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postMessage, setPostMessage] = useState('');
  const [targetBatchId, setTargetBatchId] = useState<string>('all');
  const [isUrgent, setIsUrgent] = useState(false);

  const handlePost = () => {
    if (!postTitle.trim() || !postMessage.trim()) return;

    const targetBatch = batches.find((b) => b.id === targetBatchId);
    postAnnouncement({
      title: postTitle,
      message: postMessage,
      targetBatchId,
      targetBatchName: targetBatch ? targetBatch.name : 'All Batches',
      author: 'Principal Office',
      isImportant: isUrgent,
    });

    setPostTitle('');
    setPostMessage('');
    setIsUrgent(false);
    setShowPostModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Announcements"
        subtitle={`${announcements.length} Published Notices • Broadcast Feed`}
        rightAction={
          <AppButton
            title="+ Post Notice"
            size="small"
            variant="primary"
            onPress={() => setShowPostModal(true)}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionHeader}>NOTICE BROADCAST FEED (NEWEST FIRST)</Text>

        {announcements.length === 0 ? (
          <EmptyState
            icon="megaphone-outline"
            title="No announcements yet"
            description="Broadcast important news, syllabus updates, or holiday notices to your students."
            actionTitle="+ Create Notice"
            onAction={() => setShowPostModal(true)}
          />
        ) : (
          announcements.map((item) => (
            <AppCard key={item.id} style={styles.announcementCard}>
              <View style={styles.annCardHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <Badge
                    label={item.targetBatchName}
                    variant={item.isImportant ? 'danger' : 'primary'}
                  />
                  {item.isImportant && (
                    <Badge label="HIGH PRIORITY" variant="danger" size="small" />
                  )}
                </View>

                <View style={styles.headerRightRow}>
                  <Text style={styles.annDate}>{item.date}</Text>
                  <TouchableOpacity
                    onPress={() => deleteAnnouncement(item.id)}
                    style={styles.deleteBtn}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Ionicons name="trash-outline" size={16} color={colors.danger} />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.annTitle}>{item.title}</Text>
              <Text style={styles.annMessage}>{item.message}</Text>

              <View style={styles.annFooter}>
                <Ionicons name="person-circle-outline" size={16} color={colors.textMuted} />
                <Text style={styles.authorText}>Issued by {item.author}</Text>
              </View>
            </AppCard>
          ))
        )}
      </ScrollView>

      {/* Post Notice Modal */}
      <ModalSheet
        visible={showPostModal}
        onClose={() => setShowPostModal(false)}
        title="Post New Announcement"
        subtitle="Broadcast to all students or specific batches"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowPostModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Publish Notice"
              variant="primary"
              onPress={handlePost}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Notice Title *"
          placeholder="e.g. Science Olympiad Registration"
          value={postTitle}
          onChangeText={setPostTitle}
        />

        <AppTextInput
          label="Message Body *"
          placeholder="Type the full notice announcement here..."
          value={postMessage}
          onChangeText={setPostMessage}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.selectLabel}>TARGET AUDIENCE</Text>
        <View style={styles.batchSelectGrid}>
          <TouchableOpacity
            style={[
              styles.batchSelectOption,
              targetBatchId === 'all' && styles.batchSelectOptionActive,
            ]}
            onPress={() => setTargetBatchId('all')}
          >
            <Text
              style={[
                styles.batchSelectText,
                targetBatchId === 'all' && styles.batchSelectTextActive,
              ]}
            >
              All Enrolled Batches (Broadcast)
            </Text>
          </TouchableOpacity>

          {batches.map((b) => (
            <TouchableOpacity
              key={b.id}
              style={[
                styles.batchSelectOption,
                targetBatchId === b.id && styles.batchSelectOptionActive,
              ]}
              onPress={() => setTargetBatchId(b.id)}
            >
              <Text
                style={[
                  styles.batchSelectText,
                  targetBatchId === b.id && styles.batchSelectTextActive,
                ]}
              >
                {b.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Priority Toggle */}
        <TouchableOpacity
          style={[styles.urgentToggle, isUrgent && styles.urgentToggleActive]}
          onPress={() => setIsUrgent(!isUrgent)}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isUrgent ? 'checkbox' : 'square-outline'}
            size={20}
            color={isUrgent ? colors.danger : colors.textSecondary}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.urgentTitle, isUrgent && { color: colors.danger }]}>
              Mark as High Priority / Urgent Alert
            </Text>
            <Text style={styles.urgentSub}>
              Will display with prominent alert styling on student dashboards
            </Text>
          </View>
        </TouchableOpacity>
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
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.md,
  },
  announcementCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  annCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  headerRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  annDate: {
    ...typography.caption,
    color: colors.textMuted,
  },
  deleteBtn: {
    padding: 4,
  },
  annTitle: {
    ...typography.h3,
    fontSize: 16,
    marginBottom: 6,
  },
  annMessage: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  annFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
  },
  authorText: {
    ...typography.caption,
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
  urgentToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  urgentToggleActive: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerMuted,
  },
  urgentTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  urgentSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
});
