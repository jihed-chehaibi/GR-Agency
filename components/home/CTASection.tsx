'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function CTASection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-40 relative overflow-hidden bg-black">
      {/* Background Decor - Ambiance Nocturne Dorée */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-[#C6A85A]/20 to-transparent rounded-full blur-[150px]"
        />
        {/* Grain de texture pour le côté "papier de luxe" */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="relative group">
            {/* Bordure animée lumineuse */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-transparent via-[#C6A85A]/50 to-transparent rounded-[3rem] opacity-30" />
            
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-[3rem] p-12 md:p-24 overflow-hidden shadow-2xl">
              
              {/* Effet de brillance interne */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />

              <div className="relative z-10 text-center">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#C6A85A]/30 bg-[#C6A85A]/10 mb-10"
                >
                  <Sparkles size={16} className="text-[#C6A85A]" />
                  <span className="text-[#C6A85A] text-xs font-bold tracking-[0.2em] uppercase">
                    PRÊT À DÉCOLLER ?
                  </span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-white"
                >
                  {t.home.cta.title.split(' ').map((word, i) => (
                    <span key={i} className={i % 2 === 0 ? "text-white" : "bg-clip-text text-transparent bg-gradient-to-b from-[#FDE68A] to-[#C6A85A]"}>
                      {word}{' '}
                    </span>
                  ))}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
                >
                  {t.home.cta.subtitle}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                  <Link href="/contact" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto relative overflow-hidden bg-[#C6A85A] text-black hover:bg-[#D4B76A] px-10 py-8 rounded-2xl font-black text-xl group transition-all duration-300"
                    >
                      <span className="relative z-10 flex items-center">
                        {t.home.cta.button}
                        <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={24} />
                      </span>
                      {/* Effet de balayage brillant sur le bouton */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    </Button>
                  </Link>
                </motion.div>

                {/* Trust Elements */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.7 }}
                  className="mt-16 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-x-12 gap-y-6 text-xs uppercase tracking-[0.2em] font-bold text-gray-500"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-[#C6A85A] rounded-full shadow-[0_0_8px_#C6A85A]" />
                    <span>Free Strategy Session</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-[#C6A85A] rounded-full shadow-[0_0_8px_#C6A85A]" />
                    <span>Expert Guidance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-[#C6A85A] rounded-full shadow-[0_0_8px_#C6A85A]" />
                    <span>No Commitment</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}