
import React from 'react';
import { TranslationDictionary, Locale } from '../types';
import BookingForm from './BookingForm';
import { CheckCircle, ShieldCheck, Clock } from 'lucide-react';

interface HeroProps {
  t: TranslationDictionary;
  lang: Locale;
}

const Hero: React.FC<HeroProps> = ({ t, lang }) => {
  return (
    <div id="hero" className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900 pt-10 pb-12 sm:pt-24 sm:pb-24">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-bold text-sm">
            <ShieldCheck size={16} />
            {t.tagline}
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black text-gray-900 dark:text-white leading-tight">
            {t.heroTitle}
          </h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl">
            {t.heroSub}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-accent" size={20} />
              <span className="font-semibold text-sm">{t.heroBullets.warranty}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="text-accent" size={20} />
              <span className="font-semibold text-sm">{t.heroBullets.pricing}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="text-accent" size={20} />
              <span className="font-semibold text-sm">{t.heroBullets.timing}</span>
            </div>
          </div>
        </div>

        <div className="relative scroll-mt-24" id="booking-section">
          <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-3xl -rotate-2"></div>
          <div className="relative bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold">{t.bookingForm.title}</h3>
            </div>
            <BookingForm t={t} lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
