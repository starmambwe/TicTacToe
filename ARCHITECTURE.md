# Architecture & Migration Plan: Modern React + TypeScript Web Game App

**Created:** 2026-08-31  
**Status:** Implementation Phase

## Context & Objectives

The current repository is a minimal vanilla JavaScript Tic Tac Toe prototype with:
- Broken key listeners and inactive Reset button.
- UTF-16LE encoded CSS file causing rendering issues.
- Lack of modern build tools, test suites, modular architecture, and persistent state.
- No AI opponent, difficulty selection, game variants, or score tracking.

**Goal:** Transform the repository into a production-grade, highly engaging, fully accessible (WCAG 2.1 AA) web game application built with **React 19, TypeScript, Vite, Tailwind CSS, and Vitest**.

---

## 1. Feature Specifications

### 🎮 Game Modes & Variants
- **Game Modes**:
  - *Single Player vs AI*: Easy (Random/Casual), Medium (Strategic/Heuristic), Hard (Unbeatable Minimax with Alpha-Beta pruning).
  - *Local Multiplayer*: 2-player pass-and-play on the same device with player name customization.
  - *Timer / Blitz Mode (Optional toggle)*: Configurable turn countdown (e.g. 5s/10s per move) for rapid gameplay.
- **Board Variants**:
  - *Classic 3x3*: 3 in a row to win.
  - *Advanced 4x4*: 4 in a row to win (or custom 3-in-a-row option).
  - *Pro 5x5*: 4 or 5 in a row to win with optimized heuristic search for AI.
- **Gameplay Utilities**:
  - Undo move (Single player mode).
  - Instant Rematch & Board Reset.
  - Move history navigation.

### 📊 Score Tracking & Statistics
- Persistent scoreboard stored in `localStorage` across sessions.
- Win/Loss/Draw counter separated by Game Mode, Variant, and AI Difficulty.
- Current win streak and best win streak record.
- Match history timeline with timestamps, outcomes, and move counts.
- Clear/Reset Statistics feature with confirmation modal.

### 🔊 Interactive Audio & Visual Experience
- **Audio Synthesizer**: Zero-asset procedural Web Audio API (Place X, Place O, Win fanfare, Draw chime, Button clicks, Toggle sound on/off).
- **Themes**: System-aware Dark and Light modes with seamless transition.
- **Animations**: Confetti on victory, animated SVG markers for X and O, glowing strike-through win lines, smooth hover/focus transitions.

### ♿ Accessibility (WCAG 2.1 AA Standard)
- Full 2D grid arrow-key navigation (Up, Down, Left, Right, Home, End, Enter, Space).
- ARIA live regions (`aria-live="polite"` / `assertive`) for turn announcements, game outcome messages, and timer alerts.
- High contrast focus indicators meeting 3:1+ contrast criteria.
- Semantic HTML (`<main>`, `<header>`, `<dialog>`, `<button>`).

---

## 2. Technical Architecture & Project Structure

```
BasicWebGame/
├── index.html                   # HTML entry point with meta viewport & SEO
├── package.json                 # Vite, React, TypeScript, Tailwind, Lucide, Vitest
├── tsconfig.json                # Strict TypeScript configuration
├── tsconfig.node.json           # Node configuration for Vite
├── vite.config.ts               # Vite configuration with Vitest setup
├── tailwind.config.js           # Theme and styling configuration
├── postcss.config.js            # PostCSS for Tailwind
├── src/
│   ├── main.tsx                 # React DOM root entry
│   ├── App.tsx                  # Root application layout & state orchestrator
│   ├── index.css                # Global Tailwind directives & custom game styles
│   ├── types/
│   │   └── game.ts              # GameMode, BoardSize, Difficulty, Player, GameStats, etc.
│   ├── logic/
│   │   ├── gameEngine.ts        # Pure domain functions (win condition check, board evaluation)
│   │   ├── aiEngine.ts          # Minimax algorithm, alpha-beta pruning, depth limits, heuristics
│   │   ├── soundEngine.ts       # Web Audio API sound generator (no external audio assets required)
│   │   └── storage.ts           # LocalStorage wrapper for stats, preferences, and state
│   ├── hooks/
│   │   ├── useGame.ts           # Game state management (turn loop, AI triggering, timer)
│   │   ├── useAudio.ts          # Audio effect trigger hooks
│   │   └── useTheme.ts          # Dark/light theme state & toggle
│   ├── components/
│   │   ├── Header.tsx           # Title, theme switcher, sound toggle, stats button
│   │   ├── Board.tsx            # Interactive grid with arrow-key keyboard navigation
│   │   ├── Cell.tsx             # Grid cell with animated SVG X/O icons and win highlights
│   │   ├── GameControls.tsx     # Mode selector, board size tabs, AI difficulty picker
│   │   ├── ScoreBoard.tsx       # Player badges, active turn indicator, current scores & streak
│   │   ├── WinModal.tsx         # Victory/Draw dialog, rematch button, confetti launcher
│   │   ├── StatsModal.tsx       # Comprehensive match history and performance analytics
│   │   └── Confetti.tsx         # Lightweight canvas confetti component
│   └── tests/
│       ├── gameEngine.test.ts   # Unit tests for 3x3, 4x4, 5x5 win & draw conditions
│       ├── aiEngine.test.ts     # Unit tests for AI blocking, winning, and minimax decisions
│       └── storage.test.ts      # Unit tests for stats persistence
```

