import { describe, it, expect } from 'vitest';
import {
  createEmptyBoard,
  checkWin,
  isBoardFull,
  isValidMove,
  makeMove,
  getAvailableMoves,
  getNextPlayer,
  getConnectTarget,
} from '../logic/gameEngine';
import { CellValue } from '../types/game';

describe('Game Engine', () => {
  describe('createEmptyBoard', () => {
    it('creates a 3x3 board with 9 null values', () => {
      const board = createEmptyBoard(3);
      expect(board).toHaveLength(9);
      expect(board.every((cell) => cell === null)).toBe(true);
    });

    it('creates a 4x4 board with 16 null values', () => {
      const board = createEmptyBoard(4);
      expect(board).toHaveLength(16);
    });

    it('creates a 5x5 board with 25 null values', () => {
      const board = createEmptyBoard(5);
      expect(board).toHaveLength(25);
    });
  });

  describe('getConnectTarget', () => {
    it('returns correct win targets for different board sizes', () => {
      expect(getConnectTarget(3)).toBe(3);
      expect(getConnectTarget(4)).toBe(4);
      expect(getConnectTarget(5)).toBe(4);
    });
  });

  describe('checkWin (3x3)', () => {
    it('detects horizontal row win', () => {
      const board: CellValue[] = [
        'X', 'X', 'X',
        null, 'O', null,
        'O', null, null,
      ];
      const result = checkWin(board, 3);
      expect(result).not.toBeNull();
      expect(result?.winner).toBe('X');
      expect(result?.winningLine).toEqual([0, 1, 2]);
    });

    it('detects vertical column win', () => {
      const board: CellValue[] = [
        'O', 'X', null,
        'O', 'X', null,
        'O', null, 'X',
      ];
      const result = checkWin(board, 3);
      expect(result).not.toBeNull();
      expect(result?.winner).toBe('O');
      expect(result?.winningLine).toEqual([0, 3, 6]);
    });

    it('detects diagonal win', () => {
      const board: CellValue[] = [
        'X', 'O', null,
        'O', 'X', null,
        null, null, 'X',
      ];
      const result = checkWin(board, 3);
      expect(result).not.toBeNull();
      expect(result?.winner).toBe('X');
      expect(result?.winningLine).toEqual([0, 4, 8]);
    });

    it('detects anti-diagonal win', () => {
      const board: CellValue[] = [
        null, 'O', 'X',
        null, 'X', 'O',
        'X', null, null,
      ];
      const result = checkWin(board, 3);
      expect(result).not.toBeNull();
      expect(result?.winner).toBe('X');
      expect(result?.winningLine).toEqual([2, 4, 6]);
    });

    it('returns null when there is no winner', () => {
      const board: CellValue[] = [
        'X', 'O', 'X',
        'X', 'O', 'O',
        'O', 'X', 'X',
      ];
      const result = checkWin(board, 3);
      expect(result).toBeNull();
    });
  });

  describe('checkWin (4x4 & 5x5)', () => {
    it('detects 4-in-a-row on 4x4', () => {
      const board: CellValue[] = [
        'X', 'X', 'X', 'X',
        'O', 'O', null, null,
        null, null, 'O', null,
        null, null, null, null,
      ];
      const result = checkWin(board, 4);
      expect(result).not.toBeNull();
      expect(result?.winner).toBe('X');
      expect(result?.winningLine).toEqual([0, 1, 2, 3]);
    });

    it('detects 4-in-a-row on 5x5 diagonally', () => {
      const board: CellValue[] = createEmptyBoard(5);
      board[0] = 'O';
      board[6] = 'O';
      board[12] = 'O';
      board[18] = 'O';

      const result = checkWin(board, 5);
      expect(result).not.toBeNull();
      expect(result?.winner).toBe('O');
      expect(result?.winningLine).toEqual([0, 6, 12, 18]);
    });
  });

  describe('isBoardFull', () => {
    it('returns false for partially filled board', () => {
      const board: CellValue[] = ['X', 'O', null, null, null, null, null, null, null];
      expect(isBoardFull(board)).toBe(false);
    });

    it('returns true for completely filled board', () => {
      const board: CellValue[] = ['X', 'O', 'X', 'O', 'X', 'O', 'X', 'O', 'X'];
      expect(isBoardFull(board)).toBe(true);
    });
  });

  describe('isValidMove & makeMove', () => {
    it('validates moves correctly', () => {
      const board: CellValue[] = ['X', null, null, null, null, null, null, null, null];
      expect(isValidMove(board, 0)).toBe(false); // Already occupied
      expect(isValidMove(board, 1)).toBe(true);  // Empty
      expect(isValidMove(board, 9)).toBe(false); // Out of bounds
    });

    it('makes move without mutating original board', () => {
      const board: CellValue[] = createEmptyBoard(3);
      const newBoard = makeMove(board, 4, 'X');
      expect(board[4]).toBeNull();
      expect(newBoard[4]).toBe('X');
    });
  });

  describe('getAvailableMoves & getNextPlayer', () => {
    it('returns all empty indices', () => {
      const board: CellValue[] = ['X', null, 'O', null, 'X', null, null, null, null];
      expect(getAvailableMoves(board)).toEqual([1, 3, 5, 6, 7, 8]);
    });

    it('toggles player correctly', () => {
      expect(getNextPlayer('X')).toBe('O');
      expect(getNextPlayer('O')).toBe('X');
    });
  });
});
