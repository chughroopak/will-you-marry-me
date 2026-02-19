import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MIN_DISTANCE = 100;
const VIEWPORT_PADDING = 80;

interface RunawayButtonProps {
  mouseX: number;
  mouseY: number;
  onNoClick: () => void;
  children: React.ReactNode;
}

export function RunawayButton({ mouseX, mouseY, onNoClick, children }: RunawayButtonProps) {
  const [offset, setOffset] = useState({ x: 100, y: 0 });
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef<number | undefined>(undefined);
  const offsetRef = useRef({ x: 100, y: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const update = () => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const btnX = centerX + offsetRef.current.x;
      const btnY = centerY + offsetRef.current.y;
      const dx = btnX - mouseX;
      const dy = btnY - mouseY;
      const dist = Math.hypot(dx, dy);

      if (dist < MIN_DISTANCE && dist > 0) {
        const push = MIN_DISTANCE - dist;
        let nx = offsetRef.current.x + (dx / dist) * push;
        let ny = offsetRef.current.y + (dy / dist) * push;

        const minX = VIEWPORT_PADDING - centerX;
        const maxX = window.innerWidth - VIEWPORT_PADDING - centerX;
        const minY = VIEWPORT_PADDING - centerY;
        const maxY = window.innerHeight - VIEWPORT_PADDING - centerY;
        nx = Math.max(minX, Math.min(maxX, nx));
        ny = Math.max(minY, Math.min(maxY, ny));

        offsetRef.current = { x: nx, y: ny };
        setOffset(offsetRef.current);
      }

      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);
    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
    };
  }, [mouseX, mouseY, mounted]);

  return (
    <motion.button
      type="button"
      className="px-6 py-3 rounded-full font-semibold text-lg bg-love-pink-deep text-cream shadow-lg hover:shadow-xl transition-shadow select-none touch-none"
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{ position: 'fixed', left: '50%', top: '50%', x: '-50%', y: '-50%' }}
      onClick={onNoClick}
    >
      {children}
    </motion.button>
  );
}
