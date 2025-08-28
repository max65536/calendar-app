import React from 'react';
import { SafeAreaView, View, StatusBar, Platform } from 'react-native';
import { theme } from './src/ui/theme';
import { CalendarScreen } from './src/screens/CalendarScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <View style={{ height: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }} />
      <CalendarScreen />
    </SafeAreaView>
  );
}
