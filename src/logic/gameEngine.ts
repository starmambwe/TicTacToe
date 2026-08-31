import { BoardSize, CellValue, Player, WinResult } from '../types/game';

/**
 * Returns how many marks in a row are needed to win for a given board size.
 * - 3x3: 3 in a row
 * - 4x4: 4 in a row
 * - 5x5: 4 in a row (strategic Gomoku style)
 */
export function getConnectTarget(size: BoardSize): number {
  switch (size) {
    case 3:
      return 3;
    case 4:
      return 4;
    case 5:
      return 4;
    default:
      return 3;
  }
}

/**
 * Generates all winning combinations (lines of indices) for a given board size.
 */
export function generateWinPatterns(size: BoardSize, connectTarget: number = getConnectTarget(size)): number[][] {
  const patterns: number[][] = [];

  // 1. Horizontal rows
  for (let row = 0; row < size; row++) {
    for (let col = 0; col <= size - connectTarget; col++) {
      const line: number[] = [];
      for (let i = 0; i < connectTarget; i++) {
        line.push(row * size + (col + i));
      }
      patterns.push(line);
    }
  }

  // 2. Vertical columns
  for (let col = 0; col < size; col++) {
    for (let row = 0; row <= size - connectTarget; row++) {
      const line: number[] = [];
      for (let i = 0; i < connectTarget; i++) {
        line.push((row + i) * size + col);
      }
      patterns.push(line);
    }
  }

  // 3. Diagonal (top-left to bottom-right)
  for (let row = 0; row <= size - connectTarget; row++) {
    for (let col = 0; col <= size - connectTarget; col++) {
      const line: number[] = [];
      for (let i = 0; i < connectTarget; i++) {
        line.push((row + i) * size + (col + i));
      }
      patterns.push(line);
    }
  }

  // 4. Anti-diagonal (top-right to bottom-left)
  for (let row = 0; row <= size - connectTarget; row++) {
    for (let col = connectTarget - 1; col < size; col++) {
      const line: number[] = [];
      for (let i = 0; i < connectTarget; i++) {
        line.push((row + i) * size + (col - i));
      }
      patterns.push(line);
    }
  }

  return patterns;
}

// Pre-computed pattern cache for performance
const patternCache = new Map<BoardSize, number[][]>();

export function getCachedWinPatterns(size: BoardSize): number[][] {
  if (!patternCache.has(size)) {
    patternCache.set(size, generateWinPatterns(size));
  }
  return patternCache.get(size)!;
}

/**
 * Creates an empty board of the given size.
 */
export function createEmptyBoard(size: BoardSize): CellValue[] {
  return Array(size * size).fill(null);
}

/**
 * Checks whether the current board state contains a winner.
 */
export function checkWin(board: CellValue[], size: BoardSize): WinResult | null {
  const patterns = getCachedWinPatterns(size);

  for (const pattern of patterns) {
    const first = board[pattern[0]];
    if (!first) continue;

    let isWin = true;
    for (let i = 1; i < pattern.length; i++) {
      if (board[pattern[i]] !== first) {
        isWin = false;
        break;
      }
    }

    if (isWin) {
      return {
        winner: first,
        winningLine: pattern,
      };
    }
  }

  return null;
}

/**
 * Checks if the board has no empty cells remaining.
 */
export function isBoardFull(board: CellValue[]): boolean {
  return board.every((cell) => cell !== null);
}

/**
 * Returns an array of indices of all unoccupied cells.
 */
export function getAvailableMoves(board: CellValue[]): number[] {
  const moves: number[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

/**
 * Gets the other player.
 */
export function getNextPlayer(current: Player): Player {
  return current === 'X' ? 'O' : 'X';
}

/**
 * Validates whether a move can be placed at a specific index.
 */
export function isValidMove(board: CellValue[], index: number): boolean {
  return index >= 0 && index < board.length && board[index] === null;
}

/**
 * Creates a new board array with the move applied.
 */
export function makeMove(board: CellValue[], index: number, player: Player): CellValue[] {
  const newBoard = [...board];
  newBoard[index] = player;
  return newBoard;
}
