
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import ContactScreen from './src/screens/ContactScreen';

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <ContactScreen />
    </>
  );
}
