
import React from 'react';
import { Locale, TranslationDictionary } from '../types';
import { Sun, Moon, Languages, Phone } from 'lucide-react';

interface HeaderProps {
  lang: Locale;
  toggleLang: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  t: TranslationDictionary;
  onBookClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ lang, toggleLang, theme, toggleTheme, t, onBookClick }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Accounting for sticky header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
            H
          </div>
          <span className="text-xl font-black text-primary dark:text-blue-400 tracking-tight">
            {t.brandName}
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="#services" 
            onClick={(e) => handleNavClick(e, 'services')}
            className="font-semibold text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 transition-colors"
          >
            {t.services}
          </a>
          <a 
            href="#booking-section" 
            onClick={(e) => handleNavClick(e, 'booking-section')}
            className="font-semibold text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 transition-colors"
          >
            {t.bookingForm.title}
          </a>
          <a href={`tel:+201210285859`} className="flex items-center gap-2 text-secondary font-bold">
            <Phone size={18} />
            <span dir="ltr">01210285859</span>
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          
          <button 
            onClick={toggleLang}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold"
          >
            <Languages size={18} />
            <span>{lang === 'ar' ? 'English' : 'عربي'}</span>
          </button>
          
          <button 
            onClick={onBookClick}
            className="hidden sm:block px-4 py-2 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-transform active:scale-95 shadow-lg shadow-primary/20"
          >
            {t.ctaBook}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
