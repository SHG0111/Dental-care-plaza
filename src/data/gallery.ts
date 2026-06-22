export interface GalleryItem {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  beforeImage: string;
  afterImage: string;
  category: string;
  categoryAr: string;
  dentistName: string;
  dentistNameAr: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Full Smile Makeover with Veneers",
    titleAr: "تحول كامل للابتسامة بالقشور التجميلية",
    description: "Complete transformation using 8 porcelain veneers to correct discoloration, gaps, and uneven teeth.",
    descriptionAr: "تحول كامل باستخدام ٨ قشور بورسلين لتصحيح تغير اللون والفجوات والأسنان غير المنتظمة.",
    beforeImage: "/images/gallery/before-1.jpg",
    afterImage: "/images/gallery/after-1.jpg",
    category: "Veneers",
    categoryAr: "القشور التجميلية",
    dentistName: "Dr. Karim Ali",
    dentistNameAr: "د. كريم علي",
  },
  {
    id: "g2",
    title: "Single Dental Implant Restoration",
    titleAr: "ترميم زراعة سن واحدة",
    description: "Replacement of a missing molar with a single dental implant and custom porcelain crown.",
    descriptionAr: "استبدال ضرس مفقود بزراعة سن واحدة وتاج بورسلين مخصص.",
    beforeImage: "/images/gallery/before-2.jpg",
    afterImage: "/images/gallery/after-2.jpg",
    category: "Implants",
    categoryAr: "الزراعات",
    dentistName: "Dr. Ahmed Hassan",
    dentistNameAr: "د. أحمد حسن",
  },
  {
    id: "g3",
    title: "Full Mouth Rehabilitation",
    titleAr: "إعادة تأهيل الفم الكامل",
    description: "Comprehensive full mouth reconstruction combining implants, crowns, and veneers.",
    descriptionAr: "إعادة بناء شاملة للفم بالكامل تجمع بين الزراعات والتيجان والقشور.",
    beforeImage: "/images/gallery/before-3.jpg",
    afterImage: "/images/gallery/after-3.jpg",
    category: "Restorative",
    categoryAr: "الترميم",
    dentistName: "Dr. Ahmed Hassan & Dr. Karim Ali",
    dentistNameAr: "د. أحمد حسن ود. كريم علي",
  },
  {
    id: "g4",
    title: "Teeth Whitening Transformation",
    titleAr: "تحول تبييض الأسنان",
    description: "Professional in-office whitening treatment resulting in 7-shade improvement.",
    descriptionAr: "علاج تبييض احترافي في العيادة أدى إلى تحسن بمقدار ٧ درجات.",
    beforeImage: "/images/gallery/before-4.jpg",
    afterImage: "/images/gallery/after-4.jpg",
    category: "Whitening",
    categoryAr: "التبييض",
    dentistName: "Dr. Nour Ibrahim",
    dentistNameAr: "د. نور إبراهيم",
  },
  {
    id: "g5",
    title: "Orthodontic Treatment with Clear Aligners",
    titleAr: "علاج تقويم الأسنان بالتقويم الشفاف",
    description: "Crowded teeth corrected using clear aligner therapy over 12 months.",
    descriptionAr: "تصحيح الأسنان المزدحمة باستخدام العلاج بالتقويم الشفاف على مدى ١٢ شهرًا.",
    beforeImage: "/images/gallery/before-5.jpg",
    afterImage: "/images/gallery/after-5.jpg",
    category: "Orthodontics",
    categoryAr: "تقويم الأسنان",
    dentistName: "Dr. Sarah Mahmoud",
    dentistNameAr: "د. سارة محمود",
  },
  {
    id: "g6",
    title: "Porcelain Crown Restoration",
    titleAr: "ترميم بتاج البورسلين",
    description: "Severely decayed tooth restored with a custom porcelain crown for strength and aesthetics.",
    descriptionAr: "سن مسوس بشدة تم ترميمه بتاج بورسلين مخصص للقوة والجماليات.",
    beforeImage: "/images/gallery/before-6.jpg",
    afterImage: "/images/gallery/after-6.jpg",
    category: "Crowns",
    categoryAr: "التيجان",
    dentistName: "Dr. Karim Ali",
    dentistNameAr: "د. كريم علي",
  },
];

export const galleryCategories = [
  { id: "all", label: "All", labelAr: "الكل" },
  { id: "veneers", label: "Veneers", labelAr: "القشور التجميلية" },
  { id: "implants", label: "Implants", labelAr: "الزراعات" },
  { id: "restorative", label: "Restorative", labelAr: "الترميم" },
  { id: "whitening", label: "Whitening", labelAr: "التبييض" },
  { id: "orthodontics", label: "Orthodontics", labelAr: "تقويم الأسنان" },
  { id: "crowns", label: "Crowns", labelAr: "التيجان" },
];
