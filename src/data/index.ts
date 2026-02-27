import { majorArcana } from './major-arcana';
import { minorArcana } from './minor-arcana';
import { TarotCard } from './types';

export const allCards: TarotCard[] = [...majorArcana, ...minorArcana];

export function getAllCards(): TarotCard[] {
  return allCards;
}

export function getCardBySlug(slug: string): TarotCard | undefined {
  return allCards.find((card) => card.id === slug);
}

export function getCardsBysuit(suit: string): TarotCard[] {
  return allCards.filter((card) => card.suit === suit);
}

export function getMajorArcana(): TarotCard[] {
  return majorArcana;
}

export function getMinorArcana(): TarotCard[] {
  return minorArcana;
}

export { majorArcana, minorArcana };
export * from './types';
export * from './positions';
