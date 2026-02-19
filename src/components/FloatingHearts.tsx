const HEART_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 opacity-30">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const positions = [
  { left: '10%', top: '15%', delay: '0s', duration: '8s' },
  { left: '85%', top: '20%', delay: '1s', duration: '10s' },
  { left: '20%', top: '70%', delay: '2s', duration: '9s' },
  { left: '75%', top: '65%', delay: '0.5s', duration: '11s' },
  { left: '50%', top: '10%', delay: '1.5s', duration: '7s' },
  { left: '5%', top: '50%', delay: '3s', duration: '12s' },
  { left: '90%', top: '80%', delay: '2.5s', duration: '8s' },
  { left: '30%', top: '35%', delay: '0.8s', duration: '9s' },
  { left: '60%', top: '55%', delay: '1.2s', duration: '10s' },
];

export function FloatingHearts() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden
    >
      {positions.map((pos, i) => (
        <div
          key={i}
          className="absolute text-love-pink-deep animate-float"
          style={{
            left: pos.left,
            top: pos.top,
            animationDelay: pos.delay,
            animationDuration: pos.duration,
          }}
        >
          {HEART_SVG}
        </div>
      ))}
    </div>
  );
}
