import { useEffect, useState, useRef } from 'react';
import { loadThemePreference, saveThemePreference } from '../logic/storage';

type Theme = 'dark' | 'light' | 'system';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => loadThemePreference());
  const isTogglingRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (isDark: boolean) => {
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      applyTheme(mediaQuery.matches);

      const listener = (e: MediaQueryListEvent) => applyTheme(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    } else {
      applyTheme(theme === 'dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    // Prevent double-firing from React StrictMode
    if (isTogglingRef.current) {
      console.log('[Theme Toggle] Blocked duplicate call from StrictMode');
      return;
    }

    isTogglingRef.current = true;

    const currentTheme = theme;
    const nextTheme = currentTheme === 'dark' ? 'light' : currentTheme === 'light' ? 'system' : 'dark';

    console.log('[Theme Toggle]', currentTheme, '->', nextTheme);

    setTheme(nextTheme);
    saveThemePreference(nextTheme);

    // Reset the guard after state update completes
    requestAnimationFrame(() => {
      isTogglingRef.current = false;
    });
  };

  const setThemeMode = (newTheme: Theme) => {
    setTheme(newTheme);
    saveThemePreference(newTheme);
  };

  return { theme, toggleTheme, setTheme: setThemeMode };
}
