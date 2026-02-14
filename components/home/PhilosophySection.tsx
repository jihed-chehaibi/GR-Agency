'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, Video, TrendingUp, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function PhilosophySection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      icon: Lightbulb,
      title: t.home.philosophy.step1.title,
      description: t.home.philosophy.step1.description,
      stepNumber: "01"
    },
    {
      icon: Video,
      title: t.home.philosophy.step2.title,
      description: t.home.philosophy.step2.description,
      stepNumber: "02"
    },
    {
      icon: TrendingUp,
      title: t.home.philosophy.step3.title,
      description: t.home.philosophy.step3.description,
      stepNumber: "03"
    },
    {
      icon: Target,
      title: t.home.philosophy.step4.title,
      description: t.home.philosophy.step4.description,
      stepNumber: "04"
    },
  ];

  return (
    <section ref={ref} className="py-32 relative overflow-hidden bg-[#080808]">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C6A85A]/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-[#C6A85A] text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
            Notre Approche
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent italic">
            {t.home.philosophy.title}
          </h2>
          <div className="h-1 w-20 bg-[#C6A85A] mx-auto rounded-full mb-6" />
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
            {t.home.philosophy.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Step Number Background */}
              <span className="absolute -top-10 -left-4 text-8xl font-black text-white/[0.03] pointer-events-none group-hover:text-[#C6A85A]/10 transition-colors duration-500">
                {step.stepNumber}
              </span>

              <div className="relative bg-[#0A0A0A] border border-white/5 rounded-3xl p-10 h-full hover:border-[#C6A85A]/40 transition-all duration-500 shadow-2xl group-hover:-translate-y-2">
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#C6A85A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-white/10 group-hover:border-[#C6A85A]/50 transition-all duration-500 shadow-lg">
                    <step.icon className="w-7 h-7 text-[#C6A85A] group-hover:scale-110 transition-transform" />
                  </div>

                  <h3 className="text-xl font-bold mb-4 text-white group-hover:text-[#C6A85A] transition-colors tracking-tight">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors font-light">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/4 -right-6 w-12 h-[1px] bg-gradient-to-r from-[#C6A85A]/40 to-transparent z-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}