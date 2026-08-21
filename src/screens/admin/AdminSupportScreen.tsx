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
import { SupportTicket } from '../../types';

export const AdminSupportScreen: React.FC = () => {
  const { supportTickets, toggleTicketStatus, addTicketReply } = useApp();

  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'closed'>('all');
  const [selectedTicketForDetail, setSelectedTicketForDetail] = useState<SupportTicket | null>(null);
  const [replyText, setReplyText] = useState('');

  const filteredTickets = supportTickets.filter(
    (t) => statusFilter === 'all' || t.status === statusFilter
  );

  const openTicketsCount = supportTickets.filter((t) => t.status === 'open').length;

  const handleSendReply = () => {
    if (!selectedTicketForDetail || !replyText.trim()) return;
    addTicketReply(selectedTicketForDetail.id, replyText, true);
    setReplyText('');
    // Refresh modal view object
    const updated = supportTickets.find((t) => t.id === selectedTicketForDetail.id);
    if (updated) {
      setSelectedTicketForDetail(updated);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Support Tickets"
        subtitle={`${openTicketsCount} Open Inquiries • Resolution Desk`}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Filter Horizontal Pills */}
        <View style={styles.filterPillsRow}>
          {[
            { key: 'all', label: `All Tickets (${supportTickets.length})` },
            { key: 'open', label: `Open (${openTicketsCount})` },
            { key: 'closed', label: `Closed (${supportTickets.length - openTicketsCount})` },
          ].map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.filterPill,
                statusFilter === item.key && styles.filterPillActive,
              ]}
              onPress={() => setStatusFilter(item.key as any)}
            >
              <Text
                style={[
                  styles.filterPillText,
                  statusFilter === item.key && styles.filterPillTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tickets Feed */}
        <Text style={styles.sectionHeader}>SUPPORT QUEUE</Text>

        {filteredTickets.length === 0 ? (
          <EmptyState
            icon="headset-outline"
            title="No support tickets"
            description="All client inquiries have been resolved or matched your filter."
          />
        ) : (
          filteredTickets.map((ticket) => (
            <AppCard
              key={ticket.id}
              style={styles.ticketCard}
              onPress={() => setSelectedTicketForDetail(ticket)}
            >
              <View style={styles.ticketCardHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Badge
                    label={ticket.priority.toUpperCase()}
                    variant={
                      ticket.priority === 'high'
                        ? 'danger'
                        : ticket.priority === 'medium'
                        ? 'warning'
                        : 'neutral'
                    }
                  />
                  <Badge
                    label={ticket.status.toUpperCase()}
                    variant={ticket.status === 'open' ? 'warning' : 'success'}
                  />
                </View>
                <Text style={styles.ticketDate}>{ticket.createdAt.split(' ')[0]}</Text>
              </View>

              <Text style={styles.ticketSubject}>{ticket.subject}</Text>
              <Text style={styles.ticketClientName}>
                Institute: {ticket.clientName}
              </Text>

              <View style={styles.ticketFooter}>
                <View style={styles.repliesCountRow}>
                  <Ionicons name="chatbubbles-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.repliesCountText}>
                    {ticket.replies.length} replies
                  </Text>
                </View>

                {/* Quick Status Toggle */}
                <TouchableOpacity
                  style={styles.quickToggleStatusBtn}
                  onPress={() => toggleTicketStatus(ticket.id)}
                >
                  <Ionicons
                    name={ticket.status === 'open' ? 'checkmark-circle-outline' : 'refresh-outline'}
                    size={14}
                    color={ticket.status === 'open' ? colors.success : colors.warning}
                  />
                  <Text
                    style={[
                      styles.quickToggleText,
                      { color: ticket.status === 'open' ? colors.success : colors.warning },
                    ]}
                  >
                    {ticket.status === 'open' ? 'Mark Resolved' : 'Reopen Ticket'}
                  </Text>
                </TouchableOpacity>
              </View>
            </AppCard>
          ))
        )}
      </ScrollView>

      {/* Ticket Details & Reply Modal */}
      {selectedTicketForDetail && (
        <ModalSheet
          visible={!!selectedTicketForDetail}
          onClose={() => setSelectedTicketForDetail(null)}
          title={`Ticket #${selectedTicketForDetail.id}`}
          subtitle={`Client: ${selectedTicketForDetail.clientName}`}
          footer={
            <View style={styles.modalFooterCol}>
              <View style={styles.replyInputRow}>
                <AppTextInput
                  placeholder="Type an admin reply note..."
                  value={replyText}
                  onChangeText={setReplyText}
                  containerStyle={{ flex: 1, marginBottom: 0 }}
                />
                <AppButton
                  title="Reply"
                  variant="primary"
                  size="medium"
                  onPress={handleSendReply}
                  disabled={!replyText.trim()}
                />
              </View>
            </View>
          }
        >
          {/* Header Info */}
          <View style={styles.detailTicketHeader}>
            <Text style={styles.detailSubject}>{selectedTicketForDetail.subject}</Text>
            <View style={styles.detailBadgesRow}>
              <Badge
                label={`Priority: ${selectedTicketForDetail.priority}`}
                variant={
                  selectedTicketForDetail.priority === 'high'
                    ? 'danger'
                    : selectedTicketForDetail.priority === 'medium'
                    ? 'warning'
                    : 'neutral'
                }
              />
              <Badge
                label={`Status: ${selectedTicketForDetail.status}`}
                variant={selectedTicketForDetail.status === 'open' ? 'warning' : 'success'}
              />
            </View>
            <Text style={styles.detailDescription}>
              {selectedTicketForDetail.description}
            </Text>
          </View>

          {/* Reply Thread */}
          <Text style={styles.threadTitle}>CONVERSATION HISTORY</Text>
          <View style={styles.repliesList}>
            {selectedTicketForDetail.replies.map((reply) => (
              <View
                key={reply.id}
                style={[
                  styles.replyItem,
                  reply.isAdmin ? styles.adminReplyItem : styles.clientReplyItem,
                ]}
              >
                <View style={styles.replyHeader}>
                  <Text
                    style={[
                      styles.replyAuthor,
                      reply.isAdmin && { color: colors.accentCyan },
                    ]}
                  >
                    {reply.author}
                  </Text>
                  <Text style={styles.replyTimestamp}>{reply.timestamp}</Text>
                </View>
                <Text style={styles.replyContent}>{reply.text}</Text>
              </View>
            ))}
          </View>

          {/* Toggle status shortcut */}
          <TouchableOpacity
            style={styles.detailStatusToggle}
            onPress={() => {
              toggleTicketStatus(selectedTicketForDetail.id);
              setSelectedTicketForDetail({
                ...selectedTicketForDetail,
                status: selectedTicketForDetail.status === 'open' ? 'closed' : 'open',
              });
            }}
          >
            <Ionicons
              name={
                selectedTicketForDetail.status === 'open'
                  ? 'checkmark-circle-outline'
                  : 'refresh-outline'
              }
              size={18}
              color={selectedTicketForDetail.status === 'open' ? colors.success : colors.warning}
            />
            <Text
              style={[
                styles.detailStatusToggleText,
                {
                  color:
                    selectedTicketForDetail.status === 'open'
                      ? colors.success
                      : colors.warning,
                },
              ]}
            >
              {selectedTicketForDetail.status === 'open'
                ? 'Mark This Ticket as Resolved & Closed'
                : 'Reopen Support Ticket'}
            </Text>
          </TouchableOpacity>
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
  filterPillsRow: {
    flexDirection: 'row',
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
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderColor: colors.accentCyan,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterPillTextActive: {
    color: colors.accentCyan,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  ticketCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  ticketCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  ticketDate: {
    ...typography.caption,
    color: colors.textMuted,
  },
  ticketSubject: {
    ...typography.h3,
    fontSize: 15,
    marginBottom: 4,
  },
  ticketClientName: {
    ...typography.caption,
    color: colors.accentCyan,
    marginBottom: spacing.md,
  },
  ticketFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
    paddingTop: spacing.sm,
  },
  repliesCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  repliesCountText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  quickToggleStatusBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  quickToggleText: {
    fontSize: 12,
    fontWeight: '600',
  },
  detailTicketHeader: {
    backgroundColor: colors.surfaceElevated,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: spacing.lg,
  },
  detailSubject: {
    ...typography.h3,
    fontSize: 16,
    marginBottom: 6,
  },
  detailBadgesRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  detailDescription: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  threadTitle: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  repliesList: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  replyItem: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  adminReplyItem: {
    backgroundColor: 'rgba(6, 182, 212, 0.08)',
    borderColor: 'rgba(6, 182, 212, 0.25)',
  },
  clientReplyItem: {
    backgroundColor: colors.surfaceSubtle,
    borderColor: colors.cardBorderSubtle,
  },
  replyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  replyAuthor: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
  },
  replyTimestamp: {
    fontSize: 10,
    color: colors.textMuted,
  },
  replyContent: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  detailStatusToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    gap: 6,
    marginBottom: spacing.md,
  },
  detailStatusToggleText: {
    fontSize: 13,
    fontWeight: '700',
  },
  modalFooterCol: {
    width: '100%',
  },
  replyInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
