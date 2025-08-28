import React from 'react';
import { SafeAreaView, View, StatusBar, Platform } from 'react-native';
import { CalendarScreen } from './src/screens/CalendarScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ height: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }} />
      <CalendarScreen />
    </SafeAreaView>
  );
}

