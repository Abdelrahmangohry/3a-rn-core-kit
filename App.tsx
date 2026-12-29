import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { ToastBanner } from '@/components/ui';
import { ShowcaseScreen } from '@/screens/ShowcaseScreen';
import { store } from '@/store';
import { useTheme } from '@/theme';

const AppContent: React.FC = () => {
  const { isDark, theme } = useTheme();

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <ShowcaseScreen />
      <ToastBanner />
    </>
  );
};

export default function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}
