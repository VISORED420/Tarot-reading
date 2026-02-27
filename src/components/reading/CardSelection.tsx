'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../../hooks/useSound';

interface CardSelectionProps {
  poolSize: number;
  chosenCount: number;
  requiredCount: number;
  onChoose: (index: number) => void;
}

export default function CardSelection({
  poolSize,
  chosenCount,
  requiredCount,
  onChoose,
}: CardSelectionProps) {
  const { playSound } = useSound();
  const remaining = requiredCount - chosenCount;

  // Show a subset of the deck — 18 cards fits well across most screens
  const visibleCount = Math.min(poolSize, 18);

  // Card dimensions
  const cardW = 68; // px base width
  const cardH = 106; // px base height

  // Horizontal spread: cards overlap, spread across the container
  const overlapFactor = 0.38;
  const stepX = cardW * overlapFactor;
  const totalWidth = stepX * (visibleCount - 1) + cardW;

  // Arc curve: cards at edges tilt outward and sit slightly lower
  const maxAngle = 15; // degrees at the outermost card
  const arcDrop = 35; // px drop at edges

  return (
    <div className="flex flex-col items-center">
      <motion.p
        className="font-[family-name:var(--font-heading)] text-accent-light text-base sm:text-lg tracking-wider mb-2 text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Choose your card{requiredCount > 1 ? 's' : ''}
      </motion.p>
      <motion.p
        className="text-xs sm:text-sm text-muted mb-6 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {remaining} card{remaining !== 1 ? 's' : ''} remaining —{' '}
        <span className="text-accent-light">
          {chosenCount > 0 ? `selecting ${getPositionLabel(chosenCount, requiredCount)}` : 'tap a card to draw it'}
        </span>
      </motion.p>

      {/* Card spread — horizontal arc */}
      <div
        className="relative mx-auto overflow-visible"
        style={{
          width: `min(92vw, ${totalWidth}px)`,
          height: `${cardH + arcDrop + 30}px`,
        }}
      >
        <AnimatePresence>
          {Array.from({ length: visibleCount }).map((_, i) => {
            // Normalized position: -1 (left) to 1 (right)
            const t = visibleCount > 1 ? (i / (visibleCount - 1)) * 2 - 1 : 0;

            // Horizontal position
            const x = i * stepX;

            // Arc: parabolic curve, cards at center sit higher
            const yOffset = t * t * arcDrop;

            // Rotation: slight tilt following the arc
            const angle = t * maxAngle;

            return (
              <motion.button
                key={`pool-${i}`}
                className="absolute cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                style={{
                  width: `${cardW}px`,
                  height: `${cardH}px`,
                  left: `${x}px`,
                  top: 0,
                  zIndex: i,
                  transformOrigin: 'center bottom',
                }}
                initial={{ opacity: 0, scale: 0.5, rotate: 0, y: 80 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: angle,
                  y: yOffset,
                  transition: {
                    delay: i * 0.02,
                    type: 'spring',
                    stiffness: 200,
                    damping: 20,
                  },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.7,
                  y: -40,
                  transition: { duration: 0.25 },
                }}
                whileHover={{
                  y: yOffset - 28,
                  scale: 1.12,
                  zIndex: 50,
                  transition: { duration: 0.15 },
                }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Pick card ${i + 1}`}
                onClick={() => {
                  if (remaining > 0) {
                    playSound('flip');
                    onChoose(i);
                  }
                }}
              >
                {/* Card back design */}
                <div className="w-full h-full rounded-md sm:rounded-lg overflow-hidden border-2 border-accent/30 group-hover:border-accent/80 shadow-md group-hover:shadow-lg group-hover:shadow-accent/30 transition-colors bg-gradient-to-br from-primary-dark via-surface to-primary-dark">
                  <div className="w-full h-full flex items-center justify-center border border-accent/10 rounded-sm m-0.5">
                    <span className="text-accent/40 group-hover:text-accent/70 text-lg sm:text-2xl transition-colors">
                      &#10025;
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Chosen cards indicator */}
      <div className="flex gap-2 mt-4">
        {Array.from({ length: requiredCount }).map((_, i) => (
          <motion.div
            key={`slot-${i}`}
            className={`w-3 h-3 rounded-full border ${
              i < chosenCount
                ? 'bg-accent border-accent shadow-sm shadow-accent/40'
                : 'bg-transparent border-muted/40'
            }`}
            animate={
              i < chosenCount
                ? { scale: [1, 1.3, 1] }
                : {}
            }
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}

function getPositionLabel(chosenCount: number, total: number): string {
  if (total === 1) return 'your card';
  if (total === 3) {
    const labels = ['Past', 'Present', 'Future'];
    return labels[chosenCount] || 'next card';
  }
  // Celtic Cross
  const labels = [
    'Challenge', 'Foundation', 'Recent Past', 'Crown',
    'Near Future', 'Self', 'Environment', 'Hopes & Fears', 'Outcome',
  ];
  return labels[chosenCount - 1] || 'next card';
}
