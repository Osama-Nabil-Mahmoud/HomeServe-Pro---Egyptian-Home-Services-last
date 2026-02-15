
import React from 'react';
import { TranslationDictionary, Locale } from '../types';
import { Facebook, Instagram, Twitter, Phone, Mail } from 'lucide-react';

interface FooterProps {
  t: TranslationDictionary;
  lang: Locale;
}

const Footer: React.FC<FooterProps> = ({ t, lang }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-lg">H</div>
              <span className="text-2xl font-black">{t.brandName}</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              {t.footer.about}
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.orange.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.orange.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.orange.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-primary">{t.services}</h4>
            <ul className="grid grid-cols-2 gap-y-3 text-sm text-gray-400 cursor-default">
              <li className="text-right">{t.bookingForm.servicePlumbing}</li>
              <li className="text-right">{t.bookingForm.serviceElectricity}</li>
              <li className="text-right">{t.bookingForm.serviceAC}</li>
              <li className="text-right">{t.bookingForm.servicePainting}</li>
              <li className="text-right">{t.bookingForm.serviceCleaning}</li>
              <li className="text-right">{t.bookingForm.serviceMaintenance}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-secondary">{t.contactUs}</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <a href="tel:+201210285859" dir="ltr" className="hover:text-white transition-colors">01210285859</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <a href="mailto:osamanabilmahmoud98@gmail.com" className="hover:text-white transition-colors">osamanabilmahmoud98@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>{t.footer.rights}</p>
          <p className="italic font-inter">{t.footer.slogan}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
