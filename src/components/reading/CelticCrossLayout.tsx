'use client';

import { DrawnCard as DrawnCardType } from '../../data/types';
import DrawnCard from './DrawnCard';

interface CelticCrossLayoutProps {
  cards: DrawnCardType[];
  onReveal: (index: number) => void;
  isDealing: boolean;
}

export default function CelticCrossLayout({
  cards,
  onReveal,
  isDealing,
}: CelticCrossLayoutProps) {
  if (cards.length < 10) return null;

  const cardStyle = {
    '--card-width': 'clamp(70px, 10vw, 110px)',
    '--card-height': 'clamp(114px, 16.3vw, 180px)',
  } as React.CSSProperties;

  return (
    <div className="w-full max-w-5xl mx-auto px-4" style={cardStyle}>
      {/* Desktop: Full Celtic Cross layout */}
      <div className="hidden md:grid grid-cols-[1fr_1fr_1.3fr_1fr_1fr] grid-rows-[auto_auto_auto] gap-y-4 gap-x-2 items-center justify-items-center">
        {/* Row 1: Crown (col 3) + Outcome (col 5) */}
        <div className="col-start-3 row-start-1">
          <DrawnCard drawnCard={cards[4]} index={4} onReveal={() => onReveal(4)} isDealing={isDealing} />
        </div>
        <div className="col-start-5 row-start-1">
          <DrawnCard drawnCard={cards[9]} index={9} onReveal={() => onReveal(9)} isDealing={isDealing} />
        </div>

        {/* Row 2: Past (col 1) + Present/Challenge center (col 3) + Future (col 4) + Hopes (col 5) */}
        <div className="col-start-1 col-span-2 row-start-2 justify-self-center">
          <DrawnCard drawnCard={cards[3]} index={3} onReveal={() => onReveal(3)} isDealing={isDealing} />
        </div>
        <div className="col-start-3 row-start-2 relative">
          {/* Present card */}
          <DrawnCard drawnCard={cards[0]} index={0} onReveal={() => onReveal(0)} isDealing={isDealing} />
          {/* Challenge card (crossing, rotated) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 z-10 opacity-90 pointer-events-auto">
            <DrawnCard drawnCard={cards[1]} index={1} onReveal={() => onReveal(1)} isDealing={isDealing} />
          </div>
        </div>
        <div className="col-start-4 row-start-2 justify-self-center">
          <DrawnCard drawnCard={cards[5]} index={5} onReveal={() => onReveal(5)} isDealing={isDealing} />
        </div>
        <div className="col-start-5 row-start-2">
          <DrawnCard drawnCard={cards[8]} index={8} onReveal={() => onReveal(8)} isDealing={isDealing} />
        </div>

        {/* Row 3: Foundation (col 3) + Environment (col 5) */}
        <div className="col-start-3 row-start-3">
          <DrawnCard drawnCard={cards[2]} index={2} onReveal={() => onReveal(2)} isDealing={isDealing} />
        </div>
        <div className="col-start-5 row-start-3">
          <DrawnCard drawnCard={cards[7]} index={7} onReveal={() => onReveal(7)} isDealing={isDealing} />
        </div>

        {/* Self (bottom of staff column) */}
        <div className="col-start-5 row-start-4">
          <DrawnCard drawnCard={cards[6]} index={6} onReveal={() => onReveal(6)} isDealing={isDealing} />
        </div>
      </div>

      {/* Mobile: Stacked layout */}
      <div className="md:hidden space-y-6">
        {/* The Cross */}
        <div className="text-center mb-4">
          <h3 className="font-[family-name:var(--font-heading)] text-accent text-sm tracking-wider">The Cross</h3>
        </div>

        {/* Center: Present + Challenge */}
        <div className="flex justify-center gap-4">
          <DrawnCard drawnCard={cards[0]} index={0} onReveal={() => onReveal(0)} isDealing={isDealing} />
          <div className="flex flex-col items-center">
            <DrawnCard drawnCard={cards[1]} index={1} onReveal={() => onReveal(1)} isDealing={isDealing} />
          </div>
        </div>

        {/* Cross arms */}
        <div className="flex justify-center gap-3 flex-wrap">
          {[2, 3, 4, 5].map((i) => (
            <DrawnCard key={cards[i].card.id} drawnCard={cards[i]} index={i} onReveal={() => onReveal(i)} isDealing={isDealing} />
          ))}
        </div>

        {/* The Staff */}
        <div className="text-center mb-4 mt-8">
          <h3 className="font-[family-name:var(--font-heading)] text-accent text-sm tracking-wider">The Staff</h3>
        </div>
        <div className="flex justify-center gap-3 flex-wrap">
          {[6, 7, 8, 9].map((i) => (
            <DrawnCard key={cards[i].card.id} drawnCard={cards[i]} index={i} onReveal={() => onReveal(i)} isDealing={isDealing} />
          ))}
        </div>
      </div>
    </div>
  );
}
