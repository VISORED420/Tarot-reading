'use client';

import { createContext, useCallback, useEffect, useState, useRef, ReactNode } from 'react';
import { playSound as playSoundLib, setMuted, resumeAudioContext } from '../../lib/sound';

type SoundName = 'shuffle' | 'flip' | 'reveal';

interface SoundContextValue {
  isMuted: boolean;
  toggleMute: () => void;
  playSound: (name: SoundName) => void;
}

export const SoundContext = createContext<SoundContextValue>({
  isMuted: false,
  toggleMute: () => {},
  playSound: () => {},
});

export default function SoundProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const hasInitialized = useRef(false);

  // Load mute preference from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('tarot-sound-muted');
      if (stored !== null) {
        const val = JSON.parse(stored);
        setIsMuted(val);
        setMuted(val);
      } else {
        // Default: sound ON
        setMuted(false);
      }
    } catch {
      setMuted(false);
    }
    hasInitialized.current = true;
  }, []);

  // Sync mute state with Howler whenever it changes (after init)
  useEffect(() => {
    if (hasInitialized.current) {
      setMuted(isMuted);
    }
  }, [isMuted]);

  // Resume audio context on first user interaction (click, touch, keydown)
  useEffect(() => {
    const handler = () => {
      resumeAudioContext();
      document.removeEventListener('click', handler);
      document.removeEventListener('touchstart', handler);
      document.removeEventListener('keydown', handler);
    };
    document.addEventListener('click', handler);
    document.addEventListener('touchstart', handler);
    document.addEventListener('keydown', handler);
    return () => {
      document.removeEventListener('click', handler);
      document.removeEventListener('touchstart', handler);
      document.removeEventListener('keydown', handler);
    };
  }, []);

  const toggleMute = useCallback(() => {
    // Resume context when user explicitly interacts with sound
    resumeAudioContext();

    setIsMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tarot-sound-muted', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const playSound = useCallback(
    (name: SoundName) => {
      if (!isMuted) {
        playSoundLib(name);
      }
    },
    [isMuted]
  );

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playSound }}>
      {children}
    </SoundContext.Provider>
  );
}
