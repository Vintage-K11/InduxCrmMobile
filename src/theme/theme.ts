import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  roundness: 8, // Matches the border-radius of your components
  colors: {
    ...DefaultTheme.colors,
    primary: '#6a11cb', // Main purple from your Button
    accent: '#2575fc', // A complementary blue for highlights
    background: '#f9f9f9', // Background from your LoginScreen
    surface: '#ffffff',
    text: '#333333',
    placeholder: '#666666',
  },
};
