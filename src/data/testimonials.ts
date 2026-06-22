export interface Testimonial {
  id: string;
  name: string;
  nameAr: string;
  location: string;
  locationAr: string;
  content: string;
  contentAr: string;
  rating: number;
  date: string;
  dateAr: string;
  treatment: string;
  treatmentAr: string;
  image?: string;
  featured?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Mariam Youssef",
    nameAr: "ماريان يوسف",
    location: "Alexandria",
    locationAr: "الإسكندرية",
    content:
      "I was terrified of dental work until I came to Plaza Dental Care. Dr. Ahmed and his team made me feel completely at ease. My implant procedure was virtually painless, and the results are incredible. I can smile with confidence again!",
    contentAr:
      "كنت مرعوبة من علاج الأسنان حتى جئت إلى مركز بلازا لرعاية الأسنان. الدكتور أحمد وفريقه جعلوني أشعر بالراحة التامة. كانت عملية الزرع غير مؤلمة تقريبًا، والنتائج لا تصدق. يمكنني الابتسام بثقة مرة أخرى!",
    rating: 5,
    date: "March 2026",
    dateAr: "مارس ٢٠٢٦",
    treatment: "Dental Implants",
    treatmentAr: "زراعة الأسنان",
    featured: true,
  },
  {
    id: "t2",
    name: "Khaled Abdelrahman",
    nameAr: "خالد عبد الرحمن",
    location: "Cairo",
    locationAr: "القاهرة",
    content:
      "Traveled from Cairo specifically for Dr. Karim's veneer work. Worth every mile! My smile transformation is beyond what I imagined. The precision and artistry are exceptional. I've recommended Plaza Dental to all my friends and family.",
    contentAr:
      "سافرت من القاهرة خصيصًا لعمل القشور التجميلية عند الدكتور كريم. يستحق كل ميل! تحول ابتسامتي تجاوز ما تخيلته. الدقة والفنية استثنائية. لقد أوصيت بمركز بلازا لجميع أصدقائي وعائلتي.",
    rating: 5,
    date: "February 2026",
    dateAr: "فبراير ٢٠٢٦",
    treatment: "Veneers",
    treatmentAr: "القشور التجميلية",
    featured: true,
  },
  {
    id: "t3",
    name: "Layla Said",
    nameAr: "ليلى سعيد",
    location: "Alexandria",
    locationAr: "الإسكندرية",
    content:
      "Dr. Sarah is amazing with children! My 6-year-old actually looks forward to dental visits now. The kids' play area and gentle approach made all the difference. Thank you for making dental care a positive experience for my daughter.",
    contentAr:
      "الدكتورة سارة رائعة مع الأطفال! ابنتي ذات الـ ٦ سنوات تتطلع الآن إلى زيارات الأسنان. منطقة لعب الأطفال والنهج اللطيف أحدثا فرقًا كبيرًا. شكرًا لجعل رعاية الأسنان تجربة إيجابية لابنتي.",
    rating: 5,
    date: "January 2026",
    dateAr: "يناير ٢٠٢٦",
    treatment: "Pediatric Dentistry",
    treatmentAr: "طب أسنان الأطفال",
    featured: true,
  },
  {
    id: "t4",
    name: "Mohamed El-Sayed",
    nameAr: "محمد السيد",
    location: "Alexandria",
    locationAr: "الإسكندرية",
    content:
      "Had an emergency toothache at 9 PM on a Friday. Called Plaza Dental and they saw me right away. Dr. Nour performed a root canal that was surprisingly comfortable. True lifesavers! Their emergency service is unmatched.",
    contentAr:
      "كان لدي وجع أسنان طارئ في الساعة ٩ مساء يوم الجمعة. اتصلت بمركز بلازا واستقبلوني فورًا. أجرت الدكتورة نور علاج قناة جذر مريح بشكل مدهش. منقذون حقًا! خدمة الطوارئ لديهم لا مثيل لها.",
    rating: 5,
    date: "December 2025",
    dateAr: "ديسمبر ٢٠٢٥",
    treatment: "Emergency Dentistry",
    treatmentAr: "طب أسنان الطوارئ",
    featured: true,
  },
  {
    id: "t5",
    name: "Nadia Kamel",
    nameAr: "نادية كامل",
    location: "Marsa Matrouh",
    locationAr: "مرسى مطروح",
    content:
      "The teeth whitening results were incredible! My teeth are several shades whiter after just one session. The staff was professional and the procedure was quick and comfortable. Highly recommend Plaza Dental for cosmetic treatments.",
    contentAr:
      "نتائج تبييض الأسنان كانت لا تصدق! أسناني أفتح بعدة درجات بعد جلسة واحدة فقط. كان الموظفون محترفين والإجراء سريع ومريح. أوصي بشدة بمركز بلازا للعلاجات التجميلية.",
    rating: 5,
    date: "November 2025",
    dateAr: "نوفمبر ٢٠٢٥",
    treatment: "Teeth Whitening",
    treatmentAr: "تبييض الأسنان",
  },
  {
    id: "t6",
    name: "Hassan Omar",
    nameAr: "حسن عمر",
    location: "Alexandria",
    locationAr: "الإسكندرية",
    content:
      "I had full mouth rehabilitation with dental implants at Plaza Dental. The care I received throughout the entire process was exceptional. From the initial consultation to the final restoration, everything was explained clearly and handled with precision. My new smile has changed my life.",
    contentAr:
      "أجريت إعادة تأهيل كامل للفم بزراعة الأسنان في مركز بلازا. الرعاية التي تلقيتها طوال العملية برمتها كانت استثنائية. من الاستشارة الأولية إلى الترميم النهائي، تم شرح كل شيء بوضوح والتعامل معه بدقة. ابتسامتي الجديدة غيرت حياتي.",
    rating: 5,
    date: "October 2025",
    dateAr: "أكتوبر ٢٠٢٥",
    treatment: "Full Mouth Reconstruction",
    treatmentAr: "إعادة بناء الفم الكامل",
    featured: true,
  },
];
