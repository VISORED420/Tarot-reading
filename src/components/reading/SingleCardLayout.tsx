'use client';

import { DrawnCard as DrawnCardType } from '../../data/types';
import DrawnCard from './DrawnCard';

interface SingleCardLayoutProps {
  cards: DrawnCardType[];
  onReveal: (index: number) => void;
  isDealing: boolean;
}

export default function SingleCardLayout({ cards, onReveal, isDealing }: SingleCardLayoutProps) {
  if (cards.length === 0) return null;

  return (
    <div
      className="flex justify-center items-center"
      style={
        {
          '--card-width': '160px',
          '--card-height': '262px',
        } as React.CSSProperties
      }
    >
      <DrawnCard
        drawnCard={cards[0]}
        index={0}
        onReveal={() => onReveal(0)}
        isDealing={isDealing}
      />
    </div>
  );
}
