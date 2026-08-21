import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../theme/theme';
import { Header } from '../../components/common/Header';
import { AppCard } from '../../components/common/AppCard';
import { AppButton } from '../../components/common/AppButton';
import { AppTextInput } from '../../components/common/AppTextInput';
import { Badge } from '../../components/common/Badge';
import { SegmentedControl } from '../../components/common/SegmentedControl';
import { ModalSheet } from '../../components/common/ModalSheet';
import { useApp } from '../../context/AppContext';
import { FAQRule } from '../../types';

export const AIChatbotScreen: React.FC = () => {
  const {
    chatMessages,
    sendAIChatMessage,
    clearAIChat,
    faqRules,
    addFAQRule,
    updateFAQRule,
    deleteFAQRule,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'preview' | 'customize'>('preview');
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);

  // FAQ Editor Modal State
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [editingRule, setEditingRule] = useState<FAQRule | null>(null);
  const [faqCategory, setFaqCategory] = useState('');
  const [faqKeywords, setFaqKeywords] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');

  // Quick suggestion chips to test
  const testSuggestions = [
    'What are the monthly fees?',
    'What time do classes start?',
    'How do I apply for admission?',
    'Is the institute open this holiday?',
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    sendAIChatMessage(query);
    setInputText('');

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const openAddFAQ = () => {
    setEditingRule(null);
    setFaqCategory('General Inquiry');
    setFaqKeywords('curriculum, books, exams');
    setFaqAnswer('');
    setShowFAQModal(true);
  };

  const openEditFAQ = (rule: FAQRule) => {
    setEditingRule(rule);
    setFaqCategory(rule.category);
    setFaqKeywords(rule.keywords.join(', '));
    setFaqAnswer(rule.answer);
    setShowFAQModal(true);
  };

  const handleSaveFAQ = () => {
    if (!faqCategory.trim() || !faqAnswer.trim()) return;

    const keywordsArray = faqKeywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    if (editingRule) {
      updateFAQRule(editingRule.id, {
        category: faqCategory,
        keywords: keywordsArray,
        answer: faqAnswer,
      });
    } else {
      addFAQRule({
        category: faqCategory,
        keywords: keywordsArray,
        answer: faqAnswer,
        isActive: true,
      });
    }

    setShowFAQModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="AI Assistant Sandbox"
        subtitle="Test responses & customize knowledge rules"
        rightAction={
          activeTab === 'preview' ? (
            <TouchableOpacity
              onPress={clearAIChat}
              style={styles.clearChatBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="refresh-outline" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          ) : (
            <AppButton
              title="+ Add Rule"
              size="small"
              variant="primary"
              onPress={openAddFAQ}
            />
          )
        }
      />

      {/* Main Mode Toggle: Preview vs Knowledge Customizer */}
      <View style={styles.toggleContainer}>
        <SegmentedControl<'preview' | 'customize'>
          options={[
            { value: 'preview', label: 'Interactive Sandbox' },
            { value: 'customize', label: 'Customize FAQ Rules', count: faqRules.length },
          ]}
          selectedValue={activeTab}
          onSelect={setActiveTab}
        />
      </View>

      {activeTab === 'preview' ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.chatContainer}
        >
          {/* Quick Suggestion Chips */}
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>QUICK TEST QUERIES:</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsScroll}
            >
              {testSuggestions.map((query, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.chipButton}
                  onPress={() => handleSend(query)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="chatbubble-ellipses-outline" size={12} color={colors.primaryLight} />
                  <Text style={styles.chipText}>{query}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Messages Feed */}
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.messagesList}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          >
            {chatMessages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <View
                  key={msg.id}
                  style={[
                    styles.messageRow,
                    isBot ? styles.botMessageRow : styles.userMessageRow,
                  ]}
                >
                  {isBot && (
                    <View style={styles.botAvatar}>
                      <Ionicons name="sparkles" size={14} color={colors.accentCyan} />
                    </View>
                  )}

                  <View
                    style={[
                      styles.bubble,
                      isBot ? styles.botBubble : styles.userBubble,
                    ]}
                  >
                    {isBot && (
                      <View style={styles.botHeaderRow}>
                        <Text style={styles.botName}>Echolance AI</Text>
                        {msg.matchedCategory && (
                          <Badge label={msg.matchedCategory} variant="info" size="small" />
                        )}
                      </View>
                    )}
                    <Text
                      style={[
                        styles.messageText,
                        isBot ? styles.botText : styles.userText,
                      ]}
                    >
                      {msg.text}
                    </Text>
                    <Text
                      style={[
                        styles.timestampText,
                        isBot ? styles.botTimestamp : styles.userTimestamp,
                      ]}
                    >
                      {msg.timestamp}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          {/* Chat Input Bar */}
          <View style={styles.inputBar}>
            <TextInput
              style={styles.textInput}
              placeholder="Ask about fees, timing, admission, holidays..."
              placeholderTextColor={colors.textMuted}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={() => handleSend()}
              returnKeyType="send"
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                !inputText.trim() && styles.sendButtonDisabled,
              ]}
              onPress={() => handleSend()}
              disabled={!inputText.trim()}
            >
              <Ionicons name="arrow-up" size={20} color={colors.white} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      ) : (
        /* Customize FAQ Rules Screen */
        <ScrollView
          contentContainerStyle={styles.rulesListContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.rulesNoticeCard}>
            <Ionicons name="information-circle-outline" size={20} color={colors.primaryLight} />
            <Text style={styles.rulesNoticeText}>
              These canned rules power the AI engine. Whenever a student/parent query contains any of the keywords below, the AI will deliver the configured response.
            </Text>
          </View>

          <Text style={styles.sectionHeader}>KNOWLEDGE BASE RULES ({faqRules.length})</Text>

          {faqRules.map((rule) => (
            <AppCard key={rule.id} style={styles.ruleCard}>
              <View style={styles.ruleCardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ruleCategory}>{rule.category}</Text>
                  <View style={styles.keywordsWrap}>
                    {rule.keywords.map((kw, i) => (
                      <View key={i} style={styles.keywordBadge}>
                        <Text style={styles.keywordText}>{kw}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                <View style={styles.ruleActions}>
                  <TouchableOpacity
                    onPress={() =>
                      updateFAQRule(rule.id, { isActive: !rule.isActive })
                    }
                    style={styles.ruleToggleBtn}
                  >
                    <Ionicons
                      name={rule.isActive ? 'toggle' : 'toggle-outline'}
                      size={24}
                      color={rule.isActive ? colors.success : colors.textMuted}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => openEditFAQ(rule)}
                    style={styles.ruleEditBtn}
                  >
                    <Ionicons name="pencil-outline" size={16} color={colors.textSecondary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => deleteFAQRule(rule.id)}
                    style={styles.ruleDeleteBtn}
                  >
                    <Ionicons name="trash-outline" size={16} color={colors.danger} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.ruleAnswerBox}>
                <Text style={styles.ruleAnswerTitle}>RESPONSE ANSWER:</Text>
                <Text style={styles.ruleAnswerText}>{rule.answer}</Text>
              </View>
            </AppCard>
          ))}
        </ScrollView>
      )}

      {/* Add / Edit FAQ Rule Modal */}
      <ModalSheet
        visible={showFAQModal}
        onClose={() => setShowFAQModal(false)}
        title={editingRule ? 'Edit FAQ Response Rule' : 'Create New FAQ Rule'}
        subtitle="Define keyword triggers and the automated response"
        footer={
          <View style={styles.modalFooterRow}>
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowFAQModal(false)}
              style={{ flex: 1 }}
            />
            <AppButton
              title="Save Rule"
              variant="primary"
              onPress={handleSaveFAQ}
              style={{ flex: 1 }}
            />
          </View>
        }
      >
        <AppTextInput
          label="Category Name *"
          placeholder="e.g. Bus Transport & Routes"
          value={faqCategory}
          onChangeText={setFaqCategory}
        />
        <AppTextInput
          label="Keyword Triggers (comma separated) *"
          placeholder="e.g. bus, transport, route, pickup, drop"
          value={faqKeywords}
          onChangeText={setFaqKeywords}
          helperText="Any query containing these words will trigger this answer"
        />
        <AppTextInput
          label="Automated Answer Body *"
          placeholder="Type the full response the chatbot should provide..."
          value={faqAnswer}
          onChangeText={setFaqAnswer}
          multiline
          numberOfLines={4}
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
  toggleContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  clearChatBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatContainer: {
    flex: 1,
  },
  suggestionsContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  suggestionsTitle: {
    ...typography.caption,
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 4,
  },
  chipsScroll: {
    gap: spacing.sm,
  },
  chipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radius.full,
    gap: 6,
  },
  chipText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  messagesList: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  messageRow: {
    flexDirection: 'row',
    marginVertical: 2,
  },
  botMessageRow: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    gap: 8,
    marginRight: 40,
  },
  userMessageRow: {
    justifyContent: 'flex-end',
    marginLeft: 40,
  },
  botAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(6, 182, 212, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  bubble: {
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  botBubble: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderTopLeftRadius: 4,
    flex: 1,
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderTopRightRadius: 4,
  },
  botHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  botName: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.accentCyan,
  },
  messageText: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 20,
  },
  botText: {
    color: colors.text,
  },
  userText: {
    color: colors.white,
  },
  timestampText: {
    fontSize: 10,
    marginTop: 4,
  },
  botTimestamp: {
    color: colors.textMuted,
    alignSelf: 'flex-start',
  },
  userTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
    alignSelf: 'flex-end',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    gap: spacing.sm,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    color: colors.text,
    fontSize: 14,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  rulesListContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  rulesNoticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderWidth: 1,
    borderColor: colors.primaryGlow,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 10,
    marginBottom: spacing.lg,
  },
  rulesNoticeText: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  sectionHeader: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.md,
  },
  ruleCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  ruleCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  ruleCategory: {
    ...typography.h3,
    fontSize: 15,
    marginBottom: 4,
  },
  keywordsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  keywordBadge: {
    backgroundColor: colors.surfaceSubtle,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  keywordText: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '600',
  },
  ruleActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ruleToggleBtn: {
    padding: 2,
  },
  ruleEditBtn: {
    padding: 4,
  },
  ruleDeleteBtn: {
    padding: 4,
  },
  ruleAnswerBox: {
    backgroundColor: colors.surfaceSubtle,
    padding: spacing.sm,
    borderRadius: radius.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorderSubtle,
  },
  ruleAnswerTitle: {
    ...typography.caption,
    fontSize: 9,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 2,
  },
  ruleAnswerText: {
    ...typography.bodySmall,
    color: colors.text,
    lineHeight: 18,
  },
  modalFooterRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
