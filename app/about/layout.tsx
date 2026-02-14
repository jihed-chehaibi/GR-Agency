import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - GR Agency | Creative Agency Dubai DIFC',
  description: 'Learn about GR Agency, a creative growth and media buying agency based in Dubai DIFC. Our philosophy, method, and why we are in Dubai.',
  openGraph: {
    title: 'About - GR Agency',
    description: 'Learn about GR Agency, a creative growth and media buying agency based in Dubai DIFC.',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
