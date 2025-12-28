import "../global.css";
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="order/[id]" />
        {/* We removed 'presentation: modal' to fix the loop/glitch */}
        <Stack.Screen name="otp" />
      </Stack>
    </SafeAreaProvider>
  );
}