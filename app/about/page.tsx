'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, Lightbulb, Palette, Video, Rocket, TrendingUp, Target, Globe, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// --- COMPOSANT : SECTION DE CONTENU NARRATIF ---
const ContentSection = ({ title, content, index }: { title: string; content: string; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center mb-32`}
    >
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-8 bg-[#C6A85A]" />
          <span className="text-[#C6A85A] uppercase tracking-[0.3em] text-xs font-bold">Concept 0{index + 1}</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-white tracking-tighter uppercase">
          {title}<span className="text-[#C6A85A]">.</span>
        </h2>
        <p className="text-xl text-gray-400 leading-relaxed font-light">
          {content}
        </p>
      </div>
      <div className="flex-1 w-full h-[300px] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 rounded-[2rem] flex items-center justify-center relative overflow-hidden group">
         <div className="absolute inset-0 bg-[#C6A85A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
         {index === 0 && <Target size={120} className="text-[#C6A85A]/20" />}
         {index === 1 && <Zap size={120} className="text-[#C6A85A]/20" />}
         {index === 2 && <Globe size={120} className="text-[#C6A85A]/20" />}
      </div>
    </motion.div>
  );
};

export default function AboutPage() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  const methodSteps = [
    { icon: Search, title: t.about.method.step1.title, description: t.about.method.step1.description },
    { icon: Lightbulb, title: t.about.method.step2.title, description: t.about.method.step2.description },
    { icon: Palette, title: t.about.method.step3.title, description: t.about.method.step3.description },
    { icon: Video, title: t.about.method.step4.title, description: t.about.method.step4.description },
    { icon: Rocket, title: t.about.method.step5.title, description: t.about.method.step5.description },
    { icon: TrendingUp, title: t.about.method.step6.title, description: t.about.method.step6.description },
  ];

  return (
    <div className="bg-black text-white">
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="pt-48 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#C6A85A15_0%,_transparent_50%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-7xl md:text-9xl font-black mb-8 tracking-tighter uppercase leading-[0.85]">
              Beyond <br/><span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-[#C6A85A]">Boundaries</span>
            </h1>
            <p className="text-xl md:text-3xl text-gray-400 font-light leading-relaxed italic">
              {t.about.hero.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- NARRATIVE CONTENT --- */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <ContentSection index={0} title={t.about.who.title} content={t.about.who.content} />
          <ContentSection index={1} title={t.about.philosophy.title} content={t.about.philosophy.content} />
          <ContentSection index={2} title={t.about.why_dubai.title} content={t.about.why_dubai.content} />
        </div>
      </section>

      {/* --- METHODOLOGY GRID --- */}
      <section className="py-40 bg-[#050505] relative border-t border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#C6A85A]/50 to-transparent" />
        
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-32"
          >
            <span className="text-[#C6A85A] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Our DNA</span>
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">
              {t.about.method.title}
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">{t.about.method.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 max-w-7xl mx-auto border border-white/10 overflow-hidden rounded-[2rem]">
            {methodSteps.map((step, index) => (
              <div 
                key={index}
                className="bg-black p-12 hover:bg-white/[0.02] transition-colors duration-500 flex flex-col group"
              >
                <div className="flex justify-between items-start mb-12">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#C6A85A]/50 group-hover:bg-[#C6A85A]/10 transition-all duration-500">
                    <step.icon className="w-8 h-8 text-white group-hover:text-[#C6A85A] transition-colors" />
                  </div>
                  <span className="text-4xl font-black text-white/5 group-hover:text-[#C6A85A]/10 transition-colors tracking-tighter">
                    0{index + 1}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-white uppercase tracking-tight">
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed font-light group-hover:text-gray-300 transition-colors">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- VISION STATEMENT FOOTER --- */}
      <section className="py-40 text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             className="max-w-3xl mx-auto"
           >
             <h2 className="text-3xl md:text-5xl font-light italic text-white/80 leading-snug">
               "Nous ne suivons pas les tendances, nous créons les standards de demain."
             </h2>
             <div className="w-20 h-px bg-[#C6A85A] mx-auto mt-12" />
           </motion.div>
        </div>
      </section>
    </div>
  );
}