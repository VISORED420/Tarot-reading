'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '../../hooks/useSound';

export default function ShuffleAnimation() {
  const { playSound } = useSound();

  useEffect(() => {
    playSound('shuffle');
  }, [playSound]);
  const cards = Array.from({ length: 7 });

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-40 h-56">
        {cards.map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary-dark via-surface to-primary-dark border-2 border-accent/30 shadow-lg"
            initial={{ x: 0, y: 0, rotate: 0 }}
            animate={{
              x: [0, (i - 3) * 30, (i - 3) * -20, 0],
              y: [0, -20, 10, i * -2],
              rotate: [0, (i - 3) * 8, (i - 3) * -5, 0],
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.05,
              ease: 'easeInOut',
              times: [0, 0.35, 0.7, 1],
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-accent/40 text-3xl">&#10025;</span>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.p
        className="mt-8 font-[family-name:var(--font-heading)] text-accent-light text-lg tracking-widest"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Shuffling the deck...
      </motion.p>
    </div>
  );
}
