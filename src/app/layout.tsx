import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import Navigation from '@/components/common/Navigation';
import TimingTrack from '@/components/common/TimingTrack';
import Contact from '@/components/sections/Contact';
import { portfolioData } from '@/lib/portfolioData';

const archivo = localFont({
  src: '../fonts/Archivo-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-archivo',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

const title = 'Hassan Raza Shaikh, AI student and builder';
const description =
  'I train models, build products around them, and check if the results hold up. Take a five-question test on my work.';

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title,
  description,
  authors: [{ name: portfolioData.name, url: portfolioData.siteUrl }],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: portfolioData.name, title, description, locale: 'en_GB' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

/** Answers are only folded away when JavaScript can open them again. */
const markJs = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: markJs }} />
      </head>
      <body>
        <a className="skip" href="#paper">
          Skip to the questions
        </a>
        <TimingTrack />
        <Navigation />
        <main>{children}</main>
        <Contact />
      </body>
    </html>
  );
}
