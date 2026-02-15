
import React from 'react';
import { TranslationDictionary, Locale } from '../types';
import { Droplets, Zap, Wind, Eraser, Wrench, Paintbrush, Hammer, ChevronRight, ChevronLeft } from 'lucide-react';

interface ServicesProps {
  t: TranslationDictionary;
  lang: Locale;
  onBookService: (service: string) => void;
}

const Services: React.FC<ServicesProps> = ({ t, lang, onBookService }) => {
  const items = [
    { id: 'Plumbing', icon: <Droplets className="text-blue-500" />, title: t.bookingForm.servicePlumbing, desc: lang === 'ar' ? "تسريب مياه، سباكة حمامات ومطابخ، صيانة مواسير." : "Water leaks, bathroom & kitchen plumbing, pipe maintenance." },
    { id: 'Electricity', icon: <Zap className="text-yellow-500" />, title: t.bookingForm.serviceElectricity, desc: lang === 'ar' ? "تأسيس كهرباء، صيانة كشافات، حل مشاكل الماس الكهربائي." : "Electrical wiring, lighting maintenance, fixing short circuits." },
    { id: 'AC', icon: <Wind className="text-cyan-500" />, title: t.bookingForm.serviceAC, desc: lang === 'ar' ? "شحن فريون، تنظيف تكييف، صيانة دورية قبل الصيف." : "Freon charging, AC cleaning, pre-summer maintenance." },
    { id: 'Cleaning', icon: <Eraser className="text-purple-500" />, title: t.bookingForm.serviceCleaning, desc: lang === 'ar' ? "تنظيف عميق للمنازل، غسيل سجاد وأنتريهات." : "Deep house cleaning, carpet & sofa washing." },
    { id: 'Maintenance', icon: <Wrench className="text-orange-500" />, title: t.bookingForm.serviceMaintenance, desc: lang === 'ar' ? "تصليح أجهزة منزلية وأعطال عامة بالمنزل." : "Appliance repair and general home malfunctions." },
    { id: 'Painting', icon: <Paintbrush className="text-pink-500" />, title: t.bookingForm.servicePainting, desc: lang === 'ar' ? "دهانات حوائط، ديكورات، وورق حائط حديث." : "Wall painting, decorations, and modern wallpaper." },
    { id: 'Carpentry', icon: <Hammer className="text-amber-700" />, title: t.bookingForm.serviceCarpentry, desc: lang === 'ar' ? "فك وتركيب أثاث، تصليح غرف نوم ومطابخ." : "Furniture assembly, bedroom & kitchen repairs." },
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900 scroll-mt-16 sm:scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            {t.services}
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="group flex flex-col p-6 rounded-3xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20 hover:bg-white dark:hover:bg-gray-800 transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-900 shadow-sm flex items-center justify-center mb-4 text-2xl">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {item.desc}
              </p>
              
              <button 
                onClick={() => onBookService(item.id)}
                className="mt-auto w-full py-3 bg-white dark:bg-gray-900 border border-primary/20 text-primary dark:text-blue-400 font-bold rounded-xl flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition-all shadow-sm active:scale-95"
              >
                {t.ctaBook}
                {lang === 'ar' ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
