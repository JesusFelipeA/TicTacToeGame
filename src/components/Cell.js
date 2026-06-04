import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import globalStyles from '../styles/globalStyles';

export default function Cell({ value, onPress }) {
  return (
    <TouchableOpacity
      style={globalStyles.cell}
      onPress={onPress}
    >
      <Text style={globalStyles.cellText}>
        {value}
      </Text>
    </TouchableOpacity>
  );
}