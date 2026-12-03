export type ThemeName = 'green' | 'blue';

export interface ThemePalette {
  name: ThemeName;
  label: string;
  primary: string;
  primaryDark: string;
  primarySoft: string;
  primaryBorder: string;
  primaryAccent: string;
  heroOverlay: string;
  ctaDark: string;
}

export const THEMES: Record<ThemeName, ThemePalette> = {
  green: {
    name: 'green',
    label: 'Eco Green',
    primary: '#059669',
    primaryDark: '#047857',
    primarySoft: '#ECFDF5',
    primaryBorder: '#A7F3D0',
    primaryAccent: '#6EE7B7',
    heroOverlay: 'rgba(6, 78, 59, 0.45)',
    ctaDark: '#065F46',
  },
  blue: {
    name: 'blue',
    label: 'Ocean Blue',
    primary: '#1D6CE0',
    primaryDark: '#0B63E5',
    primarySoft: '#EBF3FF',
    primaryBorder: '#BFDBFE',
    primaryAccent: '#93C5FD',
    heroOverlay: 'rgba(30, 58, 138, 0.45)',
    ctaDark: '#0B3D7A',
  },
};

export const colors = {
  primary: '#059669',
  primaryDark: '#047857',
  primaryLight: '#dcfce7',
  teal: '#0d9488',
  amber: '#d97706',
  amberLight: '#fef3c7',
  rose: '#e11d48',
  indigo: '#4f46e5',
  indigoLight: '#e0e7ff',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate300: '#cbd5e1',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  slate50: '#f8fafc',
  white: '#ffffff',
  background: '#f8fafc',
  card: '#ffffff',
  border: '#e2e8f0',
};
