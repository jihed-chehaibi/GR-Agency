'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, Camera, Megaphone, BarChart, 
  Rocket, Check, ArrowRight, Zap, ArrowUpRight 
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

// --- COMPOSANT : SECTION DE SERVICE INDIVIDUELLE ---
function ServiceSection({
  icon: Icon,
  title,
  description,
  features,
  index
}: {
  icon: any;
  title: string;
  description: string;
  features: string[];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isHovered, setIsHovered] = useState(false);

  // Pour l'effet de parallaxe au scroll
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const yOffset = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const impactStatements = [
    "Transform vision into viral concepts",
    "Production that captivates and converts",
    "Strategic ad spend, exponential returns",
    "Data-driven refinement for peak performance",
    "Holistic growth architecture for scale"
  ];

  const stats = [
    { label: 'Market Impact', value: 'High' },
    { label: 'Retention', value: '94%' },
    { label: 'Efficiency', value: '+45%' },
    { label: 'ROI Focus', value: '100%' },
    { label: 'Scale Potential', value: 'Infinite' }
  ];

  return (
    <section
      ref={ref}
      className={`py-24 lg:py-40 relative overflow-hidden ${index % 2 === 1 ? 'bg-white/[0.01]' : 'bg-transparent'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow Effect Dynamique */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            opacity: isHovered ? 0.15 : 0.05,
            x: isHovered ? (index % 2 === 0 ? 50 : -50) : 0,
          }}
          className={`absolute ${index % 2 === 0 ? '-left-24' : '-right-24'} top-1/4 w-[600px] h-[600px] bg-[#C6A85A]/20 rounded-full blur-[120px]`}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-24`}>
          
          {/* Texte - Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[#C6A85A] font-bold text-sm tracking-[0.3em] uppercase">Service 0{index + 1}</span>
              <div className="h-px w-12 bg-[#C6A85A]/30" />
            </div>

            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter text-white">
              {title}<span className="text-[#C6A85A]">.</span>
            </h2>

            <div className="inline-block px-6 py-3 rounded-xl bg-[#C6A85A]/10 border border-[#C6A85A]/20 mb-8">
              <p className="text-[#C6A85A] font-medium italic">
                "{impactStatements[index]}"
              </p>
            </div>

            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-12 font-light">
              {description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center gap-3 group/item"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover/item:border-[#C6A85A]/50 transition-colors">
                    <Check className="w-4 h-4 text-[#C6A85A]" />
                  </div>
                  <span className="text-gray-300 text-sm font-medium tracking-wide">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual - Side */}
          <motion.div
            style={{ y: yOffset }} // Effet de parallaxe
            className="flex-1 w-full"
          >
            <div className="relative aspect-square max-w-[500px] mx-auto group">
              {/* Floating Stat Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 z-20 bg-black/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl"
              >
                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold">{stats[index].label}</p>
                <p className="text-2xl font-black text-[#C6A85A]">{stats[index].value}</p>
              </motion.div>

              {/* Main Visual Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C6A85A]/20 to-transparent rounded-[3rem] rotate-3 scale-95 transition-transform group-hover:rotate-0 duration-700" />
              <div className="relative h-full bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/20 rounded-[3rem] backdrop-blur-md flex items-center justify-center overflow-hidden shadow-2xl">
                <Icon className="w-40 h-40 text-white opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700" />
                
                {/* Glass Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-50" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// --- PAGE PRINCIPALE ---
export default function ServicesPage() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const services = [
    { icon: Sparkles, title: t.services.idea.title, description: t.services.idea.description, features: t.services.idea.features },
    { icon: Camera, title: t.services.content.title, description: t.services.content.description, features: t.services.content.features },
    { icon: Megaphone, title: t.services.media.title, description: t.services.media.description, features: t.services.media.features },
    { icon: BarChart, title: t.services.optimization.title, description: t.services.optimization.description, features: t.services.optimization.features },
    { icon: Rocket, title: t.services.strategy.title, description: t.services.strategy.description, features: t.services.strategy.features },
  ];

  return (
    <div className="bg-black text-white selection:bg-[#C6A85A] selection:text-black">
      
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* Background Texture & Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#C6A85A10_0%,_transparent_70%)]" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
              <Zap size={14} className="text-[#C6A85A]" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase">{t.services.hero.badge || "Our Expertise"}</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-8 tracking-tighter uppercase leading-[0.85]">
              The <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-[#C6A85A]">Blueprint</span><br/>
              <span className="font-light italic text-white/90">of Growth</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed mb-12">
              {t.services.hero.subtitle}
            </p>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="flex flex-col items-center gap-4"
            >
              <span className="text-[10px] tracking-[0.4em] text-gray-500 uppercase">Discover Services</span>
              <div className="w-px h-24 bg-gradient-to-b from-[#C6A85A] to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- SERVICES LOOP --- */}
      <div className="relative">
        {services.map((service, index) => (
          <ServiceSection key={index} {...service} index={index} />
        ))}
      </div>

      {/* --- FINAL CTA SECTION --- */}
      <section className="py-40 relative overflow-hidden bg-[#050505]">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center p-12 md:p-24 rounded-[4rem] bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 relative overflow-hidden"
          >
            {/* Décor interne */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C6A85A]/10 blur-[100px] -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-none tracking-tighter">
              Ready to redefine your <br/>
              <span className="text-[#C6A85A] italic font-light">Digital Presence?</span>
            </h2>
            
            <Link href="/contact" className="inline-block group">
              <Button
                size="lg"
                className="bg-[#C6A85A] text-black hover:bg-white hover:scale-105 transition-all duration-500 text-xl px-14 py-9 rounded-2xl font-black group shadow-[0_0_30px_rgba(198,168,90,0.3)]"
              >
                {t.services.cta.button}
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={24} />
              </Button>
            </Link>

            <div className="mt-16 flex flex-wrap justify-center gap-x-12 gap-y-4 opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700">
               {/* Ici vous pouvez mettre des logos de partenaires ou des tags */}
               <span className="text-xs font-bold tracking-widest uppercase italic font-serif">Luxury Performance</span>
               <span className="text-xs font-bold tracking-widest uppercase italic font-serif">Creative Excellence</span>
               <span className="text-xs font-bold tracking-widest uppercase italic font-serif">Data Driven</span>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}