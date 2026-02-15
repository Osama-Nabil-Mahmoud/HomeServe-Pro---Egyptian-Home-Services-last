import React, { useState, useEffect } from 'react';
import { TranslationDictionary, Locale, BookingData } from '../types';
import { MessageSquare } from 'lucide-react';

interface BookingFormProps {
  t: TranslationDictionary;
  lang: Locale;
  initialService?: string;
}

const BookingForm: React.FC<BookingFormProps> = ({ t, lang, initialService }) => {
  const [formData, setFormData] = useState<BookingData>({
    service: '',
    urgency: 'Normal',
    name: '',
    phone: '',
    address: '',
    preferredTime: '',
    notes: ''
  });

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const servicesList = [
    { value: 'Plumbing', label: t.bookingForm.servicePlumbing },
    { value: 'Electricity', label: t.bookingForm.serviceElectricity },
    { value: 'AC', label: t.bookingForm.serviceAC },
    { value: 'Cleaning', label: t.bookingForm.serviceCleaning },
    { value: 'Maintenance', label: t.bookingForm.serviceMaintenance },
    { value: 'Painting', label: t.bookingForm.servicePainting },
    { value: 'Carpentry', label: t.bookingForm.serviceCarpentry }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    return formData.name && formData.phone && formData.service;
  };

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      alert(lang === 'ar' ? 'من فضلك املأ البيانات الأساسية (الاسم، الموبايل، والخدمة)' : 'Please fill required fields (Name, Phone, Service)');
      return;
    }

    const serviceLabel = servicesList.find(s => s.value === formData.service)?.label || formData.service;
    const urgencyLabel = formData.urgency === 'Emergency' ? t.bookingForm.urgencyEmergency : t.bookingForm.urgencyNormal;

    const message = encodeURIComponent(
      `${lang === 'ar' ? 'طلب صيانة جديد' : 'New Maintenance Request'}\n` +
      `--------------------------\n` +
      `${t.bookingForm.serviceLabel}: ${serviceLabel}\n` +
      `${t.bookingForm.urgencyLabel}: ${urgencyLabel}\n` +
      `${t.bookingForm.nameLabel}: ${formData.name}\n` +
      `${t.bookingForm.phoneLabel}: ${formData.phone}\n` +
      `${t.bookingForm.addressLabel}: ${formData.address || 'N/A'}\n` +
      `${t.bookingForm.timeLabel}: ${formData.preferredTime || 'N/A'}\n` +
      `${t.bookingForm.notesLabel}: ${formData.notes || 'N/A'}\n` +
      `URL: ${window.location.href}`
    );
    window.open(`https://wa.me/201210285859?text=${message}`, '_blank');
  };

  return (
    <form className="space-y-4 w-full" onSubmit={handleWhatsApp}>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.serviceLabel} *</label>
          <select 
            name="service" 
            value={formData.service} 
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
            required
          >
            <option value="">{t.bookingForm.selectPlaceholder}</option>
            {servicesList.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.urgencyLabel}</label>
          <select 
            name="urgency" 
            value={formData.urgency} 
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
          >
            <option value="Normal">{t.bookingForm.urgencyNormal}</option>
            <option value="Emergency">{t.bookingForm.urgencyEmergency}</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.nameLabel} *</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleInputChange}
            placeholder={lang === 'ar' ? 'محمد أحمد' : 'Full Name'}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.phoneLabel} *</label>
          <input 
            type="tel" 
            name="phone" 
            value={formData.phone} 
            onChange={handleInputChange}
            placeholder="01xxxxxxxxx"
            dir="ltr"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none text-right"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.addressLabel}</label>
        <input 
          type="text" 
          name="address" 
          value={formData.address} 
          onChange={handleInputChange}
          placeholder={lang === 'ar' ? 'التجمع الخامس، شارع التسعين' : 'Address area'}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.timeLabel}</label>
          <input 
            type="text" 
            name="preferredTime" 
            value={formData.preferredTime} 
            onChange={handleInputChange}
            placeholder={lang === 'ar' ? 'بكرة الساعة ١٠' : 'e.g. Tomorrow 10am'}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
        <div className="flex items-end">
          <button 
            type="submit"
            className="w-full py-4 bg-green-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-xl shadow-green-600/20 active:scale-95"
          >
            <MessageSquare size={20} />
            {t.bookingForm.btnWhatsApp}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold mb-1 opacity-80">{t.bookingForm.notesLabel}</label>
        <textarea 
          name="notes" 
          rows={3}
          value={formData.notes} 
          onChange={handleInputChange}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-primary outline-none resize-none"
        />
      </div>
    </form>
  );
};

export default BookingForm;