import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Board } from './components/Board';
import { ScoreBoard } from './components/ScoreBoard';
import { GameControls } from './components/GameControls';
import { WinModal } from './components/WinModal';
import { StatsModal } from './components/StatsModal';
import { useGame } from './hooks/useGame';
import { useTheme } from './hooks/useTheme';
import { useAudio } from './hooks/useAudio';

function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    gameState,
    settings,
    stats,
    handleMove,
    resetGame,
    undoMove,
    updateSettings,
    changeBoardSize,
  } = useGame();
  const audio = useAudio();

  const [statsModalOpen, setStatsModalOpen] = useState(false);
  const [currentStats, setCurrentStats] = useState(stats);

  // Sync stats from useGame hook
  useEffect(() => {
    setCurrentStats(stats);
  }, [stats]);

  // Play sounds on moves
  const handleCellClick = (index: number) => {
    const success = handleMove(index);
    if (success) {
      if (gameState.currentPlayer === 'X') {
        audio.playPlaceX();
      } else {
        audio.playPlaceO();
      }
    }
  };

  // Play sound on game end
  useEffect(() => {
    if (gameState.status === 'won') {
      audio.playWin();
    } else if (gameState.status === 'draw') {
      audio.playDraw();
    }
  }, [gameState.status, audio]);

  const handleReset = () => {
    audio.playReset();
    resetGame();
  };

  const handleUndo = () => {
    audio.playClick();
    undoMove();
  };

  const handleToggleSound = () => {
    audio.toggleSound();
    audio.playClick();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        soundEnabled={audio.enabled}
        onToggleSound={handleToggleSound}
        onOpenStats={() => setStatsModalOpen(true)}
      />

      <main className="flex-1 flex flex-col items-center justify-center py-8 px-4">
        {/* ARIA Live Region for Screen Readers */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {gameState.status === 'in_progress'
            ? `${gameState.currentPlayer === 'X' ? settings.player1Name : settings.player2Name}'s turn. Player ${gameState.currentPlayer}.`
            : gameState.status === 'won'
            ? `Game over. ${gameState.winResult?.winner} wins!`
            : 'Game over. It\'s a draw.'}
        </div>

        <div className="w-full max-w-4xl space-y-6">
          <ScoreBoard
            currentPlayer={gameState.currentPlayer}
            status={gameState.status}
            player1Name={settings.mode === 'ai' ? 'You' : settings.player1Name}
            player2Name={settings.mode === 'ai' ? 'AI' : settings.player2Name}
            winsX={currentStats.winsX}
            winsO={currentStats.winsO}
            draws={currentStats.draws}
            currentStreak={currentStats.currentStreak}
            isAiThinking={gameState.isAiThinking}
            timeLeft={gameState.timeLeft}
            timerEnabled={settings.timerEnabled}
          />

          <Board
            board={gameState.board}
            boardSize={settings.boardSize}
            onCellClick={handleCellClick}
            winningLine={gameState.winResult?.winningLine || null}
            disabled={gameState.status !== 'in_progress' || gameState.isAiThinking}
          />

          <GameControls
            settings={settings}
            onUpdateSettings={updateSettings}
            onChangeBoardSize={changeBoardSize}
            onReset={handleReset}
            onUndo={handleUndo}
            canUndo={gameState.moveHistory.length > 0 && gameState.status === 'in_progress'}
          />
        </div>
      </main>

      <WinModal
        status={gameState.status}
        winResult={gameState.winResult}
        player1Name={settings.mode === 'ai' ? 'You' : settings.player1Name}
        player2Name={settings.mode === 'ai' ? 'AI' : settings.player2Name}
        mode={settings.mode}
        onPlayAgain={handleReset}
      />

      <StatsModal
        isOpen={statsModalOpen}
        onClose={() => setStatsModalOpen(false)}
        stats={currentStats}
        onStatsReset={setCurrentStats}
      />

      <footer className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>Built with React, TypeScript, and Tailwind CSS • Fully Accessible (WCAG 2.1 AA)</p>
      </footer>
    </div>
  );
}

export default App;
