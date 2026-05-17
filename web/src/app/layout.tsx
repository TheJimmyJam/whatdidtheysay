import type { Metadata } from 'next';
import './globals.css';
import { Masthead } from '@/components/Masthead';

export const metadata: Metadata = {
  title: 'What Did They Say? — Public Words. Public Records.',
  description:
    'A searchable archive of what American politicians said, what they did, and how those align — sourced from primary records.',
  metadataBase: new URL('https://whatdidtheysay.netlify.app'),
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
  },
  openGraph: {
    title: 'What Did They Say?',
    description: 'Public words. Public records. Searchable accountability.',
    images: ['/wdts-logo.png'],
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-ink antialiased">
        <Masthead />
        <main>{children}</main>
        <footer className="border-t border-rule mt-24 py-8">
          <div className="max-w-[880px] mx-auto px-7 flex flex-col sm:flex-row justify-between gap-3 text-xs text-mute">
            <div>What Did They Say? &middot; Public Words. Public Records.</div>
            <div>Every claim source-clickable. Every card editorially reviewed.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
