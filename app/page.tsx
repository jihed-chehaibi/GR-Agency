'use client';

import { HeroSection } from '@/components/home/HeroSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { WhySection } from '@/components/home/WhySection';
import { StatsSection } from '@/components/home/StatsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CTASection } from '@/components/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <ServicesPreview />
      <WhySection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
