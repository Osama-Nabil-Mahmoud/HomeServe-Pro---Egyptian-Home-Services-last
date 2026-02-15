export type Locale = 'ar' | 'en';

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSub: string;
  heroBullets: {
    warranty: string;
    pricing: string;
    timing: string;
  };
  ctaBook: string;
  services: string;
  howItWorks: string;
  contactUs: string;
  bookingForm: {
    title: string;
    serviceLabel: string;
    urgencyLabel: string;
    nameLabel: string;
    phoneLabel: string;
    addressLabel: string;
    timeLabel: string;
    notesLabel: string;
    btnWhatsApp: string;
    urgencyEmergency: string;
    urgencyNormal: string;
    servicePlumbing: string;
    serviceElectricity: string;
    serviceAC: string;
    serviceCleaning: string;
    serviceMaintenance: string;
    servicePainting: string;
    serviceCarpentry: string;
    selectPlaceholder: string;
  };
  footer: {
    rights: string;
    about: string;
    slogan: string;
  };
}

export interface BookingData {
  service: string;
  urgency: string;
  name: string;
  phone: string;
  address: string;
  preferredTime: string;
  notes: string;
}