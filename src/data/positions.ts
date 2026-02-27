import { SpreadConfig, SpreadPosition } from './types';

export const singlePositions: SpreadPosition[] = [
  {
    id: 1,
    name: 'Your Card',
    description: 'The energy and guidance for your question',
  },
];

export const threeCardPositions: SpreadPosition[] = [
  {
    id: 1,
    name: 'Past',
    description: 'Events and influences from the past that have led to the present',
  },
  {
    id: 2,
    name: 'Present',
    description: 'The current situation and energies surrounding you now',
  },
  {
    id: 3,
    name: 'Future',
    description: 'The likely outcome or direction things are heading',
  },
];

export const celticCrossPositions: SpreadPosition[] = [
  {
    id: 1,
    name: 'Present',
    description: 'Your current situation and state of being',
    gridColumn: '3 / 5',
    gridRow: '3',
  },
  {
    id: 2,
    name: 'Challenge',
    description: 'The immediate challenge or obstacle crossing your path',
    gridColumn: '3 / 5',
    gridRow: '3',
    rotation: 90,
  },
  {
    id: 3,
    name: 'Foundation',
    description: 'The root cause or basis of the situation',
    gridColumn: '3 / 5',
    gridRow: '5',
  },
  {
    id: 4,
    name: 'Recent Past',
    description: 'Events that have recently passed or are fading in influence',
    gridColumn: '1 / 3',
    gridRow: '3',
  },
  {
    id: 5,
    name: 'Crown',
    description: 'The best possible outcome or your aspiration',
    gridColumn: '3 / 5',
    gridRow: '1',
  },
  {
    id: 6,
    name: 'Near Future',
    description: 'What is coming into being in the near future',
    gridColumn: '5 / 7',
    gridRow: '3',
  },
  {
    id: 7,
    name: 'Self',
    description: 'How you see yourself and your attitude toward the situation',
    gridColumn: '7',
    gridRow: '5',
  },
  {
    id: 8,
    name: 'Environment',
    description: 'External influences, the people and energies around you',
    gridColumn: '7',
    gridRow: '4',
  },
  {
    id: 9,
    name: 'Hopes & Fears',
    description: 'Your innermost hopes and fears about the outcome',
    gridColumn: '7',
    gridRow: '2',
  },
  {
    id: 10,
    name: 'Outcome',
    description: 'The final outcome if the current path is followed',
    gridColumn: '7',
    gridRow: '1',
  },
];

export const spreads: Record<string, SpreadConfig> = {
  single: {
    type: 'single',
    name: 'Single Card',
    description: 'Draw one card for quick daily guidance and insight',
    cardCount: 1,
    positions: singlePositions,
  },
  'three-card': {
    type: 'three-card',
    name: 'Past, Present & Future',
    description: 'Three cards revealing the journey from past through present to future',
    cardCount: 3,
    positions: threeCardPositions,
  },
  'celtic-cross': {
    type: 'celtic-cross',
    name: 'Celtic Cross',
    description: 'The classic 10-card spread for deep, comprehensive readings',
    cardCount: 10,
    positions: celticCrossPositions,
  },
};
