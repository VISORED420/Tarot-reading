'use client';

import { useState, useCallback, useRef } from 'react';
import { DrawnCard, ReadingPhase, SpreadType, TarotCard } from '../data/types';
import { spreads } from '../data/positions';
import { getAllCards } from '../data';
import { fisherYatesShuffle, isReversed } from '../lib/shuffle';

interface ReadingState {
  phase: ReadingPhase;
  drawnCards: DrawnCard[];
  spreadType: SpreadType;
  /** Shuffled deck for the choosing phase — face-down cards the user picks from */
  selectionPool: TarotCard[];
  /** How many cards the user has chosen so far */
  chosenCount: number;
}

export function useReading(spreadType: SpreadType) {
  const spread = spreads[spreadType];
  const nextCardIndex = useRef(0);

  const [state, setState] = useState<ReadingState>({
    phase: 'idle',
    drawnCards: [],
    spreadType,
    selectionPool: [],
    chosenCount: 0,
  });

  const startReading = useCallback(() => {
    setState((prev) => ({ ...prev, phase: 'shuffling' }));

    // After shuffle animation, move to choosing phase
    setTimeout(() => {
      const deck = getAllCards();
      const shuffled = fisherYatesShuffle(deck);
      nextCardIndex.current = 0;

      setState((prev) => ({
        ...prev,
        phase: 'choosing',
        selectionPool: shuffled,
        drawnCards: [],
        chosenCount: 0,
      }));
    }, 2000);
  }, []);

  const chooseCard = useCallback(
    (poolIndex: number) => {
      setState((prev) => {
        if (prev.chosenCount >= spread.cardCount) return prev;

        const card = prev.selectionPool[poolIndex];
        if (!card) return prev;

        const position = spread.positions[prev.chosenCount];
        const orientation = isReversed() ? 'reversed' : 'upright';

        const drawnCard: DrawnCard = {
          card,
          orientation,
          position,
          isRevealed: false,
        };

        // Remove chosen card from pool
        const newPool = [...prev.selectionPool];
        newPool.splice(poolIndex, 1);

        const newChosenCount = prev.chosenCount + 1;
        const allChosen = newChosenCount >= spread.cardCount;

        return {
          ...prev,
          drawnCards: [...prev.drawnCards, drawnCard],
          selectionPool: newPool,
          chosenCount: newChosenCount,
          // Move to drawing (deal animation) once all cards are chosen
          phase: allChosen ? 'drawing' : prev.phase,
        };
      });
    },
    [spread]
  );

  // Called by ReadingStage after deal animation finishes
  const finishDealing = useCallback(() => {
    setState((prev) => ({ ...prev, phase: 'revealing' }));
  }, []);

  const revealCard = useCallback((index: number) => {
    setState((prev) => {
      const newCards = [...prev.drawnCards];
      newCards[index] = { ...newCards[index], isRevealed: true };

      const allRevealed = newCards.every((c) => c.isRevealed);

      return {
        ...prev,
        drawnCards: newCards,
        phase: allRevealed ? 'complete' : prev.phase,
      };
    });
  }, []);

  const revealAll = useCallback(() => {
    setState((prev) => {
      const newCards = prev.drawnCards.map((c) => ({ ...c, isRevealed: true }));
      return { ...prev, drawnCards: newCards, phase: 'complete' };
    });
  }, []);

  const resetReading = useCallback(() => {
    nextCardIndex.current = 0;
    setState({
      phase: 'idle',
      drawnCards: [],
      spreadType,
      selectionPool: [],
      chosenCount: 0,
    });
  }, [spreadType]);

  return {
    phase: state.phase,
    drawnCards: state.drawnCards,
    spreadType: state.spreadType,
    selectionPool: state.selectionPool,
    chosenCount: state.chosenCount,
    requiredCount: spread.cardCount,
    startReading,
    chooseCard,
    finishDealing,
    revealCard,
    revealAll,
    resetReading,
  };
}
