export interface Dentist {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  education: string;
  educationAr: string;
  experience: string;
  experienceAr: string;
  description: string;
  descriptionAr: string;
  image: string;
  specialties: string[];
  specialtiesAr: string[];
  socialLinks?: { facebook?: string; instagram?: string; linkedin?: string };
}

export const dentists: Dentist[] = [
  {
    id: "dr-ahmed-hassan",
    name: "Dr. Ahmed Hassan",
    nameAr: "د. أحمد حسن",
    title: "Chief Dental Surgeon & Implant Specialist",
    titleAr: "كبير جراحي الأسنان وأخصائي الزراعة",
    education: "BDS, MSc in Oral Implantology - Cairo University",
    educationAr: "بكالوريوس طب وجراحة الفم والأسنان، ماجستير في زراعة الفم - جامعة القاهرة",
    experience: "15+ years",
    experienceAr: "أكثر من ١٥ سنة",
    description:
      "Dr. Ahmed Hassan is the founder and lead implant specialist at Plaza Dental Care. With advanced training in implantology and cosmetic dentistry, he has performed over 3,000 successful implant procedures. His gentle approach and commitment to excellence have made him one of the most trusted dentists in Alexandria.",
    descriptionAr:
      "الدكتور أحمد حسن هو المؤسس وأخصائي الزراعة الرئيسي في مركز بلازا لرعاية الأسنان. مع تدريب متقدم في زراعة الأسنان وطب الأسنان التجميلي، أجرى أكثر من ٣٠٠٠ عملية زراعة ناجحة. أسلوبه اللطيف والتزامه بالتميز جعلاه أحد أكثر أطباء الأسنان ثقة في الإسكندرية.",
    image: "/images/dentists/dr-ahmed-hassan.jpg",
    specialties: ["Dental Implants", "Cosmetic Dentistry", "Full Mouth Rehabilitation"],
    specialtiesAr: ["زراعة الأسنان", "طب الأسنان التجميلي", "إعادة تأهيل الفم الكامل"],
    socialLinks: {
      linkedin: "https://linkedin.com/in/drahmedhassan",
    },
  },
  {
    id: "dr-sarah-mahmoud",
    name: "Dr. Sarah Mahmoud",
    nameAr: "د. سارة محمود",
    title: "Orthodontics & Pediatric Dentistry Specialist",
    titleAr: "أخصائية تقويم الأسنان وطب أسنان الأطفال",
    education: "BDS, MSc in Orthodontics - Alexandria University",
    educationAr: "بكالوريوس طب وجراحة الفم والأسنان، ماجستير في تقويم الأسنان - جامعة الإسكندرية",
    experience: "10+ years",
    experienceAr: "أكثر من ١٠ سنوات",
    description:
      "Dr. Sarah Mahmoud specializes in creating beautiful smiles through orthodontic treatment and pediatric dental care. Her warm, patient-centered approach makes both children and adults feel at ease. She stays current with the latest orthodontic techniques including clear aligner therapy.",
    descriptionAr:
      "تتخصص الدكتورة سارة محمود في خلق ابتسامات جميلة من خلال علاج تقويم الأسنان ورعاية أسنان الأطفال. نهجها الدافئ الذي يركز على المريض يجعل الأطفال والبالغين يشعرون بالراحة. تواكب أحدث تقنيات التقويم بما في ذلك العلاج بالتقويم الشفاف.",
    image: "/images/dentists/dr-sarah-mahmoud.jpg",
    specialties: ["Orthodontics", "Pediatric Dentistry", "Clear Aligners"],
    specialtiesAr: ["تقويم الأسنان", "طب أسنان الأطفال", "التقويم الشفاف"],
    socialLinks: {
      instagram: "https://instagram.com/drsarahmahmoud",
    },
  },
  {
    id: "dr-karim-ali",
    name: "Dr. Karim Ali",
    nameAr: "د. كريم علي",
    title: "Cosmetic & Restorative Dentistry Specialist",
    titleAr: "أخصائي طب الأسنان التجميلي والترميمي",
    education: "BDS, MSc in Prosthodontics - Ain Shams University",
    educationAr: "بكالوريوس طب وجراحة الفم والأسنان، ماجستير في الاستعاضات السنية - جامعة عين شمس",
    experience: "12+ years",
    experienceAr: "أكثر من ١٢ سنة",
    description:
      "Dr. Karim Ali is an expert in cosmetic and restorative dentistry with a passion for smile design. His artistic eye and technical precision create stunning, natural-looking results. From porcelain veneers to full mouth reconstructions, Dr. Karim transforms smiles with exceptional craftsmanship.",
    descriptionAr:
      "الدكتور كريم علي خبير في طب الأسنان التجميلي والترميمي ولديه شغف بتصميم الابتسامة. عينه الفنية ودقته التقنية يخلقان نتائج مذهلة وطبيعية المظهر. من قشور البورسلين إلى إعادة بناء الفم بالكامل، يحول الدكتور كريم الابتسامات بحرفية استثنائية.",
    image: "/images/dentists/dr-karim-ali.jpg",
    specialties: ["Veneers", "Crowns & Bridges", "Smile Design", "Full Mouth Reconstruction"],
    specialtiesAr: ["القشور التجميلية", "التيجان والجسور", "تصميم الابتسامة", "إعادة بناء الفم الكامل"],
    socialLinks: {
      facebook: "https://facebook.com/drkarimali",
    },
  },
  {
    id: "dr-nour-ibrahim",
    name: "Dr. Nour Ibrahim",
    nameAr: "د. نور إبراهيم",
    title: "Endodontics & General Dentistry Specialist",
    titleAr: "أخصائية علاج الجذور وطب الأسنان العام",
    education: "BDS, MSc in Endodontics - Mansoura University",
    educationAr: "بكالوريوس طب وجراحة الفم والأسنان، ماجستير في علاج الجذور - جامعة المنصورة",
    experience: "8+ years",
    experienceAr: "أكثر من ٨ سنوات",
    description:
      "Dr. Nour Ibrahim specializes in root canal therapy and general dentistry. Known for her gentle touch and ability to make even complex root canal procedures comfortable, she is dedicated to helping patients preserve their natural teeth through advanced endodontic care.",
    descriptionAr:
      "تتخصص الدكتورة نور إبراهيم في علاج قناة الجذر وطب الأسنان العام. تشتهر بلمستها اللطيفة وقدرتها على جعل حتى إجراءات علاج الجذور المعقدة مريحة، وهي ملتزمة بمساعدة المرضى في الحفاظ على أسنانهم الطبيعية من خلال رعاية لب الأسنان المتقدمة.",
    image: "/images/dentists/dr-nour-ibrahim.jpg",
    specialties: ["Root Canal Treatment", "General Dentistry", "Preventive Care"],
    specialtiesAr: ["علاج قناة الجذر", "طب الأسنان العام", "الرعاية الوقائية"],
  },
];

export function getDentistById(id: string): Dentist | undefined {
  return dentists.find((d) => d.id === id);
}
