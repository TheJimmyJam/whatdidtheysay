import Link from 'next/link';

export function Masthead() {
  return (
    <header className="border-b-[3px] border-ink bg-card">
      <div className="max-w-[880px] mx-auto px-7 py-4 flex items-center justify-between flex-wrap gap-3">
        <Link href="/" className="no-underline flex items-center gap-3">
          <img
            src="/wdts-logo.png"
            alt="What Did They Say?"
            className="h-12 w-auto"
          />
          <span className="sr-only">What Did They Say?</span>
        </Link>
        <span className="kicker">Public Words. Public Records.</span>
      </div>
    </header>
  );
}
