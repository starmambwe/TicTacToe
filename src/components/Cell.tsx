import { Player } from '../types/game';

interface CellProps {
  value: Player | null;
  onClick: () => void;
  isWinning: boolean;
  disabled: boolean;
  index: number;
}

export function Cell({ value, onClick, isWinning, disabled, index }: CellProps) {
  const getCellLabel = () => {
    const position = `Cell ${index + 1}`;
    if (!value) return `${position}, empty`;
    return `${position}, Player ${value}`;
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={getCellLabel()}
      className={`
        relative aspect-square w-full rounded-lg border-2
        transition-all duration-200 ease-out
        ${value === null ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600' : ''}
        ${value === 'X' ? 'bg-blue-50 dark:bg-blue-950 border-blue-400 dark:border-blue-600' : ''}
        ${value === 'O' ? 'bg-rose-50 dark:bg-rose-950 border-rose-400 dark:border-rose-600' : ''}
        ${isWinning && value === 'X' ? 'win-glow-x' : ''}
        ${isWinning && value === 'O' ? 'win-glow-o' : ''}
        ${!disabled && value === null ? 'hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-slate-500 cursor-pointer hover:scale-105' : ''}
        ${disabled || value !== null ? 'cursor-not-allowed' : ''}
        focus-visible:ring-4 focus-visible:ring-blue-500/60 dark:focus-visible:ring-blue-400/60
      `}
    >
      {value && (
        <div className="absolute inset-0 flex items-center justify-center animate-pop-in">
          {value === 'X' ? (
            <svg
              viewBox="0 0 100 100"
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
              aria-hidden="true"
            >
              <line
                x1="20"
                y1="20"
                x2="80"
                y2="80"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                className="text-blue-600 dark:text-blue-400"
              />
              <line
                x1="80"
                y1="20"
                x2="20"
                y2="80"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                className="text-blue-600 dark:text-blue-400"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 100 100"
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                className="text-rose-600 dark:text-rose-400"
              />
            </svg>
          )}
        </div>
      )}
    </button>
  );
}
