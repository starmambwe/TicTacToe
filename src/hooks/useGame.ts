import { useState, useEffect, useCallback, useRef } from 'react';
import {
  BoardSize,
  GameState,
  Player,
  GameSettings,
  GameStats,
} from '../types/game';
import {
  createEmptyBoard,
  checkWin,
  isBoardFull,
  isValidMove,
  makeMove,
  getNextPlayer,
} from '../logic/gameEngine';
import { getBestMove } from '../logic/aiEngine';
import { loadSettings, loadStats, recordMatch, saveSettings } from '../logic/storage';

export function useGame() {
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [stats, setStats] = useState<GameStats>(() => loadStats());
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createEmptyBoard(settings.boardSize),
    currentPlayer: 'X',
    status: 'in_progress',
    winResult: null,
    moveHistory: [],
    isAiThinking: false,
    timeLeft: settings.turnTimeLimit,
  }));

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const aiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const aiScheduledRef = useRef(false);

  // Save settings whenever they change
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  // Timer logic
  useEffect(() => {
    if (!settings.timerEnabled || gameState.status !== 'in_progress') {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setGameState((prev) => {
        if (prev.timeLeft <= 1) {
          // Time's up - switch player
          return {
            ...prev,
            currentPlayer: getNextPlayer(prev.currentPlayer),
            timeLeft: settings.turnTimeLimit,
          };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [settings.timerEnabled, settings.turnTimeLimit, gameState.status]);

  const handleMove = useCallback(
    (index: number, isAiMove = false) => {
      if (gameState.status !== 'in_progress') return false;
      if (!isValidMove(gameState.board, index)) return false;
      if (gameState.isAiThinking && !isAiMove) return false;

      const newBoard = makeMove(gameState.board, index, gameState.currentPlayer);
      const winResult = checkWin(newBoard, settings.boardSize);
      const isFull = isBoardFull(newBoard);

      let newStatus: GameState['status'] = 'in_progress';
      if (winResult) {
        newStatus = 'won';
      } else if (isFull) {
        newStatus = 'draw';
      }

      const newHistory = [
        ...gameState.moveHistory,
        { index, player: gameState.currentPlayer },
      ];

      setGameState({
        board: newBoard,
        currentPlayer: newStatus === 'in_progress' ? getNextPlayer(gameState.currentPlayer) : gameState.currentPlayer,
        status: newStatus,
        winResult,
        moveHistory: newHistory,
        isAiThinking: false,
        timeLeft: settings.turnTimeLimit,
      });

      // Record match outcome
      if (newStatus === 'won' || newStatus === 'draw') {
        const matchWinner: Player | 'draw' = winResult ? winResult.winner : 'draw';
        const newStats = recordMatch({
          mode: settings.mode,
          boardSize: settings.boardSize,
          difficulty: settings.mode === 'ai' ? settings.aiDifficulty : undefined,
          winner: matchWinner,
          totalMoves: newHistory.length,
          player1: settings.mode === 'ai' ? 'Human' : settings.player1Name,
          player2: settings.mode === 'ai' ? 'AI' : settings.player2Name,
        });
        setStats(newStats);
      }

      return true;
    },
    [gameState, settings]
  );

  // AI move logic - uses a ref-based guard so React StrictMode's
  // double-mount doesn't cancel the timeout and leave isAiThinking stuck.
  useEffect(() => {
    // Only trigger when it's the AI's turn
    const isAiTurn =
      settings.mode === 'ai' &&
      gameState.status === 'in_progress' &&
      gameState.currentPlayer !== settings.humanPlayerPiece;

    if (!isAiTurn) {
      aiScheduledRef.current = false;
      return;
    }

    // Ref guard: prevents double-scheduling but allows re-scheduling
    // after StrictMode cleanup clears the timeout
    if (aiScheduledRef.current && aiTimeoutRef.current !== null) {
      return;
    }

    aiScheduledRef.current = true;

    // Show thinking indicator
    setGameState((prev) => ({ ...prev, isAiThinking: true }));

    // Difficulty-scaled delays
    const aiDelay = {
      easy: 60,
      medium: 350,
      hard: 800,
    }[settings.aiDifficulty];

    // Capture current values for the timeout closure
    const currentBoard = gameState.board;
    const currentBoardSize = settings.boardSize;
    const currentDifficulty = settings.aiDifficulty;
    const currentPlayer = gameState.currentPlayer;

    aiTimeoutRef.current = setTimeout(() => {
      aiTimeoutRef.current = null;
      aiScheduledRef.current = false;

      const aiMove = getBestMove(
        currentBoard,
        currentBoardSize,
        currentDifficulty,
        currentPlayer
      );

      setGameState((prev) => {
        if (prev.status !== 'in_progress' || !isValidMove(prev.board, aiMove)) {
          return { ...prev, isAiThinking: false };
        }

        const newBoard = makeMove(prev.board, aiMove, prev.currentPlayer);
        const winResult = checkWin(newBoard, currentBoardSize);
        const isFull = isBoardFull(newBoard);

        let newStatus: GameState['status'] = 'in_progress';
        if (winResult) {
          newStatus = 'won';
        } else if (isFull) {
          newStatus = 'draw';
        }

        const newHistory = [
          ...prev.moveHistory,
          { index: aiMove, player: prev.currentPlayer },
        ];

        if (newStatus === 'won' || newStatus === 'draw') {
          const matchWinner: Player | 'draw' = winResult ? winResult.winner : 'draw';
          const newStats = recordMatch({
            mode: settings.mode,
            boardSize: currentBoardSize,
            difficulty: currentDifficulty,
            winner: matchWinner,
            totalMoves: newHistory.length,
            player1: 'Human',
            player2: 'AI',
          });
          setStats(newStats);
        }

        return {
          board: newBoard,
          currentPlayer: newStatus === 'in_progress' ? getNextPlayer(prev.currentPlayer) : prev.currentPlayer,
          status: newStatus,
          winResult,
          moveHistory: newHistory,
          isAiThinking: false,
          timeLeft: settings.turnTimeLimit,
        };
      });
    }, aiDelay);

    return () => {
      if (aiTimeoutRef.current) {
        clearTimeout(aiTimeoutRef.current);
        aiTimeoutRef.current = null;
        // Don't reset aiScheduledRef here — StrictMode will re-run
        // the effect immediately, and the null aiTimeoutRef lets it
        // re-schedule the timeout.
      }
    };
  }, [gameState.currentPlayer, gameState.status, settings.mode, settings.humanPlayerPiece, settings.aiDifficulty, settings.boardSize, gameState.board, settings.turnTimeLimit]);

  const resetGame = useCallback(
    (newSize?: BoardSize) => {
      const size = newSize ?? settings.boardSize;
      if (aiTimeoutRef.current) {
        clearTimeout(aiTimeoutRef.current);
        aiTimeoutRef.current = null;
      }
      aiScheduledRef.current = false;
      setGameState({
        board: createEmptyBoard(size),
        currentPlayer: 'X',
        status: 'in_progress',
        winResult: null,
        moveHistory: [],
        isAiThinking: false,
        timeLeft: settings.turnTimeLimit,
      });
    },
    [settings.boardSize, settings.turnTimeLimit]
  );

  const undoMove = useCallback(() => {
    if (gameState.moveHistory.length === 0) return;
    if (settings.mode === 'ai' && gameState.moveHistory.length < 2) return;

    // In AI mode, undo both player and AI moves
    const movesToUndo = settings.mode === 'ai' ? 2 : 1;
    const newHistory = gameState.moveHistory.slice(0, -movesToUndo);

    const newBoard = createEmptyBoard(settings.boardSize);
    newHistory.forEach(({ index, player }) => {
      newBoard[index] = player;
    });

    setGameState({
      board: newBoard,
      currentPlayer: newHistory.length % 2 === 0 ? 'X' : 'O',
      status: 'in_progress',
      winResult: null,
      moveHistory: newHistory,
      isAiThinking: false,
      timeLeft: settings.turnTimeLimit,
    });
  }, [gameState.moveHistory, settings]);

  const updateSettings = useCallback((newSettings: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const changeBoardSize = useCallback(
    (size: BoardSize) => {
      setSettings((prev) => ({ ...prev, boardSize: size }));
      resetGame(size);
    },
    [resetGame]
  );

  return {
    gameState,
    settings,
    stats,
    handleMove,
    resetGame,
    undoMove,
    updateSettings,
    changeBoardSize,
  };
}
