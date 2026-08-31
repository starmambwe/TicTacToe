import { RotateCcw, Undo2, Users, Bot } from 'lucide-react';
import { BoardSize, AIDifficulty, GameSettings } from '../types/game';

interface GameControlsProps {
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onChangeBoardSize: (size: BoardSize) => void;
  onReset: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export function GameControls({
  settings,
  onUpdateSettings,
  onChangeBoardSize,
  onReset,
  onUndo,
  canUndo,
}: GameControlsProps) {
  return (
    <div className="w-full max-w-md mx-auto px-4 space-y-4">
      {/* Game Mode & Board Size Controls */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        {/* Mode Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Game Mode
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdateSettings({ mode: 'ai' })}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                settings.mode === 'ai'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              <Bot className="w-4 h-4" />
              Vs AI
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ mode: 'local' })}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                settings.mode === 'local'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              <Users className="w-4 h-4" />
              2 Players
            </button>
          </div>
        </div>

        {/* AI Difficulty Selector (Conditional) */}
        {settings.mode === 'ai' && (
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              AI Difficulty
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['easy', 'medium', 'hard'] as AIDifficulty[]).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => onUpdateSettings({ aiDifficulty: diff })}
                  className={`py-1.5 px-2 rounded-lg font-medium text-xs capitalize transition-all ${
                    settings.aiDifficulty === diff
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Board Size Selector */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Board Size
          </label>
          <div className="grid grid-cols-3 gap-2">
            {([3, 4, 5] as BoardSize[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onChangeBoardSize(size)}
                className={`py-1.5 px-2 rounded-lg font-medium text-xs transition-all ${
                  settings.boardSize === size
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {size}x{size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons: Reset & Undo */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Undo move"
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm border transition-all ${
            canUndo
              ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm cursor-pointer'
              : 'bg-slate-100 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
          }`}
        >
          <Undo2 className="w-4 h-4" />
          Undo
        </button>

        <button
          type="button"
          onClick={onReset}
          aria-label="Reset game"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/60 shadow-sm transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>
    </div>
  );
}
