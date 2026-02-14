import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact - GR Agency | Get in Touch Dubai',
  description: 'Contact GR Agency in Dubai DIFC. Request a strategy call and discuss your project. Email: contact@gragency.com',
  openGraph: {
    title: 'Contact - GR Agency',
    description: 'Contact GR Agency in Dubai DIFC. Request a strategy call and discuss your project.',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
