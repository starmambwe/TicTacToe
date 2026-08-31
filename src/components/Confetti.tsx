import confetti from 'canvas-confetti';

export function fireWinConfetti() {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#3b82f6', '#60a5fa', '#93c5fd'],
  });
  fire(0.2, {
    spread: 60,
    colors: ['#f43f5e', '#fb7185', '#fda4af'],
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    colors: ['#10b981', '#34d399', '#6ee7b7'],
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
    colors: ['#f59e0b', '#fbbf24', '#fde68a'],
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
    colors: ['#8b5cf6', '#a78bfa', '#c4b5fd'],
  });
}
