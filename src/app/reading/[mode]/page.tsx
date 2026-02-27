'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SpreadType } from '../../../data/types';
import { spreads } from '../../../data/positions';
import ReadingStage from '../../../components/reading/ReadingStage';

const validModes: SpreadType[] = ['single', 'three-card', 'celtic-cross'];

export default function ReadingPage() {
  const params = useParams();
  const router = useRouter();
  const [spreadType, setSpreadType] = useState<SpreadType | null>(null);

  useEffect(() => {
    const mode = params.mode as string;
    if (validModes.includes(mode as SpreadType)) {
      setSpreadType(mode as SpreadType);
    } else {
      router.replace('/');
    }
  }, [params.mode, router]);

  if (!spreadType) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="text-accent/60 animate-pulse font-[family-name:var(--font-heading)] tracking-widest">
          Preparing the cards...
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-12 px-4">
      <ReadingStage spreadType={spreadType} />
    </div>
  );
}
