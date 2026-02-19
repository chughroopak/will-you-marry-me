import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';
import { RunawayButton } from './RunawayButton';
import { QUIRKY_MESSAGES } from '../data/messages';

interface ProposalCardProps {
  name: string;
  onYes: () => void;
}

export function ProposalCard({ name, onYes }: ProposalCardProps) {
  const [runawayActive, setRunawayActive] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const { x: mouseX, y: mouseY } = useMousePosition();

  useEffect(() => {
    if (!runawayActive) return;
    const t = setInterval(() => {
      setMessageIndex((i) => (i + 1) % QUIRKY_MESSAGES.length);
    }, 3500);
    return () => clearInterval(t);
  }, [runawayActive]);

  const handleNoClick = () => {
    setRunawayActive(true);
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <motion.h1
        className="text-4xl md:text-6xl font-bold text-love-pink-deep text-center mb-12 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
                Will you marry me{name ? ` ${name}` : ''}?
      </motion.h1>

      <AnimatePresence mode="wait">
        {runawayActive && (
          <motion.p
            key={messageIndex}
            className="text-xl md:text-2xl text-love-pink italic font-semibold mb-8 text-center max-w-md"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            {QUIRKY_MESSAGES[messageIndex]}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
        <motion.button
          type="button"
          className="px-8 py-4 rounded-full font-semibold text-xl bg-love-pink text-cream shadow-lg hover:shadow-xl hover:scale-105 active:scale-100 transition-transform min-h-[48px] min-w-[120px]"
          onClick={onYes}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          Yes
        </motion.button>

        {runawayActive ? (
          <RunawayButton mouseX={mouseX} mouseY={mouseY} onNoClick={handleNoClick}>
            No
          </RunawayButton>
        ) : (
          <motion.button
            type="button"
            className="px-8 py-4 rounded-full font-semibold text-xl bg-love-pink-deep text-cream shadow-lg hover:shadow-xl hover:scale-105 active:scale-100 transition-transform min-h-[48px] min-w-[120px]"
            onClick={handleNoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            No
          </motion.button>
        )}
      </div>
    </div>
  );
}
