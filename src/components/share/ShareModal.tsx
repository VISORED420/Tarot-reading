'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DrawnCard } from '../../data/types';
import { generateShareImage, downloadImage, shareImage } from '../../lib/share';
import SharePreview from './SharePreview';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  cards: DrawnCard[];
  spreadName: string;
}

export default function ShareModal({ isOpen, onClose, cards, spreadName }: ShareModalProps) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generate = useCallback(async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);
    try {
      const url = await generateShareImage(previewRef.current);
      setImageUrl(url);
    } catch (err) {
      console.error('Failed to generate share image:', err);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Small delay to let the preview render
      const timer = setTimeout(generate, 200);
      return () => clearTimeout(timer);
    } else {
      setImageUrl(null);
    }
  }, [isOpen, generate]);

  const handleDownload = () => {
    if (imageUrl) downloadImage(imageUrl);
  };

  const handleShare = async () => {
    if (imageUrl) {
      const shared = await shareImage(imageUrl);
      if (shared) onClose();
    }
  };

  const canShare = typeof navigator !== 'undefined' && !!navigator.share;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-surface border border-surface-light/40 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-[family-name:var(--font-heading)] text-lg text-foreground tracking-wider">
                Share Your Reading
              </h3>
              <button
                onClick={onClose}
                className="text-muted hover:text-foreground transition-colors cursor-pointer text-xl"
              >
                &times;
              </button>
            </div>

            {/* Preview image */}
            {imageUrl ? (
              <div className="mb-4 rounded-lg overflow-hidden border border-surface-light/30">
                <img src={imageUrl} alt="Share preview" className="w-full" />
              </div>
            ) : (
              <div className="mb-4 h-40 flex items-center justify-center text-muted animate-pulse">
                {isGenerating ? 'Generating image...' : 'Preparing preview...'}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleDownload}
                disabled={!imageUrl}
                className="flex-1 px-4 py-2.5 bg-accent/20 text-accent-light rounded-lg border border-accent/30 hover:bg-accent/30 transition-colors disabled:opacity-40 cursor-pointer font-[family-name:var(--font-heading)] text-sm tracking-wider"
              >
                Download Image
              </button>
              {canShare && (
                <button
                  onClick={handleShare}
                  disabled={!imageUrl}
                  className="flex-1 px-4 py-2.5 bg-primary/20 text-primary-light rounded-lg border border-primary/30 hover:bg-primary/30 transition-colors disabled:opacity-40 cursor-pointer font-[family-name:var(--font-heading)] text-sm tracking-wider"
                >
                  Share
                </button>
              )}
            </div>

            {/* Hidden preview for image generation */}
            <div className="fixed -left-[9999px] -top-[9999px]">
              <SharePreview ref={previewRef} cards={cards} spreadName={spreadName} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
