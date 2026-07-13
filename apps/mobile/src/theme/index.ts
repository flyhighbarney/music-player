export const Colors = {
  background: '#000000',
  surface: '#131313',
  surfaceContainerLowest: '#0e0e0e',
  surfaceContainerLow: '#1c1b1b',
  surfaceContainer: '#201f1f',
  surfaceContainerHigh: '#2a2a2a',
  surfaceContainerHighest: '#353534',
  surfaceBright: '#3a3939',
  surfaceVariant: '#353534',
  primary: '#ffffff',
  onPrimary: '#2f3131',
  primaryContainer: '#e2e2e2',
  onPrimaryContainer: '#636565',
  secondary: '#c7c6c6',
  onSecondary: '#2f3131',
  secondaryContainer: '#484949',
  onSecondaryContainer: '#b8b8b8',
  onSurface: '#e5e2e1',
  onSurfaceVariant: '#c4c7c8',
  onBackground: '#e5e2e1',
  outline: '#8e9192',
  outlineVariant: '#444748',
  glass: 'rgba(255,255,255,0.08)',
  glassBorder: 'rgba(255,255,255,0.15)',
  glassHover: 'rgba(255,255,255,0.12)',
} as const;

export const Typography = {
  displayLgMobile: { fontFamily: 'DMSerifDisplay_400Regular', fontSize: 36, lineHeight: 44, letterSpacing: -0.36 },
  headlineMd: { fontFamily: 'DMSerifDisplay_400Regular', fontSize: 32, lineHeight: 40 },
  headlineSm: { fontFamily: 'DMSerifDisplay_400Regular', fontSize: 24, lineHeight: 32 },
  bodyLg: { fontFamily: 'DMSans_400Regular', fontSize: 18, lineHeight: 28, letterSpacing: -0.18 },
  bodyMd: { fontFamily: 'DMSans_400Regular', fontSize: 16, lineHeight: 24 },
  labelMd: { fontFamily: 'DMSans_500Medium', fontSize: 14, lineHeight: 20, letterSpacing: 0.28 },
  labelSm: { fontFamily: 'DMSans_700Bold', fontSize: 12, lineHeight: 16, letterSpacing: 0.6 },
} as const;

export const Spacing = {
  base: 8,
  gutter: 16,
  containerPadding: 24,
  sectionGap: 48,
  safeMargin: 20,
} as const;

export const Radius = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;
