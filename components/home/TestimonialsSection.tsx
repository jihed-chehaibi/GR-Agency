'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function TestimonialsSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const testimonials = [
    { text: t.home.testimonials.testimonial1.text, author: t.home.testimonials.testimonial1.author, position: t.home.testimonials.testimonial1.position },
    { text: t.home.testimonials.testimonial2.text, author: t.home.testimonials.testimonial2.author, position: t.home.testimonials.testimonial2.position },
    { text: t.home.testimonials.testimonial3.text, author: t.home.testimonials.testimonial3.author, position: t.home.testimonials.testimonial3.position },
  ];

  return (
    <section ref={ref} className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Ornement d'arrière-plan - Cercle doré diffus */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C6A85A]/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">
              {t.home.testimonials.title}
            </span>
          </h2>
          <p className="text-lg text-[#C6A85A]/80 font-light tracking-widest uppercase italic">
            {t.home.testimonials.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative h-full"
            >
              {/* Effet de lueur arrière au hover */}
              <div className={`absolute inset-0 bg-[#C6A85A]/10 rounded-[2rem] blur-2xl transition-opacity duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}`} />

              <div className={`relative h-full flex flex-col p-10 rounded-[2rem] border transition-all duration-500 ${
                hoveredIndex === index 
                ? 'bg-gradient-to-br from-black to-[#1a1a1a] border-[#C6A85A]/40 -translate-y-2' 
                : 'bg-white/[0.03] border-white/5'
              }`}>
                
                {/* Icônes de notation */}
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#C6A85A]" fill="#C6A85A" />
                  ))}
                </div>

                <Quote className={`w-10 h-10 mb-6 transition-colors duration-500 ${hoveredIndex === index ? 'text-[#C6A85A]' : 'text-white/10'}`} />

                <blockquote className="text-gray-300 text-lg leading-relaxed mb-10 flex-grow font-light italic">
                  "{testimonial.text}"
                </blockquote>

                <div className="mt-auto flex items-center gap-4">
                  {/* Avatar Placeholder avec initiales ou cercle doré */}
                  <div className="w-12 h-12 rounded-full border border-[#C6A85A]/30 flex items-center justify-center bg-[#C6A85A]/10 text-[#C6A85A] font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <cite className="not-italic font-bold text-white block text-base">
                      {testimonial.author}
                    </cite>
                    <span className="text-[#C6A85A] text-xs uppercase tracking-widest font-medium">
                      {testimonial.position}
                    </span>
                  </div>
                </div>

                {/* Reflet de carte (Glossy) */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-white/5 to-transparent pointer-events-none opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}