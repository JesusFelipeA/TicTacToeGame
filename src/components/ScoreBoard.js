import React from 'react';
import { View, Text } from 'react-native';
import globalStyles from '../styles/globalStyles';

export default function ScoreBoard({
  playerX,
  playerO,
  scoreX,
  scoreO,
}) {
  return (
    <View style={globalStyles.scoreContainer}>
      <Text style={globalStyles.scoreText}>
        {playerX} (X): {scoreX}
      </Text>

      <Text style={globalStyles.scoreText}>
        {playerO} (O): {scoreO}
      </Text>
    </View>
  );
}