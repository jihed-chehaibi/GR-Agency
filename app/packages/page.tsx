'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Star, ShieldCheck, Zap, Crown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export default function PackagesPage() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const packagesRef = useRef(null);
  const packagesInView = useInView(packagesRef, { once: true, margin: '-100px' });

  const packages = [
    {
      name: t.packages.essential.name,
      tagline: t.packages.essential.tagline,
      features: t.packages.essential.features,
      highlighted: false,
      icon: ShieldCheck,
    },
    {
      name: t.packages.growth.name,
      tagline: t.packages.growth.tagline,
      features: t.packages.growth.features,
      highlighted: false,
      badge: t.packages.growth.badge,
      icon: Zap,
    },
    {
      name: t.packages.dominant.name,
      tagline: t.packages.dominant.tagline,
      features: t.packages.dominant.features,
      highlighted: true,
      badge: t.packages.dominant.badge,
      icon: Crown,
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="pt-40 pb-20 relative overflow-hidden text-white">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#C6A85A]/20 via-transparent to-transparent opacity-50 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-[#C6A85A] font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
              Investment Tiers
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">
              Choose Your <br/><span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">Impact Level</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              {t.packages.hero.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- PACKAGES GRID --- */}
      <section ref={packagesRef} className="pb-40 relative px-4">
        {/* Animated Glow in Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-[#C6A85A]/5 blur-[120px] pointer-events-none" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
            {packages.map((pkg, index) => {
              const Icon = pkg.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={packagesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: index * 0.2 }}
                  className="relative group h-full"
                >
                  {/* Badge de mise en avant */}
                  {pkg.badge && (
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30">
                      <div className="bg-gradient-to-r from-[#C6A85A] to-[#856B2F] text-black px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-[0_10px_20px_rgba(198,168,90,0.3)] flex items-center gap-2">
                        <Star size={12} fill="currentColor" />
                        {pkg.badge}
                      </div>
                    </div>
                  )}

                  {/* Card Container */}
                  <div className={`relative h-full flex flex-col p-8 md:p-12 rounded-[2.5rem] transition-all duration-500 overflow-hidden border backdrop-blur-xl
                    ${pkg.highlighted 
                      ? 'bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-[#C6A85A] scale-105 shadow-[0_20px_50px_rgba(198,168,90,0.15)] z-20' 
                      : 'bg-white/[0.03] border-white/10 hover:border-white/30 z-10'
                    }`}
                  >
                    {/* Interior Glow Effect for Highlighted */}
                    {pkg.highlighted && (
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C6A85A] to-transparent shadow-[0_5px_20px_#C6A85A]" />
                    )}

                    {/* Header */}
                    <div className="mb-10 text-center lg:text-left">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0 
                        ${pkg.highlighted ? 'bg-[#C6A85A] text-black' : 'bg-white/5 text-white/50 border border-white/10'}`}>
                        <Icon size={28} />
                      </div>
                      <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2 italic">
                        {pkg.name}
                      </h3>
                      <p className="text-gray-400 text-sm font-light min-h-[40px]">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-10" />

                    {/* Features List */}
                    <ul className="space-y-6 mb-12 flex-grow">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-4 group/item">
                          <div className={`mt-1 p-1 rounded-full transition-colors 
                            ${pkg.highlighted ? 'bg-[#C6A85A]/20' : 'bg-white/5'}`}>
                            <Check size={14} className={pkg.highlighted ? 'text-[#C6A85A]' : 'text-gray-500'} />
                          </div>
                          <span className="text-gray-300 text-sm leading-relaxed group-hover/item:text-white transition-colors tracking-wide">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Link href="/contact" className="mt-auto block">
                      <Button
                        variant="ghost"
                        className={`w-full py-8 rounded-2xl text-xs uppercase font-black tracking-[0.2em] transition-all duration-500 group/btn
                          ${pkg.highlighted 
                            ? 'bg-[#C6A85A] text-black hover:bg-white hover:scale-[1.02]' 
                            : 'bg-white/5 text-white border border-white/10 hover:bg-[#C6A85A] hover:text-black hover:border-[#C6A85A]'
                          }`}
                      >
                        {t.packages.cta}
                        <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
                      </Button>
                    </Link>
                  </div>

                  {/* Reflection effect on card hover */}
                  <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="mt-24 text-center"
          >
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-[#C6A85A] animate-pulse" />
              <p className="text-gray-500 text-sm tracking-widest uppercase italic font-medium">
                {t.packages.note}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}