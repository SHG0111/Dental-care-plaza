export interface FAQItem {
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: string;
  categoryAr: string;
}

export const faqs: FAQItem[] = [
  {
    question: "How often should I visit the dentist?",
    questionAr: "كم مرة يجب أن أزور طبيب الأسنان؟",
    answer: "We recommend visiting every 6 months for routine check-ups and professional cleaning. However, patients with specific conditions may need more frequent visits. Regular visits help prevent problems and detect issues early.",
    answerAr: "نوصي بزيارة كل ٦ أشهر للفحوصات الروتينية والتنظيف الاحترافي. ومع ذلك، قد يحتاج المرضى الذين يعانون من حالات معينة إلى زيارات أكثر تكرارًا. الزيارات المنتظمة تساعد في منع المشاكل واكتشاف المشكلات مبكرًا.",
    category: "General",
    categoryAr: "عام",
  },
  {
    question: "Does dental treatment hurt?",
    questionAr: "هل علاج الأسنان مؤلم؟",
    answer: "Modern dentistry offers numerous options for comfort. We use advanced local anesthesia techniques, sedation options, and gentle approaches to ensure virtually pain-free treatment. Most patients report minimal to no discomfort during procedures.",
    answerAr: "يقدم طب الأسنان الحديث العديد من الخيارات للراحة. نستخدم تقنيات التخدير الموضعي المتقدمة وخيارات التسكين والنهج اللطيف لضمان علاج غير مؤلم تقريبًا. معظم المرضى يبلغون عن الحد الأدنى من الانزعاج أو عدمه أثناء الإجراءات.",
    category: "General",
    categoryAr: "عام",
  },
  {
    question: "What payment methods do you accept?",
    questionAr: "ما هي طرق الدفع التي تقبلونها؟",
    answer: "We accept cash, credit/debit cards, and most major insurance plans. We also offer flexible payment plans for major treatments like implants and orthodontics. Contact us for detailed information about financing options.",
    answerAr: "نقبل الدفع النقدي وبطاقات الائتمان/الخصم ومعظم خطط التأمين الرئيسية. نقدم أيضًا خطط دفع مرنة للعلاجات الكبرى مثل الزراعات وتقويم الأسنان. اتصل بنا للحصول على معلومات مفصلة حول خيارات التمويل.",
    category: "Insurance & Payment",
    categoryAr: "التأمين والدفع",
  },
  {
    question: "Do you accept insurance?",
    questionAr: "هل تقبلون التأمين؟",
    answer: "Yes, we accept most major dental insurance plans. Our team will verify your coverage before your appointment and help you maximize your benefits. We'll explain your coverage clearly so there are no surprises.",
    answerAr: "نعم، نقبل معظم خطط التأمين على الأسنان الرئيسية. سيقوم فريقنا بالتحقق من تغطيتك قبل موعدك ومساعدتك في تحقيق أقصى استفادة من مزاياك. سنشرح تغطيتك بوضوح حتى لا تكون هناك مفاجآت.",
    category: "Insurance & Payment",
    categoryAr: "التأمين والدفع",
  },
  {
    question: "How long do dental implants last?",
    questionAr: "كم تدوم زراعة الأسنان؟",
    answer: "With proper care and regular dental visits, dental implants can last a lifetime. The crown portion typically needs replacement every 10-15 years, but the implant post itself is designed for permanent, long-term function.",
    answerAr: "مع الرعاية المناسبة وزيارات الأسنان المنتظمة، يمكن أن تدوم زراعة الأسنان مدى الحياة. يحتاج جزء التاج عادةً إلى الاستبدال كل ١٠-١٥ سنة، ولكن دعامة الزرعة نفسها مصممة لوظيفة دائمة وطويلة الأمد.",
    category: "Treatments",
    categoryAr: "العلاجات",
  },
  {
    question: "What is the difference between veneers and crowns?",
    questionAr: "ما الفرق بين القشور التجميلية والتيجان؟",
    answer: "Veneers are thin shells that cover only the front surface of teeth, ideal for cosmetic improvements. Crowns cover the entire tooth, providing both cosmetic enhancement and structural reinforcement for damaged teeth. Your dentist will recommend the best option based on your needs.",
    answerAr: "القشور التجميلية هي طبقات رقيقة تغطي فقط السطح الأمامي للأسنان، مثالية للتحسينات التجميلية. التيجان تغطي السن بالكامل، وتوفر تحسينًا تجميليًا وتعزيزًا هيكليًا للأسنان التالفة. سيوصي طبيب أسنانك بأفضل خيار بناءً على احتياجاتك.",
    category: "Treatments",
    categoryAr: "العلاجات",
  },
  {
    question: "At what age should my child first visit the dentist?",
    questionAr: "في أي عمر يجب أن يزور طفلي طبيب الأسنان لأول مرة؟",
    answer: "We recommend scheduling your child's first dental visit by their first birthday or within 6 months of their first tooth erupting. Early visits help establish good oral hygiene habits and prevent dental problems.",
    answerAr: "نوصي بتحديد موعد أول زيارة لطفلك لطبيب الأسنان بحلول عيد ميلاده الأول أو في غضون ٦ أشهر من ظهور أول سن له. الزيارات المبكرة تساعد في ترسيخ عادات نظافة الفم الجيدة ومنع مشاكل الأسنان.",
    category: "Pediatric",
    categoryAr: "طب الأطفال",
  },
  {
    question: "What should I do in a dental emergency?",
    questionAr: "ماذا أفعل في حالة طوارئ الأسنان؟",
    answer: "Call our office immediately. For severe pain, swelling, or trauma, we offer same-day emergency appointments. If a tooth is knocked out, keep it moist (in milk or saliva) and see us within 30 minutes for the best chance of saving it.",
    answerAr: "اتصل بمكتبنا فورًا. للألم الشديد أو التورم أو الصدمات، نقدم مواعيد طوارئ في نفس اليوم. إذا تم خلع سن، احتفظ به رطبًا (في الحليب أو اللعاب) وتفضل بزيارتنا في غضون ٣٠ دقيقة لأفضل فرصة لإنقاذه.",
    category: "Emergency",
    categoryAr: "الطوارئ",
  },
  {
    question: "How can I improve my smile?",
    questionAr: "كيف يمكنني تحسين ابتسامتي؟",
    answer: "There are many options depending on your goals. Professional whitening brightens stained teeth. Veneers correct chips, gaps, and discoloration. Orthodontics straightens misaligned teeth. Implants replace missing teeth. Schedule a smile consultation to explore the best options for you.",
    answerAr: "هناك العديد من الخيارات حسب أهدافك. التبييض الاحترافي يضيء الأسنان الملطخة. القشور التجميلية تصحح الكسور والفجوات وتغير اللون. تقويم الأسنان يصحح الأسنان غير المنتظمة. الزراعة تستبدل الأسنان المفقودة. احجز استشارة ابتسامة لاستكشاف أفضل الخيارات لك.",
    category: "Cosmetic",
    categoryAr: "التجميل",
  },
  {
    question: "Are your sterilization procedures safe?",
    questionAr: "هل إجراءات التعقيم لديكم آمنة؟",
    answer: "Absolutely. We follow strict sterilization protocols that exceed industry standards. All instruments are sterilized using autoclaves, and we use disposable materials where appropriate. Your health and safety are our highest priority.",
    answerAr: "بالتأكيد. نتبع بروتوكولات تعقيم صارمة تتجاوز المعايير المهنية. جميع الأدوات يتم تعقيمها باستخدام الأوتوكلاف، ونستخدم المواد القابلة للاستخدام مرة واحدة عند الاقتضاء. صحتك وسلامتك هي أولويتنا القصوى.",
    category: "Safety",
    categoryAr: "السلامة",
  },
];

export const faqCategories = [
  { id: "all", label: "All", labelAr: "الكل" },
  { id: "general", label: "General", labelAr: "عام" },
  { id: "insurance-payment", label: "Insurance & Payment", labelAr: "التأمين والدفع" },
  { id: "treatments", label: "Treatments", labelAr: "العلاجات" },
  { id: "pediatric", label: "Pediatric", labelAr: "طب الأطفال" },
  { id: "emergency", label: "Emergency", labelAr: "الطوارئ" },
  { id: "cosmetic", label: "Cosmetic", labelAr: "التجميل" },
  { id: "safety", label: "Safety", labelAr: "السلامة" },
];
