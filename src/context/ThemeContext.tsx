import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as storage from '@/src/utils/storage';
import { useColorScheme as useSystemScheme } from 'react-native';

export type ThemeMode = 'light' | 'dark';

type ThemeContextType = {
  mode: ThemeMode;
  accessible: boolean;
  colors: typeof lightColors;
  toggleTheme: () => void;
  toggleAccessible: () => void;
};

const lightColors = {
  bg: '#f0f0f0',
  card: '#ffffff',
  text: '#1a1a1a',
  textSecondary: '#555',
  accent: '#2a2a2a',
  border: '#ddd',
  error: '#c41e3a',
  success: '#2d8a3e',
};

const darkColors = {
  bg: '#121212',
  card: '#1e1e1e',
  text: '#f5f5f5',
  textSecondary: '#aaa',
  accent: '#e0e0e0',
  border: '#333',
  error: '#ff6b6b',
  success: '#6fcf97',
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useSystemScheme();
  const [mode, setMode] = useState<ThemeMode>(system === 'dark' ? 'dark' : 'light');
  const [accessible, setAccessible] = useState(false);

  useEffect(() => {
    (async () => {
      const m = await storage.getItem('theme');
      const a = await storage.getItem('accessible');
      if (m === 'light' || m === 'dark') setMode(m);
      if (a === '1') setAccessible(true);
    })();
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((m) => {
      const next = m === 'light' ? 'dark' : 'light';
      void storage.setItem('theme', next);
      return next;
    });
  }, []);

  const toggleAccessible = useCallback(() => {
    setAccessible((a) => {
      const next = !a;
      void storage.setItem('accessible', next ? '1' : '0');
      return next;
    });
  }, []);

  const colors = mode === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ mode, accessible, colors, toggleTheme, toggleAccessible }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme внутри ThemeProvider');
  return ctx;
};
