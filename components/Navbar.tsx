'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Button } from '@/components/ui/button';
import Logo from '../public/GR-LOGO-ICON-PNG.png'; // Assurez-vous que le chemin vers votre logo est correct

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/services', label: t.nav.services },
    { href: '/packages', label: t.nav.packages },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-lg border-b border-[#C6A85A]/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-24">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-14 h-16 transition-transform duration-300 group-hover:scale-105">
              {/* Assurez-vous de placer votre image dans le dossier public/ (ex: public/logo.jpg) */}
              <Image 
                src={Logo}
                alt="GR Agency Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              
              <span className="text-xl font-light tracking-[0.2em] text-gray-300 uppercase mt-1">
                <span className="text-xl font-bold tracking-widest text-[#C6A85A] uppercase leading-none">
                GR
              </span>-Agency
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm uppercase tracking-wider font-medium transition-colors py-2 group ${
                  pathname === link.href ? 'text-[#C6A85A]' : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.label}
                {/* Animation de soulignement doré */}
                <span 
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C6A85A] transform origin-left transition-transform duration-300 ${
                    pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} 
                />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            <LanguageToggle />
            {/* Optionnel : un bouton "Contactez-nous" en or */}
            <Button className="bg-[#C6A85A] hover:bg-[#a68a45] text-black font-semibold rounded-full py-2 px-6">
              Let's Talk
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-[#C6A85A] hover:bg-[#C6A85A]/10 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden bg-black/98 backdrop-blur-xl border-t border-[#C6A85A]/20 ${
          isMobileMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container mx-auto px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-3 text-sm tracking-widest uppercase font-medium transition-colors border-b border-white/5 ${
                pathname === link.href ? 'text-[#C6A85A]' : 'text-gray-400 hover:text-[#C6A85A]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6 flex justify-between items-center">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}