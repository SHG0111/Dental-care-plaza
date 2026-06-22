export interface Service {
  slug: string;
  title: string;
  titleAr: string;
  shortDescription: string;
  shortDescriptionAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  image: string;
  benefits: { text: string; textAr: string }[];
  procedure: { title: string; titleAr: string; description: string; descriptionAr: string }[];
  price: { from: number; fromAr: string; currency: string };
  keywords: string[];
  keywordsAr: string[];
}

export const services: Service[] = [
  {
    slug: "dental-implants",
    title: "Dental Implants",
    titleAr: "زراعة الأسنان",
    shortDescription: "Permanent, natural-looking tooth replacements that restore function and confidence.",
    shortDescriptionAr: "تعويضات أسنان دائمة وطبيعية المظهر تستعيد الوظيفة والثقة.",
    description:
      "Dental implants are the gold standard for replacing missing teeth. Our advanced implant procedures use premium materials and precision technology to create permanent restorations that look, feel, and function exactly like natural teeth. From single tooth replacement to full mouth reconstruction, we provide comprehensive implant solutions tailored to your unique needs.",
    descriptionAr:
      "زراعة الأسنان هي المعيار الذهبي لاستبدال الأسنان المفقودة. تستخدم إجراءات الزراعة المتقدمة لدينا مواد عالية الجودة وتقنيات دقيقة لإنشاء تعويضات دائمة تبدو وتشعر وتعمل تمامًا مثل الأسنان الطبيعية. من استبدال سن واحد إلى إعادة بناء الفم بالكامل، نقدم حلول زراعة شاملة مصممة خصيصًا لاحتياجاتك الفريدة.",
    icon: "tooth",
    image: "/images/services/dental-implants.jpg",
    benefits: [
      { text: "Permanent solution that can last a lifetime with proper care", textAr: "حل دائم يمكن أن يدوم مدى الحياة مع الرعاية المناسبة" },
      { text: "Natural appearance and feel", textAr: "مظهر وشعور طبيعي" },
      { text: "Preserves jawbone health and facial structure", textAr: "يحافظ على صحة عظم الفك وهيكل الوجه" },
      { text: "No damage to adjacent teeth", textAr: "لا ضرر للأسنان المجاورة" },
      { text: "Restores full chewing function", textAr: "يستعيد وظيفة المضغ الكاملة" },
    ],
    procedure: [
      { title: "Consultation & Planning", titleAr: "التشاور والتخطيط", description: "Comprehensive examination using 3D CBCT imaging to assess bone density and plan precise implant placement.", descriptionAr: "فحص شامل باستخدام التصوير ثلاثي الأبعاد لتقييم كثافة العظام وتخطيط وضع الزرعات بدقة." },
      { title: "Implant Placement", titleAr: "وضع الزرعة", description: "Surgical placement of titanium implant post into the jawbone under local anesthesia for a comfortable experience.", descriptionAr: "وضع دعامة التيتانيوم جراحيًا في عظم الفك تحت التخدير الموضعي لتجربة مريحة." },
      { title: "Healing & Osseointegration", titleAr: "الشفاء والاندماج العظمي", description: "3-6 month healing period where the implant fuses with your jawbone through natural osseointegration.", descriptionAr: "فترة شفاء من 3-6 أشهر حيث تندمج الزرعة مع عظم الفك من خلال الاندماج العظمي الطبيعي." },
      { title: "Crown Placement", titleAr: "وضع التاج", description: "Custom-crafted porcelain crown attached to the implant, matched precisely to your natural teeth.", descriptionAr: "تاج بورسلين مصمم خصيصًا يثبت على الزرعة، مطابق تمامًا لأسنانك الطبيعية." },
    ],
    price: { from: 250, fromAr: "٧٥٠٠", currency: "EGP" },
    keywords: ["dental implants", "tooth replacement", "implant dentistry", "missing teeth", "single implant", "full mouth implants"],
    keywordsAr: ["زراعة الأسنان", "استبدال الأسنان", "طب زراعة الأسنان", "الأسنان المفقودة", "زرعة واحدة", "زراعة الفم الكامل"],
  },
  {
    slug: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    titleAr: "طب الأسنان التجميلي",
    shortDescription: "Transform your smile with advanced aesthetic treatments designed for natural beauty.",
    shortDescriptionAr: "حوّل ابتسامتك بعلاجات تجميلية متقدمة مصممة لجمال طبيعي.",
    description:
      "Our cosmetic dentistry services combine artistic vision with dental expertise to create smiles that are both beautiful and healthy. From subtle enhancements to complete smile makeovers, we use the latest techniques and premium materials to deliver stunning, natural-looking results that complement your facial features and personality.",
    descriptionAr:
      "تجمع خدمات طب الأسنان التجميلي لدينا بين الرؤية الفنية والخبرة السنية لخلق ابتسامات جميلة وصحية في آن واحد. من التحسينات البسيطة إلى التحولات الكاملة للابتسامة، نستخدم أحدث التقنيات والمواد عالية الجودة لتقديم نتائج مذهلة وطبيعية المظهر تكمل ملامح وجهك وشخصيتك.",
    icon: "sparkles",
    image: "/images/services/cosmetic-dentistry.jpg",
    benefits: [
      { text: "Customized smile design tailored to your facial features", textAr: "تصميم ابتسامة مخصص يناسب ملامح وجهك" },
      { text: "Premium materials for natural translucency and durability", textAr: "مواد عالية الجودة للشفافية الطبيعية والمتانة" },
      { text: "Minimally invasive techniques when possible", textAr: "تقنيات طفيفة التوغل عندما يكون ذلك ممكنًا" },
      { text: "Long-lasting results with proper care", textAr: "نتائج طويلة الأمد مع الرعاية المناسبة" },
      { text: "Enhanced confidence and self-esteem", textAr: "تعزيز الثقة بالنفس واحترام الذات" },
    ],
    procedure: [
      { title: "Smile Consultation", titleAr: "استشارة الابتسامة", description: "Digital smile design analysis to understand your goals and create a personalized treatment plan.", descriptionAr: "تحليل تصميم الابتسامة الرقمي لفهم أهدافك وإنشاء خطة علاج مخصصة." },
      { title: "Treatment Planning", titleAr: "تخطيط العلاج", description: "Comprehensive planning including digital imaging to preview your new smile before treatment begins.", descriptionAr: "تخطيط شامل بما في ذلك التصوير الرقمي لمعاينة ابتسامتك الجديدة قبل بدء العلاج." },
      { title: "Procedure", titleAr: "الإجراء", description: "Expert application of cosmetic treatments using advanced techniques for optimal comfort and results.", descriptionAr: "تطبيق خبير للعلاجات التجميلية باستخدام تقنيات متقدمة لراحة ونتائج مثالية." },
      { title: "Follow-up & Care", titleAr: "المتابعة والرعاية", description: "Detailed aftercare instructions and follow-up appointments to ensure lasting results.", descriptionAr: "تعليمات رعاية مفصلة ومواعيد متابعة لضمان نتائج دائمة." },
    ],
    price: { from: 150, fromAr: "٤٥٠٠", currency: "EGP" },
    keywords: ["cosmetic dentistry", "smile makeover", "dental aesthetics", "smile design", "beautiful smile", "teeth transformation"],
    keywordsAr: ["طب الأسنان التجميلي", "تحويل الابتسامة", "جماليات الأسنان", "تصميم الابتسامة", "ابتسامة جميلة", "تحويل الأسنان"],
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening",
    titleAr: "تبييض الأسنان",
    shortDescription: "Professional whitening treatments for a brighter, more radiant smile.",
    shortDescriptionAr: "علاجات تبييض احترافية لابتسامة أكثر إشراقًا وإشعاعًا.",
    description:
      "Our professional teeth whitening treatments deliver dramatic results safely and effectively. Using pharmaceutical-grade whitening agents and advanced light-activated technology, we can brighten your smile by several shades in a single visit. Unlike over-the-counter products, our treatments are supervised by dental professionals for optimal safety and results.",
    descriptionAr:
      "تحقق علاجات تبييض الأسنان الاحترافية لدينا نتائج دراماتيكية بأمان وفعالية. باستخدام عوامل تبييض بدرجة صيدلانية وتقنية متقدمة منشطة بالضوء، يمكننا تفتيح ابتسامتك بعدة درجات في زيارة واحدة. على عكس المنتجات التي لا تستلزم وصفة طبية، تخضع علاجاتنا لإشراف أطباء أسنان لتحقيق السلامة والنتائج المثلى.",
    icon: "sun",
    image: "/images/services/teeth-whitening.jpg",
    benefits: [
      { text: "Results visible after a single session", textAr: "نتائج مرئية بعد جلسة واحدة" },
      { text: "Safe, dentist-supervised treatment", textAr: "علاج آمن تحت إشراف طبيب الأسنان" },
      { text: "Up to 8 shades brighter in one visit", textAr: "أكثر إشراقًا حتى 8 درجات في زيارة واحدة" },
      { text: "Reduces surface and deep stains", textAr: "يقلل البقع السطحية والعميقة" },
      { text: "Long-lasting results with proper maintenance", textAr: "نتائج طويلة الأمد مع الصيانة المناسبة" },
    ],
    procedure: [
      { title: "Initial Assessment", titleAr: "التقييم الأولي", description: "Dental examination to ensure your teeth and gums are healthy enough for whitening treatment.", descriptionAr: "فحص أسنان للتأكد من أن أسنانك ولثتك صحية بما يكفي لعلاج التبييض." },
      { title: "Preparation", titleAr: "التحضير", description: "Protective measures for gums and soft tissues, then application of professional-grade whitening gel.", descriptionAr: "إجراءات وقائية للثة والأنسجة الرخوة، ثم تطبيق جل التبييض بدرجة احترافية." },
      { title: "Activation", titleAr: "التنشيط", description: "Light-activated or laser technology to accelerate and enhance the whitening process.", descriptionAr: "تقنية منشطة بالضوء أو الليزر لتسريع وتعزيز عملية التبييض." },
      { title: "Results & Aftercare", titleAr: "النتائج والرعاية اللاحقة", description: "Immediate results with take-home care instructions to maintain your brighter smile.", descriptionAr: "نتائج فورية مع تعليمات رعاية منزلية للحفاظ على ابتسامتك الأكثر إشراقًا." },
    ],
    price: { from: 80, fromAr: "٢٤٠٠", currency: "EGP" },
    keywords: ["teeth whitening", "teeth bleaching", "white smile", "stain removal", "bright smile", "professional whitening"],
    keywordsAr: ["تبييض الأسنان", "تبييض", "ابتسامة بيضاء", "إزالة البقع", "ابتسامة مشرقة", "تبييض احترافي"],
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    titleAr: "علاج قناة الجذر",
    shortDescription: "Pain-free root canal therapy to save infected teeth and relieve discomfort.",
    shortDescriptionAr: "علاج قناة جذر غير مؤلم لإنقاذ الأسنان المصابة وتخفيف الانزعاج.",
    description:
      "Root canal treatment is a specialized procedure designed to save teeth that are severely infected or decayed. Using advanced anesthesia techniques and precision instruments, we perform root canals that are virtually pain-free while effectively removing infection and preserving your natural tooth structure.",
    descriptionAr:
      "علاج قناة الجذر هو إجراء متخصص مصمم لإنقاذ الأسنان المصابة بشدة أو المتسوسة. باستخدام تقنيات التخدير المتقدمة والأدوات الدقيقة، نجري علاجات قناة الجذر غير المؤلمة تقريبًا مع إزالة العدوى بشكل فعال والحفاظ على بنية الأسنان الطبيعية.",
    icon: "activity",
    image: "/images/services/root-canal.jpg",
    benefits: [
      { text: "Saves your natural tooth from extraction", textAr: "ينقذ أسنانك الطبيعية من الخلع" },
      { text: "Virtually pain-free with modern techniques", textAr: "غير مؤلم تقريبًا مع التقنيات الحديثة" },
      { text: "Eliminates infection and prevents spread", textAr: "يزيل العدوى ويمنع انتشارها" },
      { text: "Restores normal chewing function", textAr: "يستعيد وظيفة المضغ الطبيعية" },
      { text: "Prevents jawbone deterioration", textAr: "يمنع تدهور عظم الفك" },
    ],
    procedure: [
      { title: "Diagnosis & Imaging", titleAr: "التشخيص والتصوير", description: "Digital x-rays and examination to assess the extent of infection and plan treatment.", descriptionAr: "أشعة سينية رقمية وفحص لتقييم مدى العدوى وتخطيط العلاج." },
      { title: "Anesthesia & Access", titleAr: "التخدير والوصول", description: "Local anesthesia for complete comfort, then creating a small access opening in the tooth.", descriptionAr: "تخدير موضعي لراحة تامة، ثم إنشاء فتحة وصول صغيرة في السن." },
      { title: "Cleaning & Shaping", titleAr: "التنظيف والتشكيل", description: "Removing infected pulp, thoroughly cleaning and shaping the root canal system.", descriptionAr: "إزالة اللب المصاب، وتنظيف وتشكيل نظام قناة الجذر بدقة." },
      { title: "Sealing & Restoration", titleAr: "الحشو والترميم", description: "Filling with biocompatible material and restoring the tooth with a crown for protection.", descriptionAr: "الحشو بمادة متوافقة حيويًا وترميم السن بتاج للحماية." },
    ],
    price: { from: 120, fromAr: "٣٦٠٠", currency: "EGP" },
    keywords: ["root canal", "endodontic treatment", "tooth infection", "root canal therapy", "save tooth", "infected tooth"],
    keywordsAr: ["علاج قناة الجذر", "علاج العصب", "عدوى الأسنان", "علاج الجذور", "إنقاذ السن", "سن مصاب"],
  },
  {
    slug: "dental-crowns",
    title: "Dental Crowns",
    titleAr: "تيجان الأسنان",
    shortDescription: "Custom-made crowns that restore damaged teeth to full strength and natural beauty.",
    shortDescriptionAr: "تيجان مصممة خصيصًا لاستعادة الأسنان التالفة إلى القوة الكاملة والجمال الطبيعي.",
    description:
      "Dental crowns are custom-crafted caps that completely cover damaged or weakened teeth, restoring their strength, function, and appearance. Our crowns are fabricated from premium materials including porcelain, ceramic, and zirconia, matched precisely to your natural tooth color for a seamless, beautiful result.",
    descriptionAr:
      "تيجان الأسنان هي أغطية مصممة خصيصًا تغطي الأسنان التالفة أو الضعيفة بالكامل، وتستعيد قوتها ووظيفتها ومظهرها. تُصنع تيجاننا من مواد عالية الجودة بما في ذلك البورسلين والسيراميك والزركونيا، مطابقة تمامًا للون أسنانك الطبيعية للحصول على نتيجة سلسة وجميلة.",
    icon: "crown",
    image: "/images/services/dental-crowns.jpg",
    benefits: [
      { text: "Restores strength to weak or cracked teeth", textAr: "يستعيد القوة للأسنان الضعيفة أو المتشققة" },
      { text: "Natural appearance matched to your teeth", textAr: "مظهر طبيعي مطابق لأسنانك" },
      { text: "Durable, long-lasting protection", textAr: "حماية متينة وطويلة الأمد" },
      { text: "Stain-resistant materials", textAr: "مواد مقاومة للبقع" },
      { text: "Preserves tooth structure", textAr: "يحافظ على بنية الأسنان" },
    ],
    procedure: [
      { title: "Tooth Preparation", titleAr: "تحضير السن", description: "Gentle reshaping of the tooth to accommodate the crown, using local anesthesia for comfort.", descriptionAr: "إعادة تشكيل لطيفة للسن لاستيعاب التاج، باستخدام التخدير الموضعي للراحة." },
      { title: "Impression & Design", titleAr: "الطبعة والتصميم", description: "Digital scanning or traditional impression to create a precise, custom-fitted crown.", descriptionAr: "مسح رقمي أو طبعة تقليدية لإنشاء تاج دقيق ومصمم خصيصًا." },
      { title: "Temporary Crown", titleAr: "تاج مؤقت", description: "Placement of a temporary crown while your permanent crown is being crafted.", descriptionAr: "وضع تاج مؤقت أثناء صنع التاج الدائم." },
      { title: "Crown Placement", titleAr: "وضع التاج", description: "Precision bonding of your permanent crown with final adjustments for perfect fit and bite.", descriptionAr: "تثبيت التاج الدائم بدقة مع تعديلات نهائية للملاءمة المثالية والعضة." },
    ],
    price: { from: 100, fromAr: "٣٠٠٠", currency: "EGP" },
    keywords: ["dental crowns", "tooth crown", "porcelain crown", "zirconia crown", "dental caps", "tooth restoration"],
    keywordsAr: ["تيجان الأسنان", "تاج الأسنان", "تاج بورسلين", "تاج زركونيا", "أغطية الأسنان", "ترميم الأسنان"],
  },
  {
    slug: "veneers",
    title: "Veneers",
    titleAr: "القشور التجميلية",
    shortDescription: "Ultra-thin porcelain shells that transform your smile with a flawless, natural look.",
    shortDescriptionAr: "قشور بورسلين فائقة الرقة تحول ابتسامتك بمظهر طبيعي لا تشوبه شائبة.",
    description:
      "Porcelain veneers are ultra-thin, custom-made shells designed to cover the front surface of teeth, instantly transforming your smile. Ideal for correcting discoloration, gaps, chips, and misalignment, veneers offer a minimally invasive solution for a dramatically improved smile that looks completely natural.",
    descriptionAr:
      "قشور البورسلين هي قشور فائقة الرقة مصممة خصيصًا لتغطية السطح الأمامي للأسنان، وتحول ابتسامتك فورًا. مثالية لتصحيح تغير اللون والفجوات والكسور وعدم الانتظام، تقدم القشور حلاً طفيف التوغل لابتسامة محسنة بشكل كبير تبدو طبيعية تمامًا.",
    icon: "layers",
    image: "/images/services/veneers.jpg",
    benefits: [
      { text: "Instantly transforms smile appearance", textAr: "يحول مظهر الابتسامة فورًا" },
      { text: "Minimally invasive tooth preparation", textAr: "تحضير طفيف التوغل للأسنان" },
      { text: "Stain-resistant porcelain material", textAr: "مادة بورسلين مقاومة للبقع" },
      { text: "Natural translucency and luster", textAr: "شفافية ولمعان طبيعي" },
      { text: "Long-lasting with proper care (10-15 years)", textAr: "يدوم طويلاً مع الرعاية المناسبة (10-15 سنة)" },
    ],
    procedure: [
      { title: "Smile Design Consultation", titleAr: "استشارة تصميم الابتسامة", description: "Digital smile design to plan your perfect smile, including shape, size, and shade selection.", descriptionAr: "تصميم ابتسامة رقمي لتخطيط ابتسامتك المثالية، بما في ذلك اختيار الشكل والحجم واللون." },
      { title: "Tooth Preparation", titleAr: "تحضير الأسنان", description: "Minimal enamel removal (0.3-0.5mm) for veneer placement with digital impressions.", descriptionAr: "إزالة طفيفة للمينا (0.3-0.5 مم) لوضع القشور مع طبعة رقمية." },
      { title: "Crafting & Try-in", titleAr: "التصنيع والتجربة", description: "Custom fabrication in our dental laboratory with try-in to verify fit and appearance.", descriptionAr: "تصنيع مخصص في مختبر الأسنان لدينا مع تجربة للتحقق من الملاءمة والمظهر." },
      { title: "Bonding & Final Result", titleAr: "التثبيت والنتيجة النهائية", description: "Precision bonding with color-matched cement for a seamless, beautiful finish.", descriptionAr: "تثبيت دقيق باستخدام أسمنت مطابق للون للحصول على لمسة نهائية سلسة وجميلة." },
    ],
    price: { from: 180, fromAr: "٥٤٠٠", currency: "EGP" },
    keywords: ["veneers", "porcelain veneers", "smile makeover", "dental veneers", "teeth transformation", "cosmetic veneers"],
    keywordsAr: ["القشور التجميلية", "قشور البورسلين", "تحويل الابتسامة", "قشور الأسنان", "تحويل الأسنان", "قشور تجميلية"],
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    titleAr: "تقويم الأسنان",
    shortDescription: "Straighten your teeth with advanced braces and clear aligner options.",
    shortDescriptionAr: "قم بتقويم أسنانك بتقنيات متقدمة من التقويم الشفاف والأسلاك.",
    description:
      "Our orthodontic treatments offer multiple options for achieving perfectly aligned teeth. From traditional braces to clear aligners, we create personalized treatment plans that straighten teeth effectively while maintaining your comfort and confidence throughout the process.",
    descriptionAr:
      "تقدم علاجات تقويم الأسنان لدينا خيارات متعددة لتحقيق أسنان منظمة تمامًا. من التقويم التقليدي إلى التقويم الشفاف، ننشئ خطط علاج مخصصة تقوم بتقويم الأسنان بفعالية مع الحفاظ على راحتك وثقتك طوال العملية.",
    icon: "move",
    image: "/images/services/orthodontics.jpg",
    benefits: [
      { text: "Corrects misalignment and bite issues", textAr: "يصحح عدم الانتظام ومشاكل العضة" },
      { text: "Multiple treatment options available", textAr: "خيارات علاج متعددة متاحة" },
      { text: "Improved oral hygiene with straight teeth", textAr: "تحسين نظافة الفم بالأسنان المنتظمة" },
      { text: "Enhanced facial aesthetics", textAr: "تحسين جماليات الوجه" },
      { text: "Prevents future dental problems", textAr: "يمنع مشاكل الأسنان المستقبلية" },
    ],
    procedure: [
      { title: "Orthodontic Evaluation", titleAr: "تقييم التقويم", description: "Comprehensive assessment including digital x-rays, 3D scans, and bite analysis.", descriptionAr: "تقييم شامل يشمل الأشعة الرقمية والمسح ثلاثي الأبعاد وتحليل العضة." },
      { title: "Treatment Planning", titleAr: "تخطيط العلاج", description: "Digital treatment simulation showing your expected results and timeline.", descriptionAr: "محاكاة علاج رقمية تظهر نتائجك المتوقعة والجدول الزمني." },
      { title: "Appliance Placement", titleAr: "وضع الجهاز", description: "Placement of braces or fitting of clear aligner series to begin tooth movement.", descriptionAr: "وضع التقويم أو تركيب سلسلة التقويم الشفاف لبدء تحريك الأسنان." },
      { title: "Ongoing Care & Retention", titleAr: "الرعاية المستمرة والمحافظة", description: "Regular adjustments and retention phase to maintain your beautiful new smile.", descriptionAr: "تعديلات منتظمة ومرحلة محافظة للحفاظ على ابتسامتك الجديدة الجميلة." },
    ],
    price: { from: 200, fromAr: "٦٠٠٠", currency: "EGP" },
    keywords: ["orthodontics", "braces", "clear aligners", "teeth straightening", "invisible braces", "bite correction"],
    keywordsAr: ["تقويم الأسنان", "تقويم", "تقويم شفاف", "استقامة الأسنان", "تقويم غير مرئي", "تصحيح العضة"],
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    titleAr: "طب أسنان الأطفال",
    shortDescription: "Gentle, kid-friendly dental care that builds healthy habits for life.",
    shortDescriptionAr: "رعاية أسنان لطيفة ومناسبة للأطفال تبني عادات صحية مدى الحياة.",
    description:
      "Our pediatric dentistry services create a positive, comfortable experience for children of all ages. In a warm, welcoming environment, we provide comprehensive dental care tailored to young patients, from their first tooth through adolescence, focusing on prevention, education, and building trust.",
    descriptionAr:
      "تخلق خدمات طب أسنان الأطفال لدينا تجربة إيجابية ومريحة للأطفال من جميع الأعمار. في بيئة دافئة ومرحبة، نقدم رعاية أسنان شاملة مصممة خصيصًا للمرضى الصغار، من أول سن لهم حتى سن المراهقة، مع التركيز على الوقاية والتعليم وبناء الثقة.",
    icon: "baby",
    image: "/images/services/pediatric-dentistry.jpg",
    benefits: [
      { text: "Positive first dental experiences", textAr: "تجارب أسنان أولى إيجابية" },
      { text: "Prevention-focused care", textAr: "رعاية تركز على الوقاية" },
      { text: "Child-friendly environment and staff", textAr: "بيئة وموظفون صديقون للأطفال" },
      { text: "Education on proper oral hygiene habits", textAr: "تثقيف حول عادات نظافة الفم السليمة" },
      { text: "Early detection of dental issues", textAr: "الكشف المبكر عن مشاكل الأسنان" },
    ],
    procedure: [
      { title: "First Visit", titleAr: "الزيارة الأولى", description: "Gentle introduction to the dental office with a simple examination and fun education.", descriptionAr: "تعريف لطيف بعيادة الأسنان مع فحص بسيط وتثقيف ممتع." },
      { title: "Preventive Care", titleAr: "الرعاية الوقائية", description: "Professional cleanings, fluoride treatments, and dental sealants to protect young teeth.", descriptionAr: "تنظيف احترافي وعلاجات فلورايد ومواد مانعة للتسوس لحماية الأسنان الصغيرة." },
      { title: "Treatment if Needed", titleAr: "العلاج إذا لزم الأمر", description: "Gentle, child-appropriate treatment using techniques designed for young patients.", descriptionAr: "علاج لطيف ومناسب للأطفال باستخدام تقنيات مصممة للمرضى الصغار." },
      { title: "Ongoing Monitoring", titleAr: "المراقبة المستمرة", description: "Regular check-ups to monitor growth and development, including orthodontic assessment.", descriptionAr: "فحوصات منتظمة لمراقبة النمو والتطور، بما في ذلك تقييم التقويم." },
    ],
    price: { from: 50, fromAr: "١٥٠٠", currency: "EGP" },
    keywords: ["pediatric dentist", "children's dentist", "kids dentist", "child dental care", "pediatric dental", "dentist for kids"],
    keywordsAr: ["طبيب أسنان أطفال", "طبيب أسنان للأطفال", "رعاية أسنان الأطفال", "طب أسنان الأطفال"],
  },
  {
    slug: "emergency-dentistry",
    title: "Emergency Dentistry",
    titleAr: "طب أسنان الطوارئ",
    shortDescription: "Immediate care for dental emergencies when you need it most.",
    shortDescriptionAr: "رعاية فورية لحالات طوارئ الأسنان عندما تكون في أمس الحاجة إليها.",
    description:
      "Dental emergencies can be painful and stressful. Our emergency dentistry services provide prompt, effective care for urgent dental problems. With same-day appointments and extended hours, we ensure you receive the treatment you need when you need it most, relieving pain and preventing further complications.",
    descriptionAr:
      "يمكن أن تكون حالات طوارئ الأسنان مؤلمة ومرهقة. توفر خدمات طب أسنان الطوارئ لدينا رعاية سريعة وفعالة لمشاكل الأسنان العاجلة. مع مواعيد في نفس اليوم وساعات عمل ممتدة، نضمن حصولك على العلاج الذي تحتاجه عندما تكون في أمس الحاجة إليه، وتخفيف الألم ومنع المضاعفات.",
    icon: "ambulance",
    image: "/images/services/emergency-dentistry.jpg",
    benefits: [
      { text: "Same-day emergency appointments", textAr: "مواعيد طوارئ في نفس اليوم" },
      { text: "Extended hours for urgent cases", textAr: "ساعات ممتدة للحالات العاجلة" },
      { text: "Immediate pain relief", textAr: "تخفيف فوري للألم" },
      { text: "Comprehensive emergency care", textAr: "رعاية طوارئ شاملة" },
      { text: "Follow-up treatment coordination", textAr: "تنسيق علاج المتابعة" },
    ],
    procedure: [
      { title: "Immediate Assessment", titleAr: "التقييم الفوري", description: "Rapid evaluation of your condition with digital imaging to diagnose the problem.", descriptionAr: "تقييم سريع لحالتك مع تصوير رقمي لتشخيص المشكلة." },
      { title: "Pain Management", titleAr: "إدارة الألم", description: "Effective local anesthesia and sedation options to ensure your comfort during treatment.", descriptionAr: "تخدير موضعي فعال وخيارات تسكين لضمان راحتك أثناء العلاج." },
      { title: "Emergency Treatment", titleAr: "علاج الطوارئ", description: "Immediate necessary treatment to address the urgent issue and stabilize your dental health.", descriptionAr: "علاج ضروري فوري لمعالجة المشكلة العاجلة وتحقيق استقرار صحة أسنانك." },
      { title: "Aftercare & Follow-up", titleAr: "الرعاية اللاحقة والمتابعة", description: "Detailed instructions and scheduled follow-up for complete resolution.", descriptionAr: "تعليمات مفصلة ومتابعة مجدولة للحل الكامل." },
    ],
    price: { from: 60, fromAr: "١٨٠٠", currency: "EGP" },
    keywords: ["emergency dentist", "dental emergency", "tooth emergency", "urgent dental care", "emergency dental", "tooth pain relief"],
    keywordsAr: ["طبيب أسنان طوارئ", "طوارئ الأسنان", "طوارئ أسنان", "رعاية أسنان عاجلة", "تخفيف ألم الأسنان"],
  },
  {
    slug: "general-dentistry",
    title: "General Dentistry",
    titleAr: "طب الأسنان العام",
    shortDescription: "Comprehensive preventive care and routine dental services for optimal oral health.",
    shortDescriptionAr: "رعاية وقائية شاملة وخدمات أسنان روتينية لصحة فم مثالية.",
    description:
      "Our general dentistry services form the foundation of lifelong oral health. From routine check-ups and professional cleanings to fillings and preventive treatments, we provide comprehensive care that keeps your teeth and gums healthy. Regular visits help prevent problems before they start and catch issues early when they're easiest to treat.",
    descriptionAr:
      "تشكل خدمات طب الأسنان العام لدينا الأساس لصحة فم مدى الحياة. من الفحوصات الروتينية والتنظيف الاحترافي إلى الحشوات والعلاجات الوقائية، نقدم رعاية شاملة تحافظ على صحة أسنانك ولثتك. تساعد الزيارات المنتظمة في منع المشاكل قبل أن تبدأ واكتشاف المشكلات مبكرًا عندما يكون علاجها أسهل.",
    icon: "stethoscope",
    image: "/images/services/general-dentistry.jpg",
    benefits: [
      { text: "Comprehensive oral health monitoring", textAr: "مراقبة شاملة لصحة الفم" },
      { text: "Early detection of dental problems", textAr: "الكشف المبكر عن مشاكل الأسنان" },
      { text: "Professional cleaning for healthier gums", textAr: "تنظيف احترافي للثة أكثر صحة" },
      { text: "Preventive treatments to avoid costly procedures", textAr: "علاجات وقائية لتجنب الإجراءات المكلفة" },
      { text: "Personalized oral hygiene education", textAr: "تثقيف شخصي لنظافة الفم" },
    ],
    procedure: [
      { title: "Comprehensive Exam", titleAr: "الفحص الشامل", description: "Thorough examination including digital x-rays, oral cancer screening, and gum evaluation.", descriptionAr: "فحص شامل يشمل الأشعة الرقمية وفحص سرطان الفم وتقييم اللثة." },
      { title: "Professional Cleaning", titleAr: "التنظيف الاحترافي", description: "Removal of plaque, tartar, and stains with polishing for a fresh, clean feeling.", descriptionAr: "إزالة البلاك والجير والبقع مع تلميع لإحساس منعش ونظيف." },
      { title: "Treatment Planning", titleAr: "تخطيط العلاج", description: "Personalized treatment plan addressing any issues found during examination.", descriptionAr: "خطة علاج شخصية تعالج أي مشاكل تم العثور عليها أثناء الفحص." },
      { title: "Ongoing Care Schedule", titleAr: "جدول الرعاية المستمرة", description: "Customized recall schedule for regular maintenance and preventive care.", descriptionAr: "جدول متابعة مخصص للصيانة الدورية والرعاية الوقائية." },
    ],
    price: { from: 40, fromAr: "١٢٠٠", currency: "EGP" },
    keywords: ["general dentist", "dental checkup", "teeth cleaning", "preventive dentistry", "family dentist", "routine dental care"],
    keywordsAr: ["طبيب أسنان عام", "فحص أسنان", "تنظيف أسنان", "طب الأسنان الوقائي", "طبيب أسنان عائلة", "رعاية أسنان روتينية"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
