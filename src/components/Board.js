import React from 'react';
import { View } from 'react-native';
import Cell from './Cell';
import globalStyles from '../styles/globalStyles';

export default function Board({ board, onPress }) {
  return (
    <View style={globalStyles.board}>
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onPress={() => onPress(index)}
        />
      ))}
    </View>
  );
}