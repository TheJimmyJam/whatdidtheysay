import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-[880px] mx-auto px-7 py-20">
      <p className="kicker mb-2">404</p>
      <h1 className="font-serif text-3xl mb-3">No card at that slug.</h1>
      <Link className="src-link" href="/">Back to the index</Link>
    </div>
  );
}
