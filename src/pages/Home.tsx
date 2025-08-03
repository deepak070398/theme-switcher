// src/pages/Home.tsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/Card';
import List from '../components/List';
import styles1 from '../assets/styles/Theme1.module.css';
import styles2 from '../assets/styles/Theme2.module.css';
import styles3 from '../assets/styles/Theme3.module.css';

const Home: React.FC = () => {
  const { theme } = useTheme();
  
  const getStyles = () => {
    switch (theme) {
      case 'theme1': return styles1;
      case 'theme2': return styles2;
      case 'theme3': return styles3;
      default: return styles1;
    }
  };
  
  const styles = getStyles();

  return (
    <div className={styles.container}>
      <main className={styles.content}>
        <h1 className={styles.title}>Welcome to our Multi-Theme App</h1>
        <p className={styles.paragraph}>
          This is a demonstration of how themes can completely transform the look and feel of an application.
        </p>
        <button className={styles.button} onClick={() => alert("clicked")}>Click Me</button>
        
        <List items={['Item 1', 'Item 2', 'Item 3']} />
        
        <div className={styles.cardContainer}>
          <Card 
            title="Card 1" 
            content="This is a sample card component that changes with themes."
          />
          <Card 
            title="Card 2" 
            content="Notice how layout and styling changes between themes."
          />
        </div>
      </main>
    </div>
  );
};

export default Home;