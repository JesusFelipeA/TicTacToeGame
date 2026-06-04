import React, { useState } from 'react';
import {
  ImageBackground,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import GameScreen from './GameScreen';
import globalStyles from '../styles/globalStyles';

export default function HomeScreen() {
  const [started, setStarted] = useState(false);

  const [playerX, setPlayerX] = useState('');
  const [playerO, setPlayerO] = useState('');

  if (started) {
    return (
      <GameScreen
        playerX={playerX}
        playerO={playerO}
        onResetTournament={() => {
          setStarted(false);
          setPlayerX('');
          setPlayerO('');
        }}
      />
    );
  }

  return (
    <ImageBackground
      source={require('../images/fondo.png')}
      style={globalStyles.container}
      imageStyle={globalStyles.backgroundImage}>
      <Text style={globalStyles.title}>
        TIC TAC TOE
      </Text>

      <TextInput
        placeholder="Jugador X"
        value={playerX}
        onChangeText={setPlayerX}
        style={globalStyles.input}
      />

      <TextInput
        placeholder="Jugador O"
        value={playerO}
        onChangeText={setPlayerO}
        style={globalStyles.input}
      />

      <TouchableOpacity
        style={globalStyles.homeButton}
        onPress={() => {
          if (playerX.trim() && playerO.trim()) {
            setStarted(true);
          }
        }}>
        <Text style={globalStyles.homeButtonText}>
          INICIAR JUEGO
        </Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}