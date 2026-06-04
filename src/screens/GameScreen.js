import React, { useState, useEffect } from 'react';
import {
  ImageBackground,
  Text,
  TouchableOpacity,
} from 'react-native';

import Board from '../components/Board';
import Header from '../components/Header';
import ScoreBoard from '../components/ScoreBoard';

import { checkWinner } from '../utils/gameLogic';
import globalStyles from '../styles/globalStyles';

export default function GameScreen({
  playerX,
  playerO,
  onResetTournament,
}) {
  const [board, setBoard] = useState(
    Array(9).fill(null)
  );

  const [isXTurn, setIsXTurn] = useState(true);

  const [scoreX, setScoreX] = useState(0);
  const [scoreO, setScoreO] = useState(0);

  const [round, setRound] = useState(1);

  const [champion, setChampion] = useState(null);

  const winner = checkWinner(board);

  const draw =
    !winner &&
    board.every(cell => cell !== null);

  useEffect(() => {
    if (!winner) return;

    if (winner === 'X') {
      setScoreX(prev => {
        const newScore = prev + 1;

        if (newScore >= 3) {
          setChampion(playerX);
        }

        return newScore;
      });
    }

    if (winner === 'O') {
      setScoreO(prev => {
        const newScore = prev + 1;

        if (newScore >= 3) {
          setChampion(playerO);
        }

        return newScore;
      });
    }
  }, [winner, playerX, playerO]);

  const handlePress = index => {
    if (
      board[index] ||
      winner ||
      champion
    ) {
      return;
    }

    const newBoard = [...board];

    newBoard[index] = isXTurn
      ? 'X'
      : 'O';

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const nextRound = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setRound(prev => prev + 1);
  };

  const resetTournament = () => {
    setBoard(Array(9).fill(null));

    setScoreX(0);
    setScoreO(0);

    setRound(1);

    setChampion(null);

    setIsXTurn(true);

    onResetTournament();
  };

  return (
    <ImageBackground
      source={require('../images/fondo.png')}
      style={globalStyles.container}
      imageStyle={
        globalStyles.backgroundImage
      }>
      <Header />

      <Text style={globalStyles.roundText}>
        Ronda {round}
      </Text>

      <ScoreBoard
        playerX={playerX}
        playerO={playerO}
        scoreX={scoreX}
        scoreO={scoreO}
      />

      {champion ? (
        <Text style={globalStyles.status}>
          Ganador de la ronda:{' '}
          {winner === 'X'
            ? playerX
            : playerO}
        </Text>
      ) : draw ? (
        <Text style={globalStyles.status}>
          Empate
        </Text>
      ) : (
        <Text style={globalStyles.status}>
          Turno:{' '}
          {isXTurn
            ? `${playerX} (X)`
            : `${playerO} (O)`}
        </Text>
      )}

      <Board
        board={board}
        onPress={handlePress}
      />

      {(winner || draw) &&
        !champion && (
          <TouchableOpacity
            style={globalStyles.button}
            onPress={nextRound}>
            <Text
              style={
                globalStyles.buttonText
              }>
              Siguiente Ronda
            </Text>
          </TouchableOpacity>
        )}

      {champion && (
        <>
          <Text
            style={
              globalStyles.championName
            }>
            {champion}
          </Text>

          <TouchableOpacity
            style={globalStyles.button}
            onPress={
              resetTournament
            }>
            <Text
              style={
                globalStyles.buttonText
              }>
              Nuevo Torneo
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ImageBackground>
  );
}