// src/services/api.ts
export const fetchThemeData = async (theme: string) => {
  try {
    const response = await fetch(`https://api.example.com/themes/${theme}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching theme data:', error);
    return null;
  }
};