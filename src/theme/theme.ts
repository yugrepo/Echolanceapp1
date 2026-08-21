export const colors = {
  // Backgrounds
  background: '#0B0F19',
  surface: '#121B2E',
  surfaceElevated: '#1A253D',
  surfaceSubtle: '#101726',
  card: '#131D31',
  cardBorder: '#1E2D4A',
  cardBorderSubtle: '#18243C',

  // Primary brand accent
  primary: '#6366F1', // Indigo
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  primaryMuted: 'rgba(99, 102, 241, 0.15)',
  primaryGlow: 'rgba(99, 102, 241, 0.3)',

  // Secondary & Accents
  accentCyan: '#06B6D4',
  accentPurple: '#A855F7',

  // Status & Feedback
  success: '#10B981',
  successMuted: 'rgba(16, 185, 129, 0.15)',
  warning: '#F59E0B',
  warningMuted: 'rgba(245, 158, 11, 0.15)',
  danger: '#EF4444',
  dangerMuted: 'rgba(239, 68, 68, 0.15)',
  info: '#3B82F6',
  infoMuted: 'rgba(59, 130, 246, 0.15)',

  // Monochrome Typography
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textDisabled: '#475569',
  border: '#1E293B',
  divider: '#192338',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  inputBg: '#0D1424',
  inputBorder: '#233352',
  inputBorderFocus: '#6366F1',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const typography = {
  h1: {
    fontSize: 26,
    fontWeight: '700' as const,
    color: colors.text,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: colors.text,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500' as const,
    color: colors.textSecondary,
  },
  body: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  caption: {
    fontSize: 11,
    color: colors.textMuted,
    letterSpacing: 0.2,
  },
  button: {
    fontSize: 15,
    fontWeight: '600' as const,
  },
};
