import { Player, GameStatus } from '../types/game';
import { Clock } from 'lucide-react';

interface ScoreBoardProps {
  currentPlayer: Player;
  status: GameStatus;
  player1Name: string;
  player2Name: string;
  winsX: number;
  winsO: number;
  draws: number;
  currentStreak: { player: Player | null; count: number };
  isAiThinking: boolean;
  timeLeft: number;
  timerEnabled: boolean;
}

export function ScoreBoard({
  currentPlayer,
  status,
  player1Name,
  player2Name,
  winsX,
  winsO,
  draws,
  currentStreak,
  isAiThinking,
  timeLeft,
  timerEnabled,
}: ScoreBoardProps) {
  return (
    <div className="w-full max-w-md mx-auto px-4">
      {/* Current Turn / Status */}
      <div className="text-center mb-4">
        {status === 'in_progress' ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span
              className={`w-3 h-3 rounded-full ${
                currentPlayer === 'X' ? 'bg-blue-500' : 'bg-rose-500'
              } ${isAiThinking ? 'animate-ping' : 'animate-pulse'}`}
            />
            <span className="font-semibold text-sm sm:text-base">
              {isAiThinking
                ? 'AI is calculating move'
                : `${currentPlayer === 'X' ? player1Name : player2Name}'s Turn (${currentPlayer})`}
              {isAiThinking && <span className="animate-pulse">...</span>}
            </span>
            {timerEnabled && !isAiThinking && (
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 ml-2">
                <Clock className="w-3 h-3" />
                {timeLeft}s
              </span>
            )}
          </div>
        ) : (
          <div className="inline-block px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold text-sm">
            {status === 'won' ? 'Game Over - Winner!' : 'Game Over - Draw!'}
          </div>
        )}
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-3 gap-3">
        {/* Player 1 (X) */}
        <div
          className={`p-3 rounded-lg text-center transition-all ${
            currentPlayer === 'X' && status === 'in_progress'
              ? 'bg-blue-50 dark:bg-blue-950 border-2 border-blue-400 dark:border-blue-600 shadow-md'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 truncate">
            {player1Name} (X)
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{winsX}</div>
        </div>

        {/* Ties */}
        <div className="p-3 rounded-lg text-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Ties</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{draws}</div>
        </div>

        {/* Player 2 (O) */}
        <div
          className={`p-3 rounded-lg text-center transition-all ${
            currentPlayer === 'O' && status === 'in_progress'
              ? 'bg-rose-50 dark:bg-rose-950 border-2 border-rose-400 dark:border-rose-600 shadow-md'
              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <div className="text-xs font-semibold text-rose-600 dark:text-rose-400 truncate">
            {player2Name} (O)
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{winsO}</div>
        </div>
      </div>

      {/* Win Streak Indicator */}
      {currentStreak.player && currentStreak.count > 1 && (
        <div className="mt-3 text-center">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            🔥 {currentStreak.player === 'X' ? player1Name : player2Name} is on a {currentStreak.count}-win streak!
          </span>
        </div>
      )}
    </div>
  );
}
