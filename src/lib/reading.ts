import { TarotCard, DrawnCard, SpreadPosition, Orientation } from '../data/types';
import { fisherYatesShuffle, isReversed } from './shuffle';

/**
 * Draw N cards from the deck with random orientations.
 */
export function drawCards(
  deck: TarotCard[],
  positions: SpreadPosition[]
): DrawnCard[] {
  const shuffled = fisherYatesShuffle(deck);

  return positions.map((position, index) => ({
    card: shuffled[index],
    orientation: (isReversed() ? 'reversed' : 'upright') as Orientation,
    position,
    isRevealed: false,
  }));
}

/**
 * Get the card image path from its slug.
 */
export function getCardImagePath(imageSlug: string): string {
  return `/cards/${imageSlug}.webp`;
}

/**
 * Get the card back image path.
 */
export function getCardBackPath(): string {
  return '/cards/back.webp';
}
