import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllCards, getCardBySlug } from '../../../data';
import { getCardImagePath } from '../../../lib/reading';

interface CardPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCards().map((card) => ({ slug: card.id }));
}

export async function generateMetadata({ params }: CardPageProps): Promise<Metadata> {
  const { slug } = await params;
  const card = getCardBySlug(slug);
  if (!card) return { title: 'Card Not Found' };

  return {
    title: `${card.name} Tarot Card Meaning — Mystic Tarot`,
    description: `Discover the upright and reversed meanings of ${card.name}. ${card.upright.meaning}`,
    openGraph: {
      title: `${card.name} — Tarot Card Meaning`,
      description: card.upright.meaning,
      type: 'article',
    },
  };
}

export default async function CardPage({ params }: CardPageProps) {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) notFound();

  const suitLabel =
    card.suit === 'major'
      ? 'Major Arcana'
      : `${card.suit.charAt(0).toUpperCase() + card.suit.slice(1)} — Minor Arcana`;

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted">
          <Link href="/" className="hover:text-accent-light transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground/60">{card.name}</span>
        </nav>

        {/* Card header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-12">
          <div className="w-40 h-64 rounded-lg overflow-hidden border-2 border-accent/40 shadow-lg shadow-primary/20 flex-shrink-0">
            <Image
              src={getCardImagePath(card.imageSlug)}
              alt={card.name}
              width={160}
              height={256}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div>
            <p className="text-xs text-accent tracking-wider font-[family-name:var(--font-heading)] uppercase mb-1">
              {suitLabel}
            </p>
            <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl text-mystical tracking-wider mb-4">
              {card.name}
            </h1>
            <div className="flex flex-wrap gap-2">
              {card.upright.keywords.map((kw) => (
                <span
                  key={kw}
                  className="text-xs px-2.5 py-1 rounded-full bg-primary-dark/40 text-primary-light border border-primary/30"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Upright meaning */}
        <section className="bg-surface/50 backdrop-blur-sm border border-surface-light/40 rounded-xl p-6 sm:p-8 mb-6">
          <h2 className="font-[family-name:var(--font-heading)] text-xl text-accent-light tracking-wider mb-4">
            Upright Meaning
          </h2>
          <p className="text-foreground/80 leading-relaxed mb-6">{card.upright.meaning}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <h3 className="text-xs font-semibold text-accent tracking-wider uppercase mb-2">
                Love & Relationships
              </h3>
              <p className="text-sm text-foreground/70">{card.upright.love}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-accent tracking-wider uppercase mb-2">
                Career & Work
              </h3>
              <p className="text-sm text-foreground/70">{card.upright.career}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-accent tracking-wider uppercase mb-2">
                Guidance
              </h3>
              <p className="text-sm text-foreground/70">{card.upright.advice}</p>
            </div>
          </div>
        </section>

        {/* Reversed meaning */}
        <section className="bg-surface/50 backdrop-blur-sm border border-surface-light/40 rounded-xl p-6 sm:p-8 mb-8">
          <h2 className="font-[family-name:var(--font-heading)] text-xl text-primary-light tracking-wider mb-2">
            Reversed Meaning
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {card.reversed.keywords.map((kw) => (
              <span
                key={kw}
                className="text-xs px-2.5 py-1 rounded-full bg-surface-light/50 text-muted border border-surface-lighter/30"
              >
                {kw}
              </span>
            ))}
          </div>
          <p className="text-foreground/80 leading-relaxed mb-6">{card.reversed.meaning}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <h3 className="text-xs font-semibold text-accent tracking-wider uppercase mb-2">
                Love & Relationships
              </h3>
              <p className="text-sm text-foreground/70">{card.reversed.love}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-accent tracking-wider uppercase mb-2">
                Career & Work
              </h3>
              <p className="text-sm text-foreground/70">{card.reversed.career}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-accent tracking-wider uppercase mb-2">
                Guidance
              </h3>
              <p className="text-sm text-foreground/70">{card.reversed.advice}</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/reading/single"
            className="inline-block px-6 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-foreground font-[family-name:var(--font-heading)] text-sm tracking-wider rounded-lg border border-accent/40 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all"
          >
            &#10025; Get a Reading
          </Link>
        </div>
      </div>
    </div>
  );
}
