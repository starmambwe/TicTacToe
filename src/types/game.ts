export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type BoardSize = 3 | 4 | 5;
export type GameMode = 'ai' | 'local';
export type AIDifficulty = 'easy' | 'medium' | 'hard';
export type GameStatus = 'in_progress' | 'won' | 'draw';

export interface WinResult {
  winner: Player;
  winningLine: number[];
}

export interface GameSettings {
  mode: GameMode;
  boardSize: BoardSize;
  aiDifficulty: AIDifficulty;
  soundEnabled: boolean;
  timerEnabled: boolean;
  turnTimeLimit: number; // in seconds
  player1Name: string;
  player2Name: string;
  humanPlayerPiece: Player; // 'X' or 'O' when playing vs AI
}

export interface MatchRecord {
  id: string;
  timestamp: number;
  mode: GameMode;
  boardSize: BoardSize;
  difficulty?: AIDifficulty;
  winner: Player | 'draw';
  totalMoves: number;
  player1: string;
  player2: string;
}

export interface GameStats {
  winsX: number;
  winsO: number;
  draws: number;
  currentStreak: {
    player: Player | null;
    count: number;
  };
  bestStreak: {
    player: Player | null;
    count: number;
  };
  matches: MatchRecord[];
}

export interface GameState {
  board: CellValue[];
  currentPlayer: Player;
  status: GameStatus;
  winResult: WinResult | null;
  moveHistory: { index: number; player: Player }[];
  isAiThinking: boolean;
  timeLeft: number;
}
