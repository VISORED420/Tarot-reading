import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl mb-6 opacity-40">&#10025;</div>
      <h1 className="font-[family-name:var(--font-heading)] text-3xl text-mystical tracking-wider mb-4">
        Page Not Found
      </h1>
      <p className="text-muted text-sm max-w-sm mb-8">
        The cards could not reveal this path. Perhaps your destiny lies elsewhere.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-foreground font-[family-name:var(--font-heading)] text-sm tracking-wider rounded-lg border border-accent/40 hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all"
      >
        Return Home
      </Link>
    </div>
  );
}