---

## 3. Detailed Implementation Steps

### Step 1: Project Tooling & Dependencies Setup
1. Update `package.json` with dependencies:
   - `react`, `react-dom`
   - `lucide-react` (clean accessible icons)
   - `canvas-confetti` (and `@types/canvas-confetti`)
   - Dev dependencies: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `tailwindcss`, `postcss`, `autoprefixer`, `vitest`, `eslint`.
2. Configure `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, and `postcss.config.js`.
3. Install dependencies via `npm install`.

### Step 2: Pure Domain Logic & Test Suite
1. Create `src/types/game.ts` with all core TypeScript types:
   - `Player = 'X' | 'O'`
   - `CellValue = Player | null`
   - `BoardSize = 3 | 4 | 5`
   - `GameMode = 'ai' | 'local'`
   - `AIDifficulty = 'easy' | 'medium' | 'hard'`
   - `GameStatus = 'in_progress' | 'won' | 'draw'`
   - `WinResult = { winner: Player; winningLine: number[] } | null`
   - `GameStats`, `MatchRecord`, etc.
2. Implement `src/logic/gameEngine.ts`:
   - `generateWinPatterns(size: BoardSize, connectCount: number): number[][]`
   - `checkWin(board: CellValue[], size: BoardSize, connectCount: number): WinResult`
   - `isBoardFull(board: CellValue[]): boolean`
3. Implement `src/logic/aiEngine.ts`:
   - `getBestMove(board: CellValue[], size: BoardSize, difficulty: AIDifficulty, aiPlayer: Player)`
   - Full Minimax with Alpha-Beta pruning for 3x3.
   - Depth-limited evaluation with line-weight heuristic for 4x4 and 5x5.
   - Random/flawed move selector for Easy, hybrid shallow search for Medium.
4. Implement `src/logic/soundEngine.ts`:
   - Synthesized Web Audio API sound effects (click, placeX, placeO, win, draw, reset).
5. Implement `src/logic/storage.ts`:
   - Safe `localStorage` reader and writer for game statistics and theme preferences with schema versioning.
6. Write test suites (`src/tests/gameEngine.test.ts`, `src/tests/aiEngine.test.ts`) and run `npx vitest run` to verify 100% passing tests.

### Step 3: State Management & Custom Hooks
1. Create `src/hooks/useTheme.ts`:
   - Detects system preference (`prefers-color-scheme: dark`), persists user choice in `localStorage`, toggles class `dark` on `document.documentElement`.
2. Create `src/hooks/useAudio.ts`:
   - Manages audio mute state and exposes triggers for game events.
3. Create `src/hooks/useGame.ts`:
   - Coordinates board state, active player, game status, winning line indices, move history for Undo, move timer, and triggers AI turns with natural short latency (300ms).

### Step 4: UI Components & Full Accessibility
1. **`src/components/Cell.tsx`**:
   - Semantic `<button>` with `role="gridcell"` or standard button semantics.
   - Dynamic `aria-label` ("Cell 1, empty" / "Cell 1, Player X").
   - Animated SVG icon for X and O with distinct colors (X: Blue/Cyan, O: Rose/Amber).
   - Highlight animation when part of a `winningLine`.
2. **`src/components/Board.tsx`**:
   - Grid layout adapted for 3x3, 4x4, and 5x5 dynamically (`grid-cols-3`, `grid-cols-4`, `grid-cols-5`).
   - WAI-ARIA 2D Keyboard Navigation: Arrow keys navigate between cells, Enter/Space places piece.
   - Visual strike-through or cell glow effects.
3. **`src/components/ScoreBoard.tsx`**:
   - Active turn banner, Player vs Player / Player vs AI score tiles, win streak indicator.
4. **`src/components/GameControls.tsx`**:
   - Dropdowns/Segmented controls for Game Mode, Board Size, and Difficulty.
   - Reset Game button, Undo Move button, and Timer toggle.
5. **`src/components/WinModal.tsx` & `src/components/StatsModal.tsx`**:
   - Accessible modal dialogs with focus trapping and ESC key dismissal.
   - Confetti burst on human victory.
   - Match history table and statistical win rate charts.

### Step 5: Verification & Quality Assurance
1. **Unit & Integration Tests**: Run `npm test` with Vitest to ensure all game logic, AI moves, and edge cases pass.
2. **Type Checking & Linting**: Run `npx tsc --noEmit` and `npm run lint`.
3. **Production Build**: Run `npm run build` to verify clean bundling into `dist/`.
4. **Manual & Accessibility Testing**:
   - Keyboard only walkthrough (Tab, Arrows, Enter, Space, Esc).
   - Screen reader ARIA live region checks.
   - Mobile responsive layout checks across breakpoints (320px to 1440px+).

---

## 4. Verification Plan
- `npm test`: Run full Vitest suite testing win detection, AI decisions, and storage.
- `npm run build`: Verify clean TypeScript compilation and Vite production bundle.
- `npm run dev`: Launch development server and manually test all features.
- Accessibility verification: Test grid keyboard navigation, focus indicators, and screen reader announcements.
