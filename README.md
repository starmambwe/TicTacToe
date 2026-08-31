# 🎮 Tic Tac Toe - Ultimate Web Game

A modern, production-grade, and fully accessible (WCAG 2.1 AA) Tic Tac Toe web game built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Vitest**.

---

## ✨ Features

- **🕹️ Multiple Game Modes**:
  - **Single Player vs AI**: Play against an AI opponent with 3 difficulty levels:
    - *Easy*: Casual play with randomized moves.
    - *Medium*: Balanced play with tactical win/block awareness and shallow search.
    - *Hard*: Unbeatable Minimax algorithm with alpha-beta pruning on 3x3, and advanced heuristic evaluation on larger boards.
  - **Local 2-Player**: Pass-and-play on the same device.
- **📐 Board Variants**:
  - **3x3 (Classic)**: 3 in a row to win.
  - **4x4 (Advanced)**: 4 in a row to win.
  - **5x5 (Pro)**: 4 in a row (strategic Gomoku style).
- **📊 Comprehensive Stats & Persistence**:
  - Scores saved automatically to `localStorage`.
  - Win rate tracking, win streaks, and recent match history timeline.
  - Reset stats option with confirmation.
- **🔊 Procedural Web Audio API Sound Effects**:
  - Zero external sound asset dependencies.
  - Dynamic tones for X, O, win fanfare, draw chime, and resets.
  - Mute / Unmute sound toggle.
- **🎨 Theme & Visuals**:
  - System-aware Dark & Light mode toggle.
  - Confetti burst celebration on victory.
  - Animated SVG markers and glowing win lines.
- **♿ Full Accessibility (WCAG 2.1 AA Compliant)**:
  - 2D Keyboard Navigation across grid cells using Arrow keys, Home, End, Enter, Space.
  - ARIA live announcements for turn changes and match results for screen readers.
  - High-contrast visual focus indicators.

---

## 🔧 Recent Fixes & Improvements

### Board Size Switching (Fixed)
Previously, switching board sizes required a page reload. Now board size changes are instant and synchronous.
- **Root cause**: Stale closure in `changeBoardSize` passing old `settings.boardSize` to `resetGame()`
- **Solution**: `resetGame` now accepts optional `newSize` parameter, bypassing stale state

### AI Move Engine (Fixed)
The AI now correctly plays its move after the human's turn across all difficulty levels.
- **Root cause**: React StrictMode's double-mount behavior canceled the AI timeout, then the `isAiThinking` state guard blocked the second mount from re-scheduling
- **Solution**: Replaced state-based guard with ref-based guard (`aiScheduledRef`) that persists across StrictMode's unmount/remount cycle
- **Response times**: Easy ~60ms, Medium ~350ms, Hard ~800ms (difficulty-scaled delays)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Running Tests
```bash
npm test
```

### Production Build
```bash
npm run build
npm run preview
```

---

## ⌨️ Keyboard Shortcuts & Accessibility Controls

| Key / Action | Description |
|---|---|
| **Arrow Keys** (↑, ↓, ←, →) | Navigate between board grid cells |
| **Home / End** | Jump to top-left (first) or bottom-right (last) cell |
| **Enter / Space** | Place marker in the currently focused cell |
| **Tab / Shift+Tab** | Navigate interactive controls and dialogs |

---

## 🧪 Testing

The test suite covers:
- **Game Engine**: Win condition detection for 3x3, 4x4, 5x5, draw conditions, and move validation.
- **AI Engine**: Minimax immediate wins, opponent blocking, and valid move generation across difficulties.
- **Storage**: Score persistence, win streak calculations, and match history.

Run tests:
```bash
npm test
```
