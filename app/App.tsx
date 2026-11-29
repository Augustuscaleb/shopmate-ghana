import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { AppRoot } from './src/AppRoot';

/**
 * SafeAreaProvider (Stage 1C-3.5, decision S-1) gives every screen the device's real insets on
 * all four edges, in portrait and landscape. `initialWindowMetrics` avoids a first frame drawn
 * without insets.
 */
export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <AppRoot />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
