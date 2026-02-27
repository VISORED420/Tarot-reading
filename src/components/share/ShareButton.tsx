'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DrawnCard } from '../../data/types';
import ShareModal from './ShareModal';

interface ShareButtonProps {
  cards: DrawnCard[];
  spreadName: string;
}

export default function ShareButton({ cards, spreadName }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="px-6 py-2.5 bg-surface-light/60 text-foreground font-[family-name:var(--font-heading)] text-sm tracking-wider rounded-lg border border-primary/30 hover:border-primary-light hover:bg-surface-lighter/60 transition-all cursor-pointer"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Share Reading
      </motion.button>

      <ShareModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        cards={cards}
        spreadName={spreadName}
      />
    </>
  );
}
