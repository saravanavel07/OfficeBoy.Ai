import confetti from 'canvas-confetti';

const colors = ['#d4beaa', '#fcf8f2', '#c47c5d', '#8fa89b', '#a67b5b'];

export function launchCelebration(intensity: 'launch' | 'completion' = 'launch') {
  const completion = intensity === 'completion';
  const count = completion ? 110 : 65;
  const spread = completion ? 92 : 72;

  const common: confetti.Options = {
    colors,
    disableForReducedMotion: true,
    ticks: 220,
    gravity: 0.82,
    scalar: completion ? 1.08 : 0.92,
    zIndex: 9999
  };

  confetti({
    ...common,
    particleCount: count,
    angle: 60,
    spread,
    origin: { x: 0.12, y: 0.72 }
  });

  confetti({
    ...common,
    particleCount: count,
    angle: 120,
    spread,
    origin: { x: 0.88, y: 0.72 }
  });

  if (completion) {
    window.setTimeout(() => {
      confetti({
        ...common,
        particleCount: 75,
        spread: 360,
        startVelocity: 28,
        origin: { x: 0.5, y: 0.48 },
        shapes: ['square', 'circle']
      });
    }, 180);
  }
}
