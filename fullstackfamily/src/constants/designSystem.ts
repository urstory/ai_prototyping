export const COLORS = {
  // 색상 팔레트
  PRIMARY_BLUE: '#35C5F0',
  PRIMARY_BLUE_HOVER: '#2BA3CC',
  LINE_GREEN: '#00C73C',
  TEXT_BLACK: '#2F3438',
  TEXT_GRAY: '#757575',
  BACKGROUND_GRAY: '#F5F7FA',
  BORDER_GRAY: '#EAEDEF',
  ACCENT_RED: '#F77',
  WHITE: '#FFFFFF',
  PITCH_BLACK: '#000000',
} as const;

export const FONT_SIZES = {
  // 폰트 크기 (8pt 그리드 기반)
  XXS: '12px',
  XS: '14px',
  S: '16px',
  M: '18px',
  L: '20px',
  XL: '22px',
  XXL: '24px',
  HERO: '48px',
  TITLE: '36px',
  SUBTITLE: '28px',
} as const;

export const FONT_WEIGHTS = {
  REGULAR: 400,
  SEMIBOLD: 600,
  BOLD: 700,
  EXTRABOLD: 800,
} as const;

export const FONT_FAMILIES = {
  BRAND: 'Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  SYSTEM: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
} as const;

export const SPACING = {
  // 스페이싱 (8pt 그리드 시스템)
  XXS: '4px',
  XS: '8px',
  S: '12px',
  M: '16px',
  L: '20px',
  XL: '24px',
  XXL: '32px',
  XXXL: '40px',
  HUGE: '48px',
  MEGA: '64px',
} as const;

export const LAYOUT = {
  // 레이아웃 관련
  CONTAINER_MAX_WIDTH: '1200px',
  CONTAINER_PADDING: '24px',
  GNB_HEIGHT: '80px',
  LNB_HEIGHT: '52px',
  MOBILE_GNB_HEIGHT: '52px',
} as const;

export const BREAKPOINTS = {
  MOBILE: '768px',
  TABLET: '1024px',
  DESKTOP: '1200px',
} as const; 