import React, { createContext, useContext, useState } from 'react';
import { THEMES, ThemeName, ThemePalette } from '../theme/colors';

interface ThemeContextType {
  themeName: ThemeName;
  theme: ThemePalette;
  toggleTheme: () => void;
  setThemeName: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const [themeName, setThemeName] = useState<ThemeName>('green');

  const toggleTheme = () => {
    setThemeName(prev => (prev === 'green' ? 'blue' : 'green'));
  };

  return (
    <ThemeContext.Provider
      value={{
        themeName,
        theme: THEMES[themeName],
        toggleTheme,
        setThemeName,
      }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
};
