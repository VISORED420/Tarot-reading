'use client';

import { useContext } from 'react';
import { SoundContext } from '../components/sound/SoundProvider';

export function useSound() {
  return useContext(SoundContext);
}
