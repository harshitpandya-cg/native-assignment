/**
 * Smart Field Survey App - Design Tokens
 * Modern dark-first color palette with vibrant accents.
 */

import { Platform } from 'react-native';

// Primary brand colors
export const AppColors = {
  primary: '#6C63FF',       // Vibrant indigo/violet
  primaryLight: '#8B84FF',
  primaryDark: '#4B44CC',
  secondary: '#00D4AA',     // Teal accent
  secondaryLight: '#4DFFDD',
  danger: '#FF4757',        // Red for errors/delete
  warning: '#FFA502',       // Orange for medium priority
  success: '#2ED573',       // Green for success/low priority
  info: '#1E90FF',          // Blue for info

  // Priority colors — accessible as AppColors.Priority.HIGH etc.
  Priority: {
    HIGH:   { label: 'High',   color: '#FF4757', bg: '#FF47571A' },
    MEDIUM: { label: 'Medium', color: '#FFA502', bg: '#FFA5021A' },
    LOW:    { label: 'Low',    color: '#2ED573', bg: '#2ED5731A' },
  },

  // Dark Theme
  dark: {
    background: '#0F0E17',
    surface: '#1A1928',
    card: '#24223A',
    cardBorder: '#2E2C4E',
    text: '#FFFFFE',
    textSecondary: '#A7A9BE',
    textMuted: '#6B6D85',
    tint: '#6C63FF',
    icon: '#A7A9BE',
    tabIconDefault: '#6B6D85',
    tabIconSelected: '#6C63FF',
    divider: '#2E2C4E',
    header: '#1A1928',
    inputBg: '#24223A',
    inputBorder: '#3E3C5E',
    placeholder: '#5A5C7A',
  },

  // Light Theme
  light: {
    background: '#F7F7FC',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    cardBorder: '#E8E8F0',
    text: '#0F0E17',
    textSecondary: '#4A4B6A',
    textMuted: '#9A9BB5',
    tint: '#6C63FF',
    icon: '#6B6D85',
    tabIconDefault: '#9A9BB5',
    tabIconSelected: '#6C63FF',
    divider: '#E8E8F0',
    header: '#6C63FF',
    inputBg: '#F2F2F8',
    inputBorder: '#DEDEE8',
    placeholder: '#9A9BB5',
  },
};

// Legacy Colors export for compatibility
export const Colors = {
  light: {
    text: AppColors.light.text,
    background: AppColors.light.background,
    tint: AppColors.light.tint,
    icon: AppColors.light.icon,
    tabIconDefault: AppColors.light.tabIconDefault,
    tabIconSelected: AppColors.light.tabIconSelected,
  },
  dark: {
    text: AppColors.dark.text,
    background: AppColors.dark.background,
    tint: AppColors.dark.tint,
    icon: AppColors.dark.icon,
    tabIconDefault: AppColors.dark.tabIconDefault,
    tabIconSelected: AppColors.dark.tabIconSelected,
  },
};

export const Priority = {
  HIGH: { label: 'High', color: '#FF4757', bg: '#FF47571A' },
  MEDIUM: { label: 'Medium', color: '#FFA502', bg: '#FFA5021A' },
  LOW: { label: 'Low', color: '#2ED573', bg: '#2ED5731A' },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
