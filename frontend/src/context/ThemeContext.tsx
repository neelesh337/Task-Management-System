'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';
export type ColorMode = 'Amber' | 'Blue' | 'Pink' | 'Rose' | 'Emerald' | 'Black';

interface ThemeContextType {
  theme: Theme;
  colorMode: ColorMode;
  setTheme: (theme: Theme) => void;
  setColorMode: (colorMode: ColorMode) => void;
  toggleTheme: () => void;
}

const DEFAULT_THEME_CONTEXT: ThemeContextType = {
  theme: 'light',
  colorMode: 'Blue',
  setTheme: () => {},
  setColorMode: () => {},
  toggleTheme: () => {},
};

const ThemeContext = createContext<ThemeContextType>(DEFAULT_THEME_CONTEXT);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('light');
  const [colorMode, setColorModeState] = useState<ColorMode>('Blue');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = (localStorage.getItem('pyramid_theme') as Theme) || 'light';
    const savedColor = (localStorage.getItem('pyramid_color') as ColorMode) || 'Blue';
    setThemeState(savedTheme);
    setColorModeState(savedColor);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('pyramid_theme', theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.setAttribute('data-color-mode', colorMode);
    localStorage.setItem('pyramid_color', colorMode);
  }, [colorMode, mounted]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const setColorMode = (newColor: ColorMode) => {
    setColorModeState(newColor);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, colorMode, setTheme, setColorMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  try {
    const context = useContext(ThemeContext);
    return context || DEFAULT_THEME_CONTEXT;
  } catch {
    return DEFAULT_THEME_CONTEXT;
  }
};
