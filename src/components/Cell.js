import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import globalStyles from '../styles/globalStyles';

export default function Cell({ value, onPress }) {
  return (
    <TouchableOpacity style={globalStyles.cell} onPress={onPress}>
      <Text
        style={[
          globalStyles.cellText,
          // eslint-disable-next-line react-native/no-inline-styles
          {
            color: value === 'X' ? '#2196F3' : '#E53935',
          },
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );
}
