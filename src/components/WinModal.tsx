import { useEffect, useRef } from 'react';
import { GameStatus, WinResult } from '../types/game';
import { RotateCcw, Trophy, Frown, Equal } from 'lucide-react';
import { fireWinConfetti } from './Confetti';

interface WinModalProps {
  status: GameStatus;
  winResult: WinResult | null;
  player1Name: string;
  player2Name: string;
  mode: 'ai' | 'local';
  onPlayAgain: () => void;
}

export function WinModal({
  status,
  winResult,
  player1Name,
  player2Name,
  mode,
  onPlayAgain,
}: WinModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (status === 'won') {
      fireWinConfetti();
    }
    // Auto-focus the play again button for accessibility
    setTimeout(() => {
      buttonRef.current?.focus();
    }, 100);
  }, [status]);

  if (status === 'in_progress') return null;

  const isWin = status === 'won';
  const winner = winResult?.winner;
  const isHumanWinner = mode === 'local' || winner === 'X';

  const getTitle = () => {
    if (!isWin) return "It's a Draw!";
    if (mode === 'ai') {
      return winner === 'X' ? '🎉 You Won!' : '🤖 AI Won!';
    }
    return `🎉 ${winner === 'X' ? player1Name : player2Name} Won!`;
  };

  const getSubtitle = () => {
    if (!isWin) return 'Well played by both sides. Ready for a rematch?';
    if (mode === 'ai') {
      return winner === 'X'
        ? 'Outstanding strategy! You defeated the computer.'
        : 'Better luck next time! Keep practicing.';
    }
    return `Congratulations! Player ${winner} claims victory.`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-sm bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-2xl text-center animate-slide-in"
      >
        {/* Icon Header */}
        <div className="flex justify-center mb-4">
          {isWin ? (
            isHumanWinner ? (
              <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center">
                <Trophy className="w-8 h-8" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center">
                <Frown className="w-8 h-8" />
              </div>
            )
          ) : (
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 flex items-center justify-center">
              <Equal className="w-8 h-8" />
            </div>
          )}
        </div>

        {/* Title & Subtitle */}
        <h2 id="win-modal-title" className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
          {getTitle()}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          {getSubtitle()}
        </p>

        {/* Action Button */}
        <button
          ref={buttonRef}
          type="button"
          onClick={onPlayAgain}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </button>
      </div>
    </div>
  );
}
