import { X, Trash2 } from 'lucide-react';
import { GameStats } from '../types/game';
import { resetStats } from '../logic/storage';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: GameStats;
  onStatsReset: (newStats: GameStats) => void;
}

export function StatsModal({ isOpen, onClose, stats, onStatsReset }: StatsModalProps) {
  if (!isOpen) return null;

  const handleResetStats = () => {
    if (window.confirm('Are you sure you want to reset all statistics? This cannot be undone.')) {
      const newStats = resetStats();
      onStatsReset(newStats);
    }
  };

  const totalGames = stats.winsX + stats.winsO + stats.draws;
  const winRate = totalGames > 0 ? ((stats.winsX / totalGames) * 100).toFixed(1) : '0.0';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stats-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl animate-slide-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 sm:p-6 flex items-center justify-between">
          <h2 id="stats-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            📊 Game Statistics
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close statistics"
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-blue-50 dark:bg-blue-950/40 rounded-lg p-4 text-center border border-blue-200 dark:border-blue-800">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.winsX}</div>
              <div className="text-xs font-semibold text-blue-700 dark:text-blue-500 mt-1">X Wins</div>
            </div>

            <div className="bg-rose-50 dark:bg-rose-950/40 rounded-lg p-4 text-center border border-rose-200 dark:border-rose-800">
              <div className="text-2xl sm:text-3xl font-bold text-rose-600 dark:text-rose-400">{stats.winsO}</div>
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-500 mt-1">O Wins</div>
            </div>

            <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-4 text-center border border-slate-200 dark:border-slate-600">
              <div className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-300">{stats.draws}</div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Draws</div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-950/40 rounded-lg p-4 text-center border border-amber-200 dark:border-amber-800">
              <div className="text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">{totalGames}</div>
              <div className="text-xs font-semibold text-amber-700 dark:text-amber-500 mt-1">Total Games</div>
            </div>
          </div>

          {/* Win Rate & Streak */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/40 dark:to-purple-950/40 rounded-lg p-4 border border-indigo-200 dark:border-indigo-800">
              <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-400 mb-1">Player X Win Rate</div>
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-300">{winRate}%</div>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 rounded-lg p-4 border border-amber-200 dark:border-amber-800">
              <div className="text-sm font-semibold text-amber-700 dark:text-amber-400 mb-1">Best Streak</div>
              <div className="text-3xl font-bold text-amber-600 dark:text-amber-300">
                {stats.bestStreak.count > 0
                  ? `${stats.bestStreak.player} × ${stats.bestStreak.count}`
                  : 'None'}
              </div>
            </div>
          </div>

          {/* Match History */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">Recent Matches</h3>
            {stats.matches.length === 0 ? (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                No matches played yet. Start a game to see your history!
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {stats.matches.map((match) => (
                  <div
                    key={match.id}
                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">
                          {match.winner === 'draw' ? '🤝 Draw' : `🏆 ${match.winner} Won`}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {match.boardSize}x{match.boardSize}
                        </span>
                        {match.difficulty && (
                          <span className="text-xs px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded capitalize">
                            {match.difficulty}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {new Date(match.timestamp).toLocaleString()} • {match.totalMoves} moves
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reset Stats Button */}
          <button
            type="button"
            onClick={handleResetStats}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Reset All Statistics
          </button>
        </div>
      </div>
    </div>
  );
}
