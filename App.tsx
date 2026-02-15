
import React, { useState, useEffect, useMemo } from 'react';
import { translations } from './lib/i18n';
import { Locale } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import { X } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Locale>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as Locale;
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

    if (savedLang) setLang(savedLang);
    const initialTheme = savedTheme || systemTheme;
    setTheme(initialTheme);
    
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
    document.documentElement.dir = (savedLang || 'ar') === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = savedLang || 'ar';
  }, []);

  const toggleLang = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleOpenBooking = (service?: string) => {
    if (service) setSelectedService(service);
    else setSelectedService('');
    setIsModalOpen(true);
  };

  const t = useMemo(() => translations[lang], [lang]);

  return (
    <div className={`min-h-screen flex flex-col ${lang === 'ar' ? 'font-cairo' : 'font-inter'}`}>
      <Header 
        lang={lang} 
        toggleLang={toggleLang} 
        theme={theme} 
        toggleTheme={toggleTheme} 
        t={t} 
        onBookClick={() => handleOpenBooking()}
      />
      
      <main className="flex-grow">
        <Hero t={t} lang={lang} />
        
        <Services t={t} lang={lang} onBookService={(s) => handleOpenBooking(s)} />
      </main>

      <Footer t={t} lang={lang} />

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-white dark:bg-gray-800 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-xl font-bold text-primary dark:text-blue-400">
                {t.bookingForm.title}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 max-h-[80vh] overflow-y-auto">
              <BookingForm t={t} lang={lang} initialService={selectedService} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
