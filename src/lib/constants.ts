export const CLINIC = {
  name: "Plaza Dental Care",
  nameAr: "مركز بلازا لرعاية الأسنان",
  tagline: "Expert Dental Care for Your Healthiest Smile",
  taglineAr: "رعاية أسنان خبيرة لابتسامة أكثر صحة",
  description:
    "Premium dental clinic in Alexandria offering general, cosmetic, and restorative dentistry with advanced technology and compassionate care.",
  descriptionAr:
    "عيادة أسنان متميزة في الإسكندرية تقدم خدمات طب الأسنان العامة والتجميلية والترميمية بأحدث التقنيات والرعاية الرحيمة.",
  phone: "+20 123 456 7890",
  phoneEmergency: "+20 123 456 7899",
  whatsapp: "+201234567890",
  email: "info@plazadentalcare.com",
  address: {
    line1: "Al-Ajami, Abou Youssef",
    line1Ar: "العجمي، أبو يوسف",
    line2: "Alexandria-Marsa Matrouh Road",
    line2Ar: "طريق الإسكندرية مطروح",
    landmark: "In front of Fathalla",
    landmarkAr: "أمام فتح الله",
    city: "Alexandria",
    cityAr: "الإسكندرية",
    governorate: "Alexandria Governorate",
    governorateAr: "محافظة الإسكندرية",
    country: "Egypt",
    countryAr: "مصر",
  },
  coordinates: {
    lat: 31.145,
    lng: 29.818,
  },
  hours: [
    { day: "Sat - Thu", dayAr: "السبت - الخميس", hours: "9:00 AM - 9:00 PM", hoursAr: "٩:٠٠ ص - ٩:٠٠ م" },
    { day: "Friday", dayAr: "الجمعة", hours: "2:00 PM - 9:00 PM", hoursAr: "٢:٠٠ م - ٩:٠٠ م" },
  ],
  foundedYear: 2015,
  totalPatients: 15000,
  totalProcedures: 45000,
  yearsExperience: 10,
  certifications: [
    "Egyptian Dental Association",
    "International Dental Implant Association",
    "American Academy of Cosmetic Dentistry",
  ],
  socialMedia: {
    facebook: "https://facebook.com/plazadentalcare",
    instagram: "https://instagram.com/plazadentalcare",
    youtube: "https://youtube.com/@plazadentalcare",
  },
} as const;

export const COLORS = {
  primary: "#0D9488",
  primaryDark: "#0F766E",
  primaryLight: "#14B8A6",
  accent: "#F59E0B",
  accentDark: "#D97706",
  background: "#FFFFFF",
  neutral: "#F8FAFC",
  neutralDark: "#E2E8F0",
  text: "#0F172A",
  textLight: "#64748B",
  textMuted: "#94A3B8",
  success: "#10B981",
  error: "#EF4444",
  warning: "#F59E0B",
  white: "#FFFFFF",
} as const;

export const SEO_DEFAULTS = {
  siteUrl: "https://plaza-dental-care.vercel.app",
  siteName: "Plaza Dental Care | مركز بلازا لرعاية الأسنان",
  siteNameAr: "مركز بلازا لرعاية الأسنان | Plaza Dental Care",
  locale: "en",
  localeAr: "ar",
  twitterHandle: "@plazadentalcare",
} as const;
