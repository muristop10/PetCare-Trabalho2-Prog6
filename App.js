import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';
import { cores, tema } from './src/config/theme';

// Fundo das telas igual ao do Figma (aparece atrás dos cantos arredondados)
const temaNavegacao = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: cores.fundo },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={tema}>
        <StatusBar style="light" />
        <NavigationContainer theme={temaNavegacao}>
          <AppNavigator />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
