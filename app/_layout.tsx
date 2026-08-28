import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, TextInput } from 'react-native';
import 'react-native-reanimated';

import { AuthProvider } from '@/context/AuthContext';
import { LiveProvider } from '@/context/LiveContext';
import { RouteProvider } from '@/context/RouteContext';
import { SavedProvider } from '@/context/SavedContext';
import { SettingsProvider } from '@/context/SettingsContext';
import { colors } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

function applyGlobalFont() {
  const style = { fontFamily };
  const TextComponent = Text as typeof Text & { defaultProps?: { style?: unknown } };
  const TextInputComponent = TextInput as typeof TextInput & { defaultProps?: { style?: unknown } };
  TextComponent.defaultProps = TextComponent.defaultProps ?? {};
  TextComponent.defaultProps.style = [style, TextComponent.defaultProps.style].filter(Boolean);
  TextInputComponent.defaultProps = TextInputComponent.defaultProps ?? {};
  TextInputComponent.defaultProps.style = [style, TextInputComponent.defaultProps.style].filter(Boolean);
}

applyGlobalFont();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <AuthProvider>
      <SettingsProvider>
      <SavedProvider>
        <LiveProvider>
        <RouteProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerTintColor: colors.amber,
            headerStyle: { backgroundColor: colors.header },
            headerTitleStyle: { fontWeight: '800', color: colors.white, fontFamily },
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="terminal/[id]" options={{ title: 'Terminal', headerShown: false }} />
        </Stack>
        </RouteProvider>
        </LiveProvider>
      </SavedProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}
