import { AIDifficulty, BoardSize, CellValue, Player } from '../types/game';
import {
  checkWin,
  getAvailableMoves,
  getNextPlayer,
  makeMove,
  getCachedWinPatterns,
} from './gameEngine';

/**
 * Evaluates board position for AI heuristics on larger boards (4x4, 5x5).
 * Returns a score from the perspective of the given player.
 */
function evaluateBoard(board: CellValue[], size: BoardSize, player: Player): number {
  const winResult = checkWin(board, size);
  if (winResult) {
    return winResult.winner === player ? 10000 : -10000;
  }

  const opponent = getNextPlayer(player);
  const patterns = getCachedWinPatterns(size);
  let score = 0;

  for (const pattern of patterns) {
    let playerCount = 0;
    let opponentCount = 0;

    for (const idx of pattern) {
      const cell = board[idx];
      if (cell === player) playerCount++;
      else if (cell === opponent) opponentCount++;
    }

    if (playerCount > 0 && opponentCount === 0) {
      score += Math.pow(10, playerCount);
    } else if (opponentCount > 0 && playerCount === 0) {
      score -= Math.pow(10, opponentCount);
    }
  }

  return score;
}

/**
 * Returns prioritized moves (neighboring occupied cells first) to maximize alpha-beta pruning.
 */
function getPrioritizedMoves(board: CellValue[], size: BoardSize): number[] {
  const available = getAvailableMoves(board);
  if (available.length <= 1) return available;

  const hasAnyPiece = board.some((cell) => cell !== null);
  if (!hasAnyPiece) {
    // Return center-most cells first
    const center = Math.floor(size / 2) * size + Math.floor(size / 2);
    return [center, ...available.filter((idx) => idx !== center)];
  }

  // Score cells by proximity to occupied cells
  const scoredMoves = available.map((idx) => {
    const row = Math.floor(idx / size);
    const col = idx % size;
    let proximityScore = 0;

    for (let r = Math.max(0, row - 1); r <= Math.min(size - 1, row + 1); r++) {
      for (let c = Math.max(0, col - 1); c <= Math.min(size - 1, col + 1); c++) {
        if (board[r * size + c] !== null) {
          proximityScore++;
        }
      }
    }
    return { idx, proximityScore };
  });

  scoredMoves.sort((a, b) => b.proximityScore - a.proximityScore);
  return scoredMoves.map((m) => m.idx);
}

/**
 * Minimax algorithm with alpha-beta pruning.
 */
function minimax(
  board: CellValue[],
  size: BoardSize,
  depth: number,
  isMaximizing: boolean,
  alpha: number,
  beta: number,
  aiPlayer: Player,
  maxDepth: number
): number {
  const humanPlayer = getNextPlayer(aiPlayer);
  const winResult = checkWin(board, size);

  if (winResult) {
    return winResult.winner === aiPlayer ? 10000 - depth : -10000 + depth;
  }

  const moves = getPrioritizedMoves(board, size);
  if (moves.length === 0) return 0; // Draw

  if (depth >= maxDepth) {
    return evaluateBoard(board, size, aiPlayer);
  }

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      const newBoard = makeMove(board, move, aiPlayer);
      const evalScore = minimax(newBoard, size, depth + 1, false, alpha, beta, aiPlayer, maxDepth);
      maxEval = Math.max(maxEval, evalScore);
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      const newBoard = makeMove(board, move, humanPlayer);
      const evalScore = minimax(newBoard, size, depth + 1, true, alpha, beta, aiPlayer, maxDepth);
      minEval = Math.min(minEval, evalScore);
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

/**
 * Easy AI: Makes random moves instantly.
 */
function getEasyMove(board: CellValue[]): number {
  const moves = getAvailableMoves(board);
  return moves[Math.floor(Math.random() * moves.length)];
}

/**
 * Medium AI: Checks for immediate wins/blocks, then uses shallow minimax with some randomness.
 */
function getMediumMove(board: CellValue[], size: BoardSize, aiPlayer: Player): number {
  const moves = getAvailableMoves(board);
  const humanPlayer = getNextPlayer(aiPlayer);

  // 1. Check for immediate winning move
  for (const move of moves) {
    const newBoard = makeMove(board, move, aiPlayer);
    if (checkWin(newBoard, size)) return move;
  }

  // 2. Check for immediate blocking move
  for (const move of moves) {
    const newBoard = makeMove(board, move, humanPlayer);
    if (checkWin(newBoard, size)) return move;
  }

  // 3. 25% chance of random move
  if (Math.random() < 0.25) {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  // 4. Shallow minimax search
  const maxDepth = size === 3 ? 3 : 2;
  const prioritized = getPrioritizedMoves(board, size);
  let bestScore = -Infinity;
  let bestMoves: number[] = [];

  for (const move of prioritized) {
    const newBoard = makeMove(board, move, aiPlayer);
    const score = minimax(newBoard, size, 0, false, -Infinity, Infinity, aiPlayer, maxDepth);

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

/**
 * Hard AI: Unbeatable Minimax on 3x3, deep heuristic search on 4x4/5x5.
 */
function getHardMove(board: CellValue[], size: BoardSize, aiPlayer: Player): number {
  const moves = getAvailableMoves(board);
  const humanPlayer = getNextPlayer(aiPlayer);

  // 1. Immediate win check
  for (const move of moves) {
    const newBoard = makeMove(board, move, aiPlayer);
    if (checkWin(newBoard, size)) return move;
  }

  // 2. Immediate block check
  for (const move of moves) {
    const newBoard = makeMove(board, move, humanPlayer);
    if (checkWin(newBoard, size)) return move;
  }

  // 3. Minimax with alpha-beta and prioritized moves
  let maxDepth: number;
  switch (size) {
    case 3:
      maxDepth = 9;
      break;
    case 4:
      maxDepth = 3;
      break;
    case 5:
      maxDepth = 2;
      break;
    default:
      maxDepth = 2;
  }

  const prioritized = getPrioritizedMoves(board, size);
  let bestScore = -Infinity;
  let bestMoves: number[] = [];

  for (const move of prioritized) {
    const newBoard = makeMove(board, move, aiPlayer);
    const score = minimax(newBoard, size, 0, false, -Infinity, Infinity, aiPlayer, maxDepth);

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }

  return bestMoves[0];
}

/**
 * Main AI move selector based on difficulty level.
 */
export function getBestMove(
  board: CellValue[],
  size: BoardSize,
  difficulty: AIDifficulty,
  aiPlayer: Player
): number {
  const moves = getAvailableMoves(board);

  if (moves.length === 0) {
    throw new Error('No available moves');
  }

  // Opening book for empty boards
  if (moves.length === size * size) {
    const center = Math.floor(size / 2) * size + Math.floor(size / 2);
    if (difficulty === 'hard') return center;
    if (difficulty === 'medium') return Math.random() > 0.5 ? center : moves[0];
    return moves[Math.floor(Math.random() * moves.length)];
  }

  switch (difficulty) {
    case 'easy':
      return getEasyMove(board);
    case 'medium':
      return getMediumMove(board, size, aiPlayer);
    case 'hard':
      return getHardMove(board, size, aiPlayer);
    default:
      return getEasyMove(board);
  }
}
