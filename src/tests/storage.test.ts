import { describe, it, expect, beforeEach } from 'vitest';
import { recordMatch, resetStats } from '../logic/storage';

describe('Storage & Statistics', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('resets stats to default values', () => {
    const stats = resetStats();
    expect(stats.winsX).toBe(0);
    expect(stats.winsO).toBe(0);
    expect(stats.draws).toBe(0);
    expect(stats.matches).toHaveLength(0);
  });

  it('records a win for Player X and updates streak', () => {
    const updated = recordMatch({
      mode: 'ai',
      boardSize: 3,
      winner: 'X',
      totalMoves: 5,
      player1: 'Human',
      player2: 'AI',
    });

    expect(updated.winsX).toBe(1);
    expect(updated.winsO).toBe(0);
    expect(updated.currentStreak).toEqual({ player: 'X', count: 1 });
    expect(updated.bestStreak).toEqual({ player: 'X', count: 1 });
    expect(updated.matches).toHaveLength(1);
  });

  it('increments streak on consecutive wins', () => {
    recordMatch({
      mode: 'local',
      boardSize: 3,
      winner: 'X',
      totalMoves: 7,
      player1: 'Alice',
      player2: 'Bob',
    });

    const secondWin = recordMatch({
      mode: 'local',
      boardSize: 3,
      winner: 'X',
      totalMoves: 5,
      player1: 'Alice',
      player2: 'Bob',
    });

    expect(secondWin.winsX).toBe(2);
    expect(secondWin.currentStreak).toEqual({ player: 'X', count: 2 });
    expect(secondWin.bestStreak).toEqual({ player: 'X', count: 2 });
  });

  it('resets current streak on draw without wiping best streak', () => {
    recordMatch({ mode: 'ai', boardSize: 3, winner: 'O', totalMoves: 6, player1: 'Human', player2: 'AI' });
    recordMatch({ mode: 'ai', boardSize: 3, winner: 'O', totalMoves: 6, player1: 'Human', player2: 'AI' });

    const drawStats = recordMatch({
      mode: 'ai',
      boardSize: 3,
      winner: 'draw',
      totalMoves: 9,
      player1: 'Human',
      player2: 'AI',
    });

    expect(drawStats.winsO).toBe(2);
    expect(drawStats.draws).toBe(1);
    expect(drawStats.currentStreak).toEqual({ player: null, count: 0 });
    expect(drawStats.bestStreak).toEqual({ player: 'O', count: 2 });
  });
});
