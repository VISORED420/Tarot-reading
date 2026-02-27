'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const spreadOptions = [
  {
    href: '/reading/single',
    name: 'Single Card',
    cards: '1 Card',
    description: 'Draw one card for quick daily guidance and insight into your current energy.',
    icon: '🂠',
    delay: 0,
  },
  {
    href: '/reading/three-card',
    name: 'Past, Present & Future',
    cards: '3 Cards',
    description:
      'Reveal the journey from past influences through your present moment to future possibilities.',
    icon: '🂠🂠🂠',
    delay: 0.15,
  },
  {
    href: '/reading/celtic-cross',
    name: 'Celtic Cross',
    cards: '10 Cards',
    description:
      'The classic comprehensive spread for deep, multi-layered readings on complex questions.',
    icon: '✦',
    delay: 0.3,
  },
];

export default function Home() {
  return (
    <div className="relative z-10 flex flex-col items-center min-h-screen">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-32 pb-16 sm:pt-40 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-5xl sm:text-6xl mb-6 animate-float">&#10025;</div>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl text-mystical tracking-wider mb-4">
            Mystic Tarot
          </h1>
          <p className="text-muted text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            Unveil the wisdom of the cards. Choose your spread and discover what the universe has to reveal.
          </p>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          className="flex items-center gap-3 mt-8 text-accent/40"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent/40" />
          <span className="text-sm">&#10022; &#10022; &#10022;</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent/40" />
        </motion.div>
      </section>

      {/* Spread Selection */}
      <section className="w-full max-w-5xl mx-auto px-4 pb-20">
        <motion.h2
          className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl text-center text-foreground/80 tracking-wider mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Choose Your Reading
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {spreadOptions.map((spread) => (
            <motion.div
              key={spread.href}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + spread.delay, duration: 0.5 }}
            >
              <Link href={spread.href} className="block group">
                <div className="relative bg-surface/50 backdrop-blur-sm border border-surface-light/40 rounded-2xl p-6 sm:p-8 transition-all duration-300 group-hover:border-accent/50 group-hover:bg-surface/70 group-hover:shadow-lg group-hover:shadow-accent/10 group-hover:-translate-y-1 h-full">
                  {/* Card count badge */}
                  <div className="absolute top-4 right-4 text-xs text-accent/70 font-[family-name:var(--font-heading)] tracking-wider">
                    {spread.cards}
                  </div>

                  {/* Icon */}
                  <div className="text-3xl mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                    {spread.icon}
                  </div>

                  {/* Title */}
                  <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl text-foreground tracking-wider mb-3 group-hover:text-accent-light transition-colors">
                    {spread.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {spread.description}
                  </p>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-sm text-accent/70 group-hover:text-accent-light transition-colors font-[family-name:var(--font-heading)] tracking-wider">
                    <span>Begin Reading</span>
                    <motion.span
                      className="inline-block"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                    >
                      &rarr;
                    </motion.span>
                  </div>

                  {/* Glow on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom info */}
      <section className="text-center px-4 pb-8">
        <p className="text-xs text-muted/50 max-w-md mx-auto">
          Using the classic Rider-Waite-Smith tarot deck with Fisher-Yates cryptographic shuffle for truly random readings.
        </p>
      </section>
    </div>
  );
}
