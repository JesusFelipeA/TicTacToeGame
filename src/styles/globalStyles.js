import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const BOARD_SIZE = Math.min(width * 0.85, 360);

const globalStyles = StyleSheet.create({
  // Contenedor principal
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  backgroundImage: {
    resizeMode: 'cover',
  },

  // Pantalla de inicio
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
  },

  homeButton: {
    backgroundColor: '#1A73E8',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 16,
    shadowColor: '#1A73E8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  homeButtonText: {
    color: '#FFFFFF',
    fontSize: Math.min(width * 0.05, 20),
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Título
  title: {
    fontSize: Math.min(width * 0.09, 38),
    fontWeight: '800',
    color: '#111827',
    marginBottom: 24,
    letterSpacing: -0.5,
  },

  // Estado del juego
  status: {
    fontSize: Math.min(width * 0.055, 22),
    fontWeight: '700',
    color: '#FFFFFF',
    marginVertical: 15,
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },

  // Tablero
  board: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },

  // Casillas
  cell: {
    width: '33.33%',
    height: '33.33%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },

  // Texto de las casillas
  cellText: {
    fontSize: BOARD_SIZE * 0.17,
    fontWeight: '800',
    color: '#111827',
  },

  // Botón reiniciar
  button: {
    marginTop: 24,
    backgroundColor: '#10B981',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 14,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: Math.min(width * 0.045, 17),
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Ganador
  winnerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00E676',
    textAlign: 'center',
    marginVertical: 10,
  },

  // Empate
  drawText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFC107',
    textAlign: 'center',
    marginVertical: 10,
  },

  // Input
  input: {
    width: '85%',
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
    fontSize: Math.min(width * 0.04, 16),
    color: '#111827',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  // Marcador
  scoreContainer: {
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  scoreText: {
    fontSize: Math.min(width * 0.045, 18),
    fontWeight: '600',
    color: '#374151',
  },

  roundText: {
    fontSize: Math.min(width * 0.05, 20),
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 10,
  },

  championText: {
    fontSize: Math.min(width * 0.07, 28),
    fontWeight: '800',
    color: '#FFD700',
    marginTop: 20,
    textAlign: 'center',
  },
  championName: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: '#000',
    textShadowOffset: {
      width: 1,
      height: 1,
    },
    textShadowRadius: 5,
  },
});

export default globalStyles;
