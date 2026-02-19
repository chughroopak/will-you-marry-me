import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

function playYesSound() {
  try {
    const audio = new Audio('/sounds/yes-chime.mp3');
    audio.volume = 0.6;
    audio.play().catch(() => {});
  } catch {
    // no-op if file missing or autoplay blocked
  }
}

export function Celebration() {
  const confettiFired = useRef(false);

  useEffect(() => {
    playYesSound();
  }, []);

  useEffect(() => {
    if (confettiFired.current) return;
    confettiFired.current = true;
    const duration = 2500;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#E91E63', '#F8BBD9', '#C2185B', '#FFE4EC'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#E91E63', '#F8BBD9', '#C2185B', '#FFE4EC'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <motion.div
        className="text-6xl mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      >
        ❤️
      </motion.div>
      <motion.h2
        className="text-4xl md:text-6xl font-bold text-love-pink-deep text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
                She said yes!
      </motion.h2>
      <motion.p
        className="text-2xl md:text-3xl text-love-pink text-center"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Can&apos;t wait to marry you!
      </motion.p>
      <motion.div
        className="flex gap-4 mt-8 text-4xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {['💕', '✨', '💒', '💕'].map((emoji, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1 + i * 0.1, type: 'spring', stiffness: 200 }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
