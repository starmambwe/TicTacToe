import { GameSettings, GameStats, MatchRecord } from '../types/game';

const STATS_KEY = 'TTT_STATS_V1';
const SETTINGS_KEY = 'TTT_SETTINGS_V1';
const THEME_KEY = 'TTT_THEME_V1';

export const DEFAULT_SETTINGS: GameSettings = {
  mode: 'ai',
  boardSize: 3,
  aiDifficulty: 'medium',
  soundEnabled: true,
  timerEnabled: false,
  turnTimeLimit: 10,
  player1Name: 'Player 1',
  player2Name: 'Player 2',
  humanPlayerPiece: 'X',
};

export const DEFAULT_STATS: GameStats = {
  winsX: 0,
  winsO: 0,
  draws: 0,
  currentStreak: { player: null, count: 0 },
  bestStreak: { player: null, count: 0 },
  matches: [],
};

/**
 * Loads game statistics from localStorage.
 */
export function loadStats(): GameStats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATS,
      ...parsed,
      matches: Array.isArray(parsed.matches) ? parsed.matches : [],
    };
  } catch (e) {
    console.error('Failed to load stats from localStorage:', e);
    return DEFAULT_STATS;
  }
}

/**
 * Saves game statistics to localStorage.
 */
export function saveStats(stats: GameStats): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats to localStorage:', e);
  }
}

/**
 * Updates stats with a new match outcome.
 */
export function recordMatch(match: Omit<MatchRecord, 'id' | 'timestamp'>): GameStats {
  const currentStats = loadStats();
  const newMatch: MatchRecord = {
    ...match,
    id: `m_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: Date.now(),
  };

  let newWinsX = currentStats.winsX;
  let newWinsO = currentStats.winsO;
  let newDraws = currentStats.draws;
  let newCurrentStreak = { ...currentStats.currentStreak };
  let newBestStreak = { ...currentStats.bestStreak };

  if (match.winner === 'X') {
    newWinsX++;
    if (newCurrentStreak.player === 'X') {
      newCurrentStreak.count++;
    } else {
      newCurrentStreak = { player: 'X', count: 1 };
    }
  } else if (match.winner === 'O') {
    newWinsO++;
    if (newCurrentStreak.player === 'O') {
      newCurrentStreak.count++;
    } else {
      newCurrentStreak = { player: 'O', count: 1 };
    }
  } else {
    newDraws++;
    newCurrentStreak = { player: null, count: 0 };
  }

  // Update best streak
  if (newCurrentStreak.player && newCurrentStreak.count > newBestStreak.count) {
    newBestStreak = { ...newCurrentStreak };
  }

  // Keep last 50 matches
  const updatedMatches = [newMatch, ...currentStats.matches].slice(0, 50);

  const updatedStats: GameStats = {
    winsX: newWinsX,
    winsO: newWinsO,
    draws: newDraws,
    currentStreak: newCurrentStreak,
    bestStreak: newBestStreak,
    matches: updatedMatches,
  };

  saveStats(updatedStats);
  return updatedStats;
}

/**
 * Clears all match history and stats.
 */
export function resetStats(): GameStats {
  saveStats(DEFAULT_STATS);
  return DEFAULT_STATS;
}

/**
 * Loads user settings.
 */
export function loadSettings(): GameSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (e) {
    console.error('Failed to load settings from localStorage:', e);
    return DEFAULT_SETTINGS;
  }
}

/**
 * Saves user settings.
 */
export function saveSettings(settings: GameSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings to localStorage:', e);
  }
}

/**
 * Loads theme preference ('dark' | 'light' | 'system').
 */
export function loadThemePreference(): 'dark' | 'light' | 'system' {
  if (typeof window === 'undefined') return 'system';
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'dark' || raw === 'light' || raw === 'system') return raw;
    return 'system';
  } catch {
    return 'system';
  }
}

/**
 * Saves theme preference.
 */
export function saveThemePreference(theme: 'dark' | 'light' | 'system'): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}
