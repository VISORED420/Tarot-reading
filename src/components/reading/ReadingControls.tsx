'use client';

import { motion } from 'framer-motion';
import { ReadingPhase, DrawnCard } from '../../data/types';
import ShareButton from '../share/ShareButton';

interface ReadingControlsProps {
  phase: ReadingPhase;
  onStart: () => void;
  onRevealAll: () => void;
  onReset: () => void;
  hasUnrevealedCards: boolean;
  drawnCards?: DrawnCard[];
  spreadName?: string;
}

export default function ReadingControls({
  phase,
  onStart,
  onRevealAll,
  onReset,
  hasUnrevealedCards,
  drawnCards = [],
  spreadName = '',
}: ReadingControlsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8">
      {phase === 'idle' && (
        <motion.button
          onClick={onStart}
          className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark text-foreground font-[family-name:var(--font-heading)] tracking-wider rounded-lg border border-accent/40 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          &#10025; Begin Your Reading &#10025;
        </motion.button>
      )}

      {phase === 'revealing' && hasUnrevealedCards && (
        <motion.button
          onClick={onRevealAll}
          className="px-6 py-2.5 bg-surface-light/60 text-foreground font-[family-name:var(--font-heading)] text-sm tracking-wider rounded-lg border border-primary/40 hover:border-primary-light hover:bg-surface-lighter/60 transition-all cursor-pointer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Reveal All Cards
        </motion.button>
      )}

      {phase === 'complete' && (
        <>
          <ShareButton cards={drawnCards} spreadName={spreadName} />
          <motion.button
            onClick={onReset}
            className="px-6 py-2.5 bg-surface-light/60 text-foreground font-[family-name:var(--font-heading)] text-sm tracking-wider rounded-lg border border-accent/30 hover:border-accent hover:bg-surface-lighter/60 transition-all cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            &#8634; New Reading
          </motion.button>
        </>
      )}
    </div>
  );
}
