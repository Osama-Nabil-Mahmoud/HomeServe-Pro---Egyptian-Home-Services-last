import { TranslationDictionary } from '../types';

export const translations: Record<'ar' | 'en', TranslationDictionary> = {
  ar: {
    brandName: "هوم سيرف برو",
    tagline: "صيانة بيتك.. في إيد أمينة",
    heroTitle: "محتاج فني شاطر ومضمون؟",
    heroSub: "بنقدم لك أفضل خدمات الصيانة المنزلية في مصر. سباكة، كهرباء، تكييف، وأكتر.. بلمسة زرار.",
    heroBullets: {
      warranty: "ضمان على الشغل",
      pricing: "أسعار واضحة",
      timing: "مواعيد دقيقة"
    },
    ctaBook: "احجز خدمتك دلوقتي",
    services: "خدماتنا",
    howItWorks: "إزاي بنشتغل؟",
    contactUs: "تواصل معنا",
    bookingForm: {
      title: "بيانات الحجز",
      serviceLabel: "نوع الخدمة",
      urgencyLabel: "درجة الاستعجال",
      nameLabel: "الاسم بالكامل",
      phoneLabel: "رقم الموبايل",
      addressLabel: "العنوان / المنطقة",
      timeLabel: "الموعد المفضل",
      notesLabel: "ملاحظات إضافية",
      btnWhatsApp: "احجز عبر واتساب",
      urgencyEmergency: "طوارئ (فوري)",
      urgencyNormal: "عادي (في أقرب وقت)",
      servicePlumbing: "سباكة",
      serviceElectricity: "كهرباء",
      serviceAC: "تكييف وتبريد",
      serviceCleaning: "تنظيف منزل",
      serviceMaintenance: "صيانة عامة",
      servicePainting: "نقاشة ودهانات",
      serviceCarpentry: "نجارة",
      selectPlaceholder: "-- اختر --"
    },
    footer: {
      rights: "جميع الحقوق محفوظة © ٢٠٢٤ هوم سيرف برو",
      about: "إحنا فريق من المتخصصين بنسعى لتوفير أعلى جودة في صيانة المنازل المصرية بكل أمانة واحترافية.",
      slogan: "Professional Home Services in Egypt",
    }
  },
  en: {
    brandName: "HomeServe Pro",
    tagline: "Your Home Maintenance Partner",
    heroTitle: "Looking for a reliable technician?",
    heroSub: "The best home services in Egypt. Plumbing, Electricity, AC, and more at your fingertips.",
    heroBullets: {
      warranty: "Work warranty",
      pricing: "Transparent pricing",
      timing: "On-time visits"
    },
    ctaBook: "Book Your Service Now",
    services: "Our Services",
    howItWorks: "How It Works",
    contactUs: "Contact Us",
    bookingForm: {
      title: "Booking Details",
      serviceLabel: "Service Type",
      urgencyLabel: "Urgency Level",
      nameLabel: "Full Name",
      phoneLabel: "Phone Number",
      addressLabel: "Address / Area",
      timeLabel: "Preferred Time",
      notesLabel: "Additional Notes",
      btnWhatsApp: "Book via WhatsApp",
      urgencyEmergency: "Emergency",
      urgencyNormal: "Normal",
      servicePlumbing: "Plumbing",
      serviceElectricity: "Electricity",
      serviceAC: "AC Maintenance",
      serviceCleaning: "Cleaning",
      serviceMaintenance: "General Maintenance",
      servicePainting: "Painting",
      serviceCarpentry: "Carpentry",
      selectPlaceholder: "-- Select --"
    },
    footer: {
      rights: "All rights reserved © 2024 HomeServe Pro",
      about: "We are a team of professionals dedicated to providing high-quality home maintenance in Egypt with integrity.",
      slogan: "Professional Home Services in Egypt",
    }
  }
};