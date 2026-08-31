import { Moon, Sun, Volume2, VolumeX, BarChart3, Monitor } from 'lucide-react';

interface HeaderProps {
  theme: 'dark' | 'light' | 'system';
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStats: () => void;
}

export function Header({ theme, onToggleTheme, soundEnabled, onToggleSound, onOpenStats }: HeaderProps) {
  const handleThemeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('[Header] Theme button clicked, current theme:', theme);
    onToggleTheme();
  };

  const getThemeIcon = () => {
    // Show current theme state with distinct icons
    if (theme === 'dark') return <Moon className="w-5 h-5" />;
    if (theme === 'light') return <Sun className="w-5 h-5" />;
    // System mode - show monitor icon (follows OS preference)
    return <Monitor className="w-5 h-5" />;
  };

  const getThemeLabel = () => {
    if (theme === 'dark') return 'Dark mode (click for Light)';
    if (theme === 'light') return 'Light mode (click for System)';
    return 'System mode (click for Dark)';
  };

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-rose-600 bg-clip-text text-transparent">
          Tic Tac Toe
        </h1>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenStats}
            aria-label="View Statistics"
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <BarChart3 className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={handleThemeClick}
            aria-label={getThemeLabel()}
            title={getThemeLabel()}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {getThemeIcon()}
          </button>
        </div>
      </div>
    </header>
  );
}
