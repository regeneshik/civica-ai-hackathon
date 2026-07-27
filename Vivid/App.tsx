import { StatusBar } from 'expo-status-bar';
import { ThemeContext, theme } from './src/theme';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <ThemeContext.Provider value={theme}>
      <AppNavigator />
      <StatusBar style="auto" />
    </ThemeContext.Provider>
  );
}
