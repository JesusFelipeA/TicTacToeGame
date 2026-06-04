import React from 'react';
import { Text } from 'react-native';
import globalStyles from '../styles/globalStyles';

export default function Header() {
  return (
    <Text style={globalStyles.title}>
      TIC TAC TOE
    </Text>
  );
}