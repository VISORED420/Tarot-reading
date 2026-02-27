'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DrawnCard } from '../../data/types';

interface CardInterpretationProps {
  drawnCard: DrawnCard;
  index: number;
}

export default function CardInterpretation({ drawnCard, index }: CardInterpretationProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { card, orientation, position } = drawnCard;
  const meaning = orientation === 'upright' ? card.upright : card.reversed;

  return (
    <motion.div
      className="bg-surface/60 backdrop-blur-sm border border-surface-light/40 rounded-xl p-4 sm:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <span className="text-xs text-accent tracking-wider font-[family-name:var(--font-heading)] uppercase">
            {position.name}
          </span>
          <h3 className="font-[family-name:var(--font-heading)] text-lg text-foreground">
            {card.name}
            {orientation === 'reversed' && (
              <span className="text-primary-light text-sm ml-2 italic">(Reversed)</span>
            )}
          </h3>
        </div>
      </div>

      {/* Keywords */}
      <div className="flex flex-wrap gap-2 mb-3">
        {meaning.keywords.map((keyword) => (
          <span
            key={keyword}
            className="text-xs px-2.5 py-1 rounded-full bg-primary-dark/40 text-primary-light border border-primary/30"
          >
            {keyword}
          </span>
        ))}
      </div>

      {/* Core meaning */}
      <p className="text-sm text-foreground/80 leading-relaxed mb-3">{meaning.meaning}</p>

      {/* Position description */}
      <p className="text-xs text-muted italic mb-4">{position.description}</p>

      {/* Expandable sections */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-xs text-accent-light hover:text-accent transition-colors flex items-center gap-1 cursor-pointer"
      >
        <motion.span
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="inline-block"
        >
          &#9654;
        </motion.span>
        {isExpanded ? 'Show less' : 'Detailed reading'}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-3 border-t border-surface-light/30 pt-4">
              <div>
                <h4 className="text-xs font-semibold text-accent tracking-wider uppercase mb-1">
                  Love & Relationships
                </h4>
                <p className="text-sm text-foreground/70">{meaning.love}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-accent tracking-wider uppercase mb-1">
                  Career & Work
                </h4>
                <p className="text-sm text-foreground/70">{meaning.career}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-accent tracking-wider uppercase mb-1">
                  Guidance
                </h4>
                <p className="text-sm text-foreground/70">{meaning.advice}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
