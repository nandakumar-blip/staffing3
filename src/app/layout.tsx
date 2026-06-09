import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import '@/styles/globals.scss';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
  weight: ['400', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'TalentBridge Staffing | Find Your Next Role',
    template: '%s | TalentBridge Staffing',
  },
  description:
    'TalentBridge connects top talent with leading employers across Technology, Healthcare, Finance, and more. 12,000+ placements and counting.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
