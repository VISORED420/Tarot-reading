'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SpreadType } from '../../data/types';
import { spreads } from '../../data/positions';
import { useReading } from '../../hooks/useReading';
import ShuffleAnimation from './ShuffleAnimation';
import CardSelection from './CardSelection';
import SingleCardLayout from './SingleCardLayout';
import ThreeCardLayout from './ThreeCardLayout';
import CelticCrossLayout from './CelticCrossLayout';
import ReadingControls from './ReadingControls';
import InterpretationPanel from '../interpretation/InterpretationPanel';

interface ReadingStageProps {
  spreadType: SpreadType;
}

export default function ReadingStage({ spreadType }: ReadingStageProps) {
  const {
    phase,
    drawnCards,
    selectionPool,
    chosenCount,
    requiredCount,
    startReading,
    chooseCard,
    finishDealing,
    revealCard,
    revealAll,
    resetReading,
  } = useReading(spreadType);

  const spread = spreads[spreadType];
  const isDealing = phase === 'drawing';
  const hasUnrevealedCards = drawnCards.some((c) => !c.isRevealed);

  // Transition from drawing → revealing after deal animation
  const hasFiredFinish = useRef(false);
  useEffect(() => {
    if (phase === 'drawing' && !hasFiredFinish.current) {
      hasFiredFinish.current = true;
      const delay = spread.cardCount * 300 + 500;
      const timer = setTimeout(() => {
        finishDealing();
      }, delay);
      return () => clearTimeout(timer);
    }
    if (phase !== 'drawing') {
      hasFiredFinish.current = false;
    }
  }, [phase, spread.cardCount, finishDealing]);

  const SpreadLayout =
    spreadType === 'single'
      ? SingleCardLayout
      : spreadType === 'three-card'
        ? ThreeCardLayout
        : CelticCrossLayout;

  return (
    <div className="flex flex-col items-center">
      {/* Spread info (shown in idle) */}
      {phase === 'idle' && (
        <div className="text-center mb-8 max-w-lg">
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl text-mystical tracking-wider mb-4">
            {spread.name}
          </h1>
          <p className="text-muted text-sm sm:text-base leading-relaxed">{spread.description}</p>
          <p className="text-xs text-muted/60 mt-2">
            You will choose {spread.cardCount} card{spread.cardCount > 1 ? 's' : ''} from the deck
          </p>
        </div>
      )}

      {/* Shuffle animation */}
      <AnimatePresence mode="wait">
        {phase === 'shuffling' && <ShuffleAnimation key="shuffle" />}
      </AnimatePresence>

      {/* Card selection (choosing phase) */}
      <AnimatePresence mode="wait">
        {phase === 'choosing' && (
          <CardSelection
            key="selection"
            poolSize={selectionPool.length}
            chosenCount={chosenCount}
            requiredCount={requiredCount}
            onChoose={chooseCard}
          />
        )}
      </AnimatePresence>

      {/* Card spread (after choosing) */}
      {(phase === 'drawing' || phase === 'revealing' || phase === 'complete') && (
        <div className="w-full">
          <SpreadLayout cards={drawnCards} onReveal={revealCard} isDealing={isDealing} />
        </div>
      )}

      {/* Click hint */}
      {phase === 'revealing' && hasUnrevealedCards && (
        <p className="text-xs text-muted/60 mt-4 animate-pulse">
          Click on a card to reveal it
        </p>
      )}

      {/* Controls */}
      <ReadingControls
        phase={phase}
        onStart={startReading}
        onRevealAll={revealAll}
        onReset={resetReading}
        hasUnrevealedCards={hasUnrevealedCards}
        drawnCards={drawnCards}
        spreadName={spread.name}
      />

      {/* Interpretations */}
      {(phase === 'revealing' || phase === 'complete') && (
        <InterpretationPanel cards={drawnCards} />
      )}
    </div>
  );
}
