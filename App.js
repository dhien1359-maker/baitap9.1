import React from 'react';
import { LogBox } from 'react-native';
import RootRouter from './src/router';

// Suppress the InteractionManager deprecation warning
LogBox.ignoreLogs(['InteractionManager']);

export default function App() {
  return (
    <RootRouter />
  );
}