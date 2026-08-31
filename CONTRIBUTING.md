# Contributing to Tic Tac Toe

Thank you for your interest in contributing! This guide will help you get started with development.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ and **npm** v9+
- A code editor (VS Code recommended)
- Git for version control

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd BasicWebGame

# Install dependencies
npm install

# Start development server
npm run dev
# Open http://localhost:5173 in your browser

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

---

## 📁 Project Structure

```
src/
├── components/     # React UI components
├── hooks/          # Custom React hooks (useGame, useTheme, useAudio)
├── logic/          # Pure functions (gameEngine, aiEngine, soundEngine, storage)
├── tests/          # Unit tests with Vitest
└── types/          # TypeScript type definitions
```

**Key Principles:**
- **Pure domain logic** in `src/logic/` — no React dependencies
- **UI logic** in `src/components/` and `src/hooks/`
- **Type safety** — all code is strictly typed with TypeScript

---

## 🧪 Testing

All logic must have test coverage. We use **Vitest** for unit testing.

### Running Tests
```bash
npm test              # Run all tests once
npm run test:watch    # Run tests in watch mode
```

### Writing Tests
- Place test files in `src/tests/` with `.test.ts` extension
- Test pure functions in `gameEngine.ts`, `aiEngine.ts`, and `storage.ts`
- Aim for edge cases: empty boards, full boards, all board sizes (3x3, 4x4, 5x5)

Example test structure:
```typescript
import { describe, it, expect } from 'vitest';
import { checkWin } from '../logic/gameEngine';

describe('checkWin', () => {
  it('detects horizontal win on 3x3 board', () => {
    const board = ['X', 'X', 'X', null, 'O', null, null, 'O', null];
    const result = checkWin(board, 3);
    expect(result?.winner).toBe('X');
    expect(result?.winningLine).toEqual([0, 1, 2]);
  });
});
```

---

## 🎨 Code Style

### TypeScript
- Use **strict mode** (already configured in `tsconfig.json`)
- Prefer **explicit types** over inference for function parameters and return values
- Use **type imports** where applicable: `import type { Player } from '../types/game'`

### React
- Use **functional components** with hooks
- Prefer **named exports** over default exports for components
- Use `useCallback` and `useMemo` to prevent unnecessary re-renders
- Keep components focused — split large components into smaller ones

### File Naming
- Components: `PascalCase.tsx` (e.g., `Board.tsx`, `GameControls.tsx`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useGame.ts`)
- Logic/utilities: `camelCase.ts` (e.g., `gameEngine.ts`, `storage.ts`)
- Tests: `*.test.ts`

### Comments
- Use JSDoc comments for exported functions
- Explain **why**, not **what** — code should be self-documenting
- Add comments for complex algorithms (e.g., minimax, win pattern generation)

---

## 🐛 Debugging Known Issues

### React StrictMode Double-Mount
The app uses `<StrictMode>` which double-mounts components in development. This can cause effects to run twice.

**Solution for effects with side effects:**
- Use `useRef` for guards instead of state when tracking "is processing"
- Ensure cleanup functions properly reset refs and clear timeouts

Example from `useGame.ts`:
```typescript
const aiScheduledRef = useRef(false);

useEffect(() => {
  if (aiScheduledRef.current && aiTimeoutRef.current !== null) {
    return; // Already scheduled
  }
  aiScheduledRef.current = true;
  // ... schedule AI move
  
  return () => {
    if (aiTimeoutRef.current) {
      clearTimeout(aiTimeoutRef.current);
      aiTimeoutRef.current = null;
    }
  };
}, [dependencies]);
```

### Board Size Switching
When switching board sizes, pass the new size directly to `resetGame()` to avoid stale closures:
```typescript
const changeBoardSize = (size: BoardSize) => {
  setSettings(prev => ({ ...prev, boardSize: size }));
  resetGame(size); // Pass directly, don't rely on settings state
};
```

---

## ♿ Accessibility Requirements

All contributions must maintain **WCAG 2.1 AA** compliance:

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Grid navigation: Arrow keys, Home, End
- Actions: Enter, Space
- Dialogs: ESC to close, focus trap when open

### ARIA
- Use semantic HTML first (`<button>`, `<main>`, `<header>`)
- Add ARIA labels for icon-only buttons: `aria-label="Toggle theme"`
- Use `aria-live` regions for dynamic announcements (turn changes, game outcomes)

### Visual
- Focus indicators must have **3:1 contrast ratio**
- Color is never the only indicator of state
- Text meets **4.5:1 contrast ratio** for normal text, **3:1** for large text

---

## 🔨 Building for Production

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Build
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory.

---

## 📝 Pull Request Guidelines

1. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Write clear commit messages**:
   ```
   feat: add 6x6 board size option
   fix: prevent AI from moving during human turn
   docs: update README with keyboard shortcuts
   test: add tests for diagonal win detection
   ```

3. **Run tests and type checking** before pushing:
   ```bash
   npm test
   npx tsc --noEmit
   ```

4. **Keep PRs focused** — one feature or fix per PR

5. **Update documentation** if you change:
   - Public APIs or hooks
   - Game rules or features
   - Keyboard shortcuts or accessibility features

6. **Add tests** for new features or bug fixes

---

## 🎯 Areas for Contribution

### Features
- Online multiplayer (WebSocket/WebRTC)
- AI difficulty tuning and move hints
- Game replay system
- Tournament mode
- Additional board sizes (6x6, custom NxN)

### Improvements
- Performance optimization for larger boards
- Mobile touch gesture enhancements
- Internationalization (i18n)
- Sound effect variety and customization

### Documentation
- Tutorial/onboarding flow
- Strategy guide for players
- Architecture deep-dive articles

---

## 💬 Questions?

If you have questions about the codebase or contribution process:
1. Check the [ARCHITECTURE.md](./ARCHITECTURE.md) for technical details
2. Review existing issues and pull requests
3. Open a new issue with the `question` label

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.
