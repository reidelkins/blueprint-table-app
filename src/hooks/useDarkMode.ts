import { useEffect } from 'react';
import { useTableStore } from '../store';

export const useDarkMode = () => {
  const { isDarkMode, toggleDarkMode } = useTableStore();

  // Apply dark mode to document body and html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('bp5-dark');
      document.body.classList.add('bp5-dark');
    } else {
      document.documentElement.classList.remove('bp5-dark');
      document.body.classList.remove('bp5-dark');
    }
  }, [isDarkMode]);

  return { isDarkMode, toggleDarkMode };
};