'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 border border-[#C6A85A]/20 rounded-lg p-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage('fr')}
        className={`text-sm font-medium transition-all ${
          language === 'fr'
            ? 'bg-[#C6A85A] text-black hover:bg-[#C6A85A]/90'
            : 'text-gray-400 hover:text-white hover:bg-transparent'
        }`}
      >
        FR
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage('en')}
        className={`text-sm font-medium transition-all ${
          language === 'en'
            ? 'bg-[#C6A85A] text-black hover:bg-[#C6A85A]/90'
            : 'text-gray-400 hover:text-white hover:bg-transparent'
        }`}
      >
        EN
      </Button>
    </div>
  );
}
