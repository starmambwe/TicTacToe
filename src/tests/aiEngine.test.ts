import { describe, it, expect } from 'vitest';
import { getBestMove } from '../logic/aiEngine';
import { CellValue } from '../types/game';

describe('AI Engine', () => {
  describe('Immediate Win Recognition', () => {
    it('Hard AI takes the immediate winning move on 3x3', () => {
      // Board with AI ('O') ready to win at index 2
      const board: CellValue[] = [
        'O', 'O', null,
        'X', 'X', null,
        null, null, null,
      ];
      const move = getBestMove(board, 3, 'hard', 'O');
      expect(move).toBe(2);
    });

    it('Hard AI takes diagonal winning move on 3x3', () => {
      const board: CellValue[] = [
        'O', 'X', null,
        'X', 'O', null,
        null, null, null,
      ];
      const move = getBestMove(board, 3, 'hard', 'O');
      expect(move).toBe(8);
    });
  });

  describe('Blocking Opponent Win', () => {
    it('Hard AI blocks human winning move on 3x3', () => {
      // Human ('X') has [0, 1] - AI ('O') must block at 2
      const board: CellValue[] = [
        'X', 'X', null,
        'O', null, null,
        null, null, null,
      ];
      const move = getBestMove(board, 3, 'hard', 'O');
      expect(move).toBe(2);
    });

    it('Hard AI blocks column threat', () => {
      const board: CellValue[] = [
        'X', 'O', null,
        'X', null, null,
        null, null, null,
      ];
      const move = getBestMove(board, 3, 'hard', 'O');
      expect(move).toBe(6);
    });
  });

  describe('Move Validity Across Difficulties', () => {
    it('Easy AI always returns a valid unoccupied cell', () => {
      const board: CellValue[] = [
        'X', 'O', 'X',
        'O', 'X', 'O',
        'O', 'X', null,
      ];
      const move = getBestMove(board, 3, 'easy', 'O');
      expect(move).toBe(8);
    });

    it('Medium AI returns a valid move on 4x4', () => {
      const board: CellValue[] = Array(16).fill(null);
      board[0] = 'X';
      const move = getBestMove(board, 4, 'medium', 'O');
      expect(move).toBeGreaterThanOrEqual(0);
      expect(move).toBeLessThan(16);
      expect(board[move]).toBeNull();
    });

    it('Hard AI returns a valid move on 5x5', () => {
      const board: CellValue[] = Array(25).fill(null);
      board[12] = 'X'; // Center
      const move = getBestMove(board, 5, 'hard', 'O');
      expect(move).toBeGreaterThanOrEqual(0);
      expect(move).toBeLessThan(25);
      expect(board[move]).toBeNull();
    });
  });
});
