import React from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';
import styles from '../assets/styles/Theme1.module.css';

const Header: React.FC = () => {
  const { theme } = useTheme();

  return (
    <header className={styles.header}>
      <div className="logo">MultiTheme App</div>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;