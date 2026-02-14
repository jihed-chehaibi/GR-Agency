'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Zap, TrendingUp, Database, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function WhySection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const reasons = [
    { icon: Zap, title: t.home.why.reason1.title, description: t.home.why.reason1.description },
    { icon: TrendingUp, title: t.home.why.reason2.title, description: t.home.why.reason2.description },
    { icon: Database, title: t.home.why.reason3.title, description: t.home.why.reason3.description },
    { icon: ShieldCheck, title: t.home.why.reason4.title, description: t.home.why.reason4.description },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#050505] text-white overflow-hidden relative">
      {/* Effet de lumière diffuse en arrière-plan */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(198,168,90,0.05),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-[#FDE68A] via-[#C6A85A] to-[#856B2F]">
              {t.home.why.title}
            </span>
          </h2>
          <div className="h-1 w-24 bg-[#C6A85A] mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(198,168,90,0.5)]" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light">
            {t.home.why.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 hover:border-[#C6A85A]/50 transition-all duration-500"
            >
              {/* Overlay de brillance au hover */}
              <div className="absolute inset-0 rounded-2xl bg-[#C6A85A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col sm:flex-row gap-6 relative z-10">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-black border border-[#C6A85A]/30 shadow-[0_0_20px_rgba(198,168,90,0.1)] group-hover:shadow-[#C6A85A]/20 group-hover:border-[#C6A85A] transition-all duration-500">
                    <reason.icon className="w-7 h-7 text-[#C6A85A]" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#F3F4F6] group-hover:text-[#C6A85A] transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}