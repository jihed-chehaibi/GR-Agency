'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

function Counter({ end, duration = 2, prefix = '', suffix = '' }: { end: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Gestion des décimales si nécessaire
      const currentCount = end % 1 === 0 
        ? Math.floor(end * progress) 
        : (end * progress).toFixed(1);

      setCount(Number(currentCount));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

export function StatsSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: <Counter end={120} suffix="+" />, label: t.home.stats.projects },
    { value: <Counter end={2.5} suffix="M€" />, label: t.home.stats.budget },
    { value: <Counter end={340} suffix="%" />, label: t.home.stats.growth },
  ];

  return (
    <section ref={ref} className="py-32 relative bg-[#050505] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C6A85A]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C6A85A]/30 to-transparent" />
      </div>

      {/* Animated Glowing Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[#C6A85A]/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.2, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-[#C6A85A]/20 rounded-full blur-[140px]"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-24"
        >
          <span className="text-[#C6A85A] font-medium tracking-[0.3em] uppercase text-sm mb-4 block">
            Performances
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            {t.home.stats.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative group"
            >
              {/* Card Container */}
              <div className="bg-white/[0.02] border border-white/5 backdrop-blur-sm rounded-3xl p-10 text-center transition-all duration-500 group-hover:bg-white/[0.05] group-hover:border-[#C6A85A]/30">
                
                {/* Value Wrapper */}
                <div className="relative mb-6">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-b from-[#FDE68A] via-[#C6A85A] to-[#856B2F] bg-clip-text text-transparent drop-shadow-2xl">
                    {stat.value}
                  </div>
                  {/* Subtle glow behind the number */}
                  <div className="absolute inset-0 bg-[#C6A85A]/20 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
                </div>

                {/* Divider Line */}
                <div className="h-px w-12 bg-[#C6A85A]/40 mx-auto mb-6 group-hover:w-24 transition-all duration-500" />

                {/* Label */}
                <p className="text-gray-400 text-sm md:text-base uppercase tracking-widest font-semibold group-hover:text-white transition-colors">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}