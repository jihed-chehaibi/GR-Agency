import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Packages - GR Agency | Creative Growth Solutions Dubai',
  description: 'Choose the perfect package for your growth: Essential, Growth, or Dominant. Custom solutions for your business needs in Dubai.',
  openGraph: {
    title: 'Packages - GR Agency',
    description: 'Choose the perfect package for your growth.',
  },
};

export default function PackagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
