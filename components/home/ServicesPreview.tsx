'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Sparkles, Camera, Megaphone, BarChart, Rocket, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function ServicesPreview() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    { icon: Sparkles, title: t.home.services.service1.title, description: t.home.services.service1.description, color: "from-[#C6A85A]/20" },
    { icon: Camera, title: t.home.services.service2.title, description: t.home.services.service2.description, color: "from-[#D4B76A]/20" },
    { icon: Megaphone, title: t.home.services.service3.title, description: t.home.services.service3.description, color: "from-[#C6A85A]/20" },
    { icon: BarChart, title: t.home.services.service4.title, description: t.home.services.service4.description, color: "from-[#D4B76A]/20" },
    { icon: Rocket, title: t.home.services.service5.title, description: t.home.services.service5.description, color: "from-[#C6A85A]/20" },
  ];

  return (
    <section ref={ref} className="py-32 relative bg-[#050505] overflow-hidden">
      {/* Glow décoratif en arrière-plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C6A85A]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.span 
            className="text-[#C6A85A] text-xs font-bold tracking-[0.5em] uppercase mb-4 block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Expertise & Prestige
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight italic">
            {t.home.services.title}
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            {t.home.services.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative ${
                index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              }`} // Création d'une grille asymétrique (Bento)
            >
              {/* Card Container */}
              <div className="relative h-full bg-[#0A0A0A] border border-white/5 rounded-3xl p-8 md:p-10 overflow-hidden transition-all duration-500 hover:border-[#C6A85A]/40 shadow-2xl">
                
                {/* Hover Gradient Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-12">
                    <div className="p-4 bg-gradient-to-br from-[#1A1A1A] to-transparent border border-white/10 rounded-2xl group-hover:border-[#C6A85A]/50 transition-all duration-500">
                      <service.icon className="w-8 h-8 text-[#C6A85A] group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <span className="text-white/10 font-black text-4xl group-hover:text-[#C6A85A]/20 transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-white tracking-tight group-hover:text-[#C6A85A] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed font-light group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-8 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-500">
                    <span className="text-[#C6A85A] text-sm font-semibold flex items-center gap-2">
                      En savoir plus <ArrowRight size={14} />
                    </span>
                  </div>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#C6A85A]/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center"
        >
          <Link href="/services">
            <Button
              size="lg"
              className="bg-transparent border-2 border-[#C6A85A] text-[#C6A85A] hover:bg-[#C6A85A] hover:text-black font-bold px-12 py-8 rounded-full transition-all duration-500 group"
            >
              <span className="relative z-10 flex items-center gap-3 tracking-widest uppercase text-xs">
                {t.home.services.cta}
                <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}