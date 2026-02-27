'use client';

export default function CardBack() {
  return (
    <div className="w-full h-full rounded-lg overflow-hidden bg-surface border-2 border-accent/40 shadow-lg">
      <div className="w-full h-full bg-gradient-to-br from-primary-dark via-surface to-primary-dark flex items-center justify-center relative">
        {/* Ornamental border pattern */}
        <div className="absolute inset-2 border border-accent/30 rounded-md" />
        <div className="absolute inset-4 border border-accent/20 rounded-sm" />
        {/* Center star symbol */}
        <div className="text-accent/60 text-4xl sm:text-5xl select-none">&#10025;</div>
        {/* Corner decorations */}
        <div className="absolute top-3 left-3 text-accent/30 text-xs">&#10022;</div>
        <div className="absolute top-3 right-3 text-accent/30 text-xs">&#10022;</div>
        <div className="absolute bottom-3 left-3 text-accent/30 text-xs">&#10022;</div>
        <div className="absolute bottom-3 right-3 text-accent/30 text-xs">&#10022;</div>
      </div>
    </div>
  );
}
