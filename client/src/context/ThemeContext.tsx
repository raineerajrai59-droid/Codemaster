import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('codemaster_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'dark';
  });

  const isFirstRender = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    if (!isFirstRender.current) {
      root.classList.add('cm-theme-switching');
    } else {
      isFirstRender.current = false;
    }

    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');

    void root.offsetHeight;
    const raf = requestAnimationFrame(() => {
      root.classList.remove('cm-theme-switching');
    });

    try {
      localStorage.setItem('codemaster_theme', theme);
    } catch {
      // Ignore
    }

    return () => cancelAnimationFrame(raf);
  }, [theme]);

  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
