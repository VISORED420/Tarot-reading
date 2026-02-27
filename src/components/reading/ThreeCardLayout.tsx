'use client';

import { DrawnCard as DrawnCardType } from '../../data/types';
import DrawnCard from './DrawnCard';

interface ThreeCardLayoutProps {
  cards: DrawnCardType[];
  onReveal: (index: number) => void;
  isDealing: boolean;
}

export default function ThreeCardLayout({ cards, onReveal, isDealing }: ThreeCardLayoutProps) {
  return (
    <div
      className="flex justify-center items-start gap-4 sm:gap-8 lg:gap-12"
      style={
        {
          '--card-width': 'clamp(90px, 20vw, 140px)',
          '--card-height': 'clamp(147px, 32.7vw, 229px)',
        } as React.CSSProperties
      }
    >
      {cards.map((card, index) => (
        <DrawnCard
          key={card.card.id}
          drawnCard={card}
          index={index}
          onReveal={() => onReveal(index)}
          isDealing={isDealing}
        />
      ))}
    </div>
  );
}
