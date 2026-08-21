import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../theme/theme';
import { AppButton } from '../../components/common/AppButton';
import { useApp } from '../../context/AppContext';

const { width } = Dimensions.get('window');

interface Slide {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  badge: string;
  title: string;
  subtitle: string;
  accentColor: string;
  highlights: string[];
}

const slides: Slide[] = [
  {
    id: '1',
    icon: 'school-outline',
    badge: 'INSTITUTE SUITE',
    title: 'Streamline Your Entire Coaching Operations',
    subtitle: 'From student batches and attendance to automated fee tracking and exam grade cards — all in one centralized hub.',
    accentColor: colors.primary,
    highlights: ['Batch & Student Rosters', 'Daily Attendance & Calendars', 'Fee Invoicing & Dues Tracker'],
  },
  {
    id: '2',
    icon: 'chatbubble-ellipses-outline',
    badge: 'AI ASSISTANT',
    title: 'Intelligent Chatbot & FAQ Knowledge Engine',
    subtitle: 'Provide instant answers for tuition fees, class schedules, and admissions 24/7 with customizable knowledge rules.',
    accentColor: colors.accentCyan,
    highlights: ['Simulated AI Sandbox', 'Keyword Matching Rules', 'Instant FAQ Customizer'],
  },
  {
    id: '3',
    icon: 'speedometer-outline',
    badge: 'ADMIN COMMAND CENTER',
    title: 'Platform Visibility & Client Onboarding Pipeline',
    subtitle: 'Track institutes through Kanban onboarding stages, monitor usage metrics, resolve support tickets, and oversee MRR.',
    accentColor: colors.accentPurple,
    highlights: ['Kanban Pipeline Stages', 'Client Usage & Query Stats', 'Support Desk & Billing'],
  },
];

export const OnboardingScreen: React.FC = () => {
  const { completeOnboarding } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentSlide = slides[currentIndex];
  const isLast = currentIndex === slides.length - 1;

  const handleNext = () => {
    if (isLast) {
      completeOnboarding();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar with Skip */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Ionicons name="flash" size={16} color={colors.primary} />
          </View>
          <Text style={styles.brandName}>ECHOLANCE</Text>
        </View>
        <TouchableOpacity
          onPress={completeOnboarding}
          style={styles.skipButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Main Slide Card */}
      <View style={styles.content}>
        <View style={styles.slideCard}>
          <View
            style={[
              styles.iconWrapper,
              { backgroundColor: `${currentSlide.accentColor}1A`, borderColor: `${currentSlide.accentColor}40` },
            ]}
          >
            <Ionicons name={currentSlide.icon} size={48} color={currentSlide.accentColor} />
          </View>

          <View style={[styles.badge, { backgroundColor: `${currentSlide.accentColor}20` }]}>
            <Text style={[styles.badgeText, { color: currentSlide.accentColor }]}>
              {currentSlide.badge}
            </Text>
          </View>

          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>

          {/* Feature Highlight Pills */}
          <View style={styles.highlightsContainer}>
            {currentSlide.highlights.map((item, idx) => (
              <View key={idx} style={styles.highlightPill}>
                <Ionicons name="checkmark-circle" size={14} color={currentSlide.accentColor} />
                <Text style={styles.highlightText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Pagination Dots */}
        <View style={styles.dotsRow}>
          {slides.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <TouchableOpacity
                key={index}
                onPress={() => setCurrentIndex(index)}
                style={[
                  styles.dot,
                  isActive && styles.activeDot,
                  isActive && { backgroundColor: currentSlide.accentColor, width: 24 },
                ]}
              />
            );
          })}
        </View>
      </View>

      {/* Bottom Action Controls */}
      <View style={styles.bottomBar}>
        {currentIndex > 0 ? (
          <TouchableOpacity onPress={handlePrev} style={styles.prevBtn}>
            <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
            <Text style={styles.prevText}>Back</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 80 }} />
        )}

        <AppButton
          title={isLast ? 'Get Started' : 'Continue'}
          onPress={handleNext}
          icon={isLast ? 'rocket' : 'arrow-forward'}
          iconPosition="right"
          variant="primary"
          size="medium"
          style={styles.nextBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: colors.text,
  },
  skipButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  skipText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  slideCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.xxl,
    alignItems: 'center',
  },
  iconWrapper: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginBottom: spacing.md,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    ...typography.h1,
    fontSize: 22,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  highlightsContainer: {
    width: '100%',
    gap: 8,
  },
  highlightPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSubtle,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.cardBorderSubtle,
  },
  highlightText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '500',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surfaceElevated,
  },
  activeDot: {
    height: 8,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  prevBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  prevText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  nextBtn: {
    minWidth: 140,
  },
});
