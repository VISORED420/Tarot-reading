export type Suit = 'major' | 'cups' | 'wands' | 'swords' | 'pentacles';

export interface CardMeaning {
  keywords: string[];
  meaning: string;
  love: string;
  career: string;
  advice: string;
}

export interface TarotCard {
  id: string;
  name: string;
  suit: Suit;
  rank: number | string;
  imageSlug: string;
  upright: CardMeaning;
  reversed: CardMeaning;
}

export type Orientation = 'upright' | 'reversed';

export interface DrawnCard {
  card: TarotCard;
  orientation: Orientation;
  position: SpreadPosition;
  isRevealed: boolean;
}

export type SpreadType = 'single' | 'three-card' | 'celtic-cross';

export interface SpreadPosition {
  id: number;
  name: string;
  description: string;
  gridColumn?: string;
  gridRow?: string;
  rotation?: number;
  x?: number;
  y?: number;
}

export interface SpreadConfig {
  type: SpreadType;
  name: string;
  description: string;
  cardCount: number;
  positions: SpreadPosition[];
}

export type ReadingPhase = 'idle' | 'shuffling' | 'choosing' | 'drawing' | 'revealing' | 'complete';
