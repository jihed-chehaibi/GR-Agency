'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      
      {/* 1. Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 2. Refined Ambient Lighting */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-b from-[#C6A85A]/5 via-transparent to-transparent"
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#C6A85A]/20 rounded-full blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-10 -right-20 w-[600px] h-[600px] bg-[#C6A85A]/10 rounded-full blur-[150px]"
        />
      </div>

      <motion.div style={{ opacity }} className="container mx-auto px-4 relative z-10 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Custom easing for premium feel
          className="max-w-5xl mx-auto text-center"
        >
          {/* Premium Location Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 inline-block"
          >
            <div className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-lg shadow-black/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C6A85A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C6A85A]"></span>
              </span>
              <span className="text-gray-300 text-xs font-semibold tracking-[0.2em] uppercase">
                Dubai - DIFC
              </span>
            </div>
          </motion.div>

          {/* Headline with enhanced typography */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold mb-8 leading-[1.1] tracking-tight"
          >
            <span className="text-white drop-shadow-sm">
              {t.home.hero.headline.split('.')[0]}.
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#E5D08F] via-[#C6A85A] to-[#997A35] bg-clip-text text-transparent drop-shadow-lg">
              {t.home.hero.headline.split('.')[1]}.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
          >
            {t.home.hero.subtext}
          </motion.p>

          {/* Upgraded CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative inline-block group"
          >
            <div className="absolute inset-0 bg-[#C6A85A] blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 rounded-full" />
            <Link href="/contact">
              <Button
                size="lg"
                className="relative bg-gradient-to-r from-[#C6A85A] to-[#B3954B] text-black hover:bg-[#D4B76A] border border-[#E5D08F]/50 shadow-2xl shadow-[#C6A85A]/20 text-base md:text-lg px-8 py-7 rounded-full transition-all duration-300 font-bold flex items-center gap-3"
              >
                {t.home.hero.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Refined Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#C6A85A]/70 text-[10px] uppercase tracking-widest font-semibold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#C6A85A]/50 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#C6A85A]"
          />
        </div>
      </motion.div>
    </section>
  );
}