'use client';

import Link from 'next/link';
import { Instagram, Linkedin, Facebook, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import Logo from '../public/GR-LOGO-ICON-PNG.png'; 
import Image from 'next/image';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: t.footer.links.services, href: '/services' },
      { name: t.footer.links.packages, href: '/packages' },
    ],
    agency: [
      { name: t.footer.links.about, href: '/about' },
      { name: t.footer.links.contact, href: '/contact' },
    ]
  };

  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#C6A85A]/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Column - Logo & Tagline */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-4 group cursor-default">
              {/* Conteneur du Logo avec taille fixe */}
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image 
                  src={Logo}
                  alt="GR Agency Logo" 
                  width={48} // Taille explicite pour éviter le layout shift
                  height={48}
                  className="object-contain transition-transform duration-500 group-hover:scale-110"
                  priority
                />
              </div>
              
              {/* Texte de l'agence */}
              <div className="flex flex-col justify-center">
                <span className="text-2xl font-bold tracking-tighter text-[#C6A85A] uppercase leading-none">
                  GR <span className="font-light text-gray-400">Agency</span>
                  <span className="text-[#C6A85A]">.</span>
                </span>
              </div>
            </div>
            
            <p className="text-gray-400 text-lg max-w-sm leading-relaxed font-light">
              {t.footer.tagline}
            </p>

            <div className="space-y-2 pt-4">
              <p className="text-[#C6A85A] font-medium flex items-center gap-2 uppercase text-xs tracking-[0.3em]">
                Location
              </p>
              <p className="text-white font-light opacity-80">{t.footer.location}</p>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8 pt-2">
            <div>
              <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.3em] mb-10 opacity-50">{t.nav.services}</h3>
              <ul className="space-y-5">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-[#C6A85A] flex items-center group transition-all duration-300">
                      <span className="text-sm font-light">{link.name}</span>
                      <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.3em] mb-10 opacity-50">{t.nav.about}</h3>
              <ul className="space-y-5">
                {footerLinks.agency.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-[#C6A85A] flex items-center group transition-all duration-300">
                      <span className="text-sm font-light">{link.name}</span>
                      <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-3 space-y-10">
            <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.3em] mb-8 opacity-50">Connect</h3>
            <div className="flex gap-5">
              {[
                { icon: Instagram, href: "https://instagram.com/gragency" },
                { icon: Linkedin, href: "https://linkedin.com/company/gragency" },
                { icon: Facebook, href: "https://facebook.com/gragency" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:border-[#C6A85A] hover:bg-[#C6A85A] hover:text-black transition-all duration-500"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
            <div className="inline-block px-4 py-2 rounded-lg bg-white/5 border border-white/10">
              <p className="text-[10px] text-[#C6A85A] font-bold tracking-widest uppercase italic">@gragency_official</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-600 tracking-[0.2em] uppercase">
            © {currentYear} GR Agency — {t.footer.rights}
          </p>
          
          <div className="flex gap-8">
            <Link href="/privacy" className="text-[10px] uppercase tracking-[0.2em] text-gray-600 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-[10px] uppercase tracking-[0.2em] text-gray-600 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}