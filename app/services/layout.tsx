import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services - GR Agency | Creative Growth & Media Buying Dubai',
  description: 'Discover our 5 pillars for digital growth: Original idea creation, content production, media buying, performance optimization, and growth strategy.',
  openGraph: {
    title: 'Services - GR Agency',
    description: 'Discover our 5 pillars for digital growth.',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
