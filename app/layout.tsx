import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/sonner';


const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gragency.com'),
  title: 'GR Agency - Creative Growth & Media Buying Agency Dubai',
  description: 'Creative growth & media buying agency based in Dubai DIFC. We transform ideas into measurable results. Idea first, performance next.',
  openGraph: {
    title: 'GR Agency - Creative Growth & Media Buying',
    description: 'Creative growth & media buying agency based in Dubai DIFC.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GR Agency - Creative Growth & Media Buying',
    description: 'Creative growth & media buying agency based in Dubai DIFC.',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0f0f0f] text-white antialiased`}>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
