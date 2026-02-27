'use client';

import { motion } from 'framer-motion';
import { DrawnCard } from '../../data/types';
import CardInterpretation from './CardInterpretation';

interface InterpretationPanelProps {
  cards: DrawnCard[];
}

export default function InterpretationPanel({ cards }: InterpretationPanelProps) {
  const revealedCards = cards.filter((c) => c.isRevealed);

  if (revealedCards.length === 0) return null;

  return (
    <motion.div
      className="w-full max-w-3xl mx-auto mt-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <h2 className="font-[family-name:var(--font-heading)] text-2xl text-center text-mystical mb-8 tracking-wider">
        Your Reading
      </h2>
      <div className="space-y-4">
        {revealedCards.map((card, index) => (
          <CardInterpretation key={card.card.id} drawnCard={card} index={index} />
        ))}
      </div>
    </motion.div>
  );
}
