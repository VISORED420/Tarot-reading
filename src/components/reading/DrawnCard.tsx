'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { DrawnCard as DrawnCardType } from '../../data/types';
import { useSound } from '../../hooks/useSound';
import CardBack from './CardBack';
import CardFace from './CardFace';

interface DrawnCardProps {
  drawnCard: DrawnCardType;
  index: number;
  onReveal: () => void;
  isDealing: boolean;
}

export default function DrawnCard({ drawnCard, index, onReveal, isDealing }: DrawnCardProps) {
  const { card, orientation, position, isRevealed } = drawnCard;
  const { playSound } = useSound();
  const hasPlayedFlip = useRef(false);

  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: -50, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        delay: isDealing ? index * 0.3 : 0,
        duration: 0.5,
        type: 'spring',
        stiffness: 200,
        damping: 20,
      }}
    >
      {/* Position label */}
      <motion.span
        className="text-xs sm:text-sm font-[family-name:var(--font-heading)] text-accent-light tracking-wider text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: isDealing ? index * 0.3 + 0.3 : 0.2 }}
      >
        {position.name}
      </motion.span>

      {/* Card container with flip */}
      <div
        className="perspective-1000 cursor-pointer group"
        role="button"
        tabIndex={isRevealed ? -1 : 0}
        aria-label={isRevealed ? `${card.name} - ${orientation}` : `Reveal ${position.name} card`}
        onClick={() => {
          if (!isRevealed) {
            if (!hasPlayedFlip.current) {
              playSound('flip');
              hasPlayedFlip.current = true;
            }
            onReveal();
          }
        }}
        onKeyDown={(e) => {
          if (!isRevealed && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            if (!hasPlayedFlip.current) {
              playSound('flip');
              hasPlayedFlip.current = true;
            }
            onReveal();
          }
        }}
        style={{
          width: 'var(--card-width, 120px)',
          height: 'var(--card-height, 196px)',
        }}
      >
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isRevealed ? 180 : 0 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 120, damping: 14 }}
        >
          {/* Back face */}
          <div
            className="absolute inset-0 backface-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="w-full h-full transition-transform group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-accent/20">
              <CardBack />
            </div>
          </div>

          {/* Front face (rotated 180 so it shows when parent rotates) */}
          <div
            className="absolute inset-0"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <CardFace card={card} orientation={orientation} />
          </div>
        </motion.div>
      </div>

      {/* Card name (shown when revealed) */}
      {isRevealed && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xs sm:text-sm font-[family-name:var(--font-heading)] text-foreground">
            {card.name}
          </p>
          {orientation === 'reversed' && (
            <p className="text-[10px] text-primary-light italic">(Reversed)</p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
