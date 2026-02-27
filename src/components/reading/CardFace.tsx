'use client';

import Image from 'next/image';
import { TarotCard, Orientation } from '../../data/types';
import { getCardImagePath } from '../../lib/reading';

interface CardFaceProps {
  card: TarotCard;
  orientation: Orientation;
}

export default function CardFace({ card, orientation }: CardFaceProps) {
  return (
    <div
      className={`w-full h-full rounded-lg overflow-hidden bg-surface border-2 border-accent/50 shadow-lg shadow-primary/20 ${
        orientation === 'reversed' ? 'rotate-180' : ''
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={getCardImagePath(card.imageSlug)}
          alt={card.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 80px, (max-width: 1024px) 100px, 140px"
        />
      </div>
    </div>
  );
}
