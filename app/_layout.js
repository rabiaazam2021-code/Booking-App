// app/_layout.js
import React from 'react';
import { Stack } from 'expo-router';
import { DatabaseProvider } from './context/DatabaseContext';

export default function RootLayout() {
  return (
    <DatabaseProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </DatabaseProvider>
  );
}