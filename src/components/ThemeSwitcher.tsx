import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as 'theme1' | 'theme2' | 'theme3');
  };

  return (
    <select value={theme} onChange={handleChange}>
      <option value="theme1">Theme 1 - Minimalist</option>
      <option value="theme2">Theme 2 - Dark</option>
      <option value="theme3">Theme 3 - Colorful</option>
    </select>
  );
};

export default ThemeSwitcher;