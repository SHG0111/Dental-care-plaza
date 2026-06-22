export interface BlogPost {
  slug: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  image: string;
  category: string;
  categoryAr: string;
  author: string;
  authorAr: string;
  date: string;
  dateAr: string;
  readTime: string;
  readTimeAr: string;
  tags: string[];
  tagsAr: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "ultimate-guide-to-dental-implants",
    title: "The Ultimate Guide to Dental Implants: Everything You Need to Know",
    titleAr: "الدليل الشامل لزراعة الأسنان: كل ما تحتاج معرفته",
    excerpt: "Discover how dental implants work, who they're for, and why they're considered the gold standard for tooth replacement.",
    excerptAr: "اكتشف كيف تعمل زراعة الأسنان، ولمن تناسب، ولماذا تعتبر المعيار الذهبي لاستبدال الأسنان.",
    content:
      "Dental implants have revolutionized modern dentistry. This comprehensive guide covers everything from the initial consultation to final restoration. Learn about the implant process, benefits, costs, and aftercare. Whether you're missing one tooth or need full mouth reconstruction, implants offer a permanent solution that looks and feels natural. Our specialists explain the latest techniques including immediate loading implants and computer-guided surgery for precise placement.",
    contentAr:
      "أحدثت زراعة الأسنان ثورة في طب الأسنان الحديث. يغطي هذا الدليل الشامل كل شيء من الاستشارة الأولية إلى الترميم النهائي. تعرف على عملية الزراعة والفوائد والتكاليف والرعاية اللاحقة. سواء كنت تفقد سنًا واحدًا أو تحتاج إلى إعادة بناء الفم بالكامل، تقدم الزراعة حلاً دائمًا يبدو طبيعيًا. يشرح أخصائينا أحدث التقنيات بما في ذلك الزراعة ذات التحميل الفوري والجراحة الموجهة بالكمبيوتر للوضع الدقيق.",
    image: "/images/blog/dental-implants-guide.jpg",
    category: "Implants",
    categoryAr: "الزراعات",
    author: "Dr. Ahmed Hassan",
    authorAr: "د. أحمد حسن",
    date: "June 15, 2026",
    dateAr: "١٥ يونيو ٢٠٢٦",
    readTime: "8 min read",
    readTimeAr: "٨ دقائق قراءة",
    tags: ["dental implants", "tooth replacement", "oral surgery"],
    tagsAr: ["زراعة الأسنان", "استبدال الأسنان", "جراحة الفم"],
  },
  {
    slug: "benefits-of-professional-teeth-whitening",
    title: "Why Professional Teeth Whitening Beats Over-the-Counter Products",
    titleAr: "لماذا يتفوق التبييض الاحترافي على المنتجات التي لا تستلزم وصفة طبية",
    excerpt: "Compare professional whitening with at-home kits and discover why dentist-supervised treatment delivers superior results.",
    excerptAr: "قارن التبييض الاحترافي مع المجموعات المنزلية واكتشف لماذا يحقق العلاج تحت إشراف طبيب الأسنان نتائج متفوقة.",
    content:
      "Professional teeth whitening offers dramatic, safe, and long-lasting results that over-the-counter products simply cannot match. This article explains the key differences: higher-concentration whitening agents, custom-fit trays, and professional supervision that protects your gums and enamel. Learn about our in-office whitening system that can brighten your smile up to 8 shades in just one visit.",
    contentAr:
      "يقدم تبييض الأسنان الاحترافي نتائج دراماتيكية وآمنة وطويلة الأمد لا يمكن للمنتجات التي لا تستلزم وصفة طبية مضاهاتها. تشرح هذه المقالة الاختلافات الرئيسية: عوامل التبييض عالية التركيز، والقوالب المخصصة، والإشراف المهني الذي يحمي لثتك ومينا الأسنان. تعرف على نظام التبييض في العيادة الذي يمكن أن يضيء ابتسامتك حتى ٨ درجات في زيارة واحدة فقط.",
    image: "/images/blog/teeth-whitening.jpg",
    category: "Cosmetic",
    categoryAr: "التجميل",
    author: "Dr. Karim Ali",
    authorAr: "د. كريم علي",
    date: "May 28, 2026",
    dateAr: "٢٨ مايو ٢٠٢٦",
    readTime: "6 min read",
    readTimeAr: "٦ دقائق قراءة",
    tags: ["teeth whitening", "cosmetic dentistry", "smile makeover"],
    tagsAr: ["تبييض الأسنان", "طب الأسنان التجميلي", "تحويل الابتسامة"],
  },
  {
    slug: "childrens-first-dental-visit-guide",
    title: "Your Child's First Dental Visit: A Parent's Complete Guide",
    titleAr: "أول زيارة لطفلك لطبيب الأسنان: دليل الوالدين الكامل",
    excerpt: "Prepare your child for a positive first dental experience with these expert tips from our pediatric specialists.",
    excerptAr: "أعد طفلك لتجربة أسنان أولى إيجابية مع هذه النصائح الخبيرة من أخصائينا في طب الأطفال.",
    content:
      "A child's first dental visit sets the foundation for lifelong oral health habits. Our pediatric team shares expert advice on when to schedule the first visit, how to prepare your child, what to expect during the appointment, and how to make dental care a positive experience. Learn about preventive treatments like fluoride varnish and dental sealants that protect young teeth.",
    contentAr:
      "زيارة الطفل الأولى لطبيب الأسنان تضع الأساس لعادات صحة الفم مدى الحياة. يشارك فريق طب الأطفال لدينا النصائح الخبيرة حول موعد تحديد الزيارة الأولى، وكيفية إعداد طفلك، وما يمكن توقعه خلال الموعد، وكيفية جعل رعاية الأسنان تجربة إيجابية. تعرف على العلاجات الوقائية مثل طلاء الفلورايد والمواد المانعة للتسوس التي تحمي الأسنان الصغيرة.",
    image: "/images/blog/children-dental-visit.jpg",
    category: "Pediatric",
    categoryAr: "طب الأطفال",
    author: "Dr. Sarah Mahmoud",
    authorAr: "د. سارة محمود",
    date: "May 10, 2026",
    dateAr: "١٠ مايو ٢٠٢٦",
    readTime: "7 min read",
    readTimeAr: "٧ دقائق قراءة",
    tags: ["pediatric dentistry", "children's dental health", "first dental visit"],
    tagsAr: ["طب أسنان الأطفال", "صحة أسنان الأطفال", "أول زيارة لطبيب الأسنان"],
  },
  {
    slug: "root-canal-myths-debunked",
    title: "Root Canal Myths Debunked: The Truth About This Life-Saving Treatment",
    titleAr: "خرافات علاج قناة الجذر: الحقيقة حول هذا العلاج المنقذ للحياة",
    excerpt: "Separate fact from fiction about root canal treatment. Modern techniques make it virtually pain-free.",
    excerptAr: "افصل الحقيقة عن الخيال حول علاج قناة الجذر. التقنيات الحديثة تجعله غير مؤلم تقريبًا.",
    content:
      "Root canals have an undeserved reputation for being painful. The reality is that modern root canal treatment is a comfortable procedure that relieves pain. This article debunks common myths, explains the step-by-step process, and highlights how root canal therapy saves natural teeth that would otherwise need extraction. Learn about advanced anesthesia techniques and rotary endodontic technology.",
    contentAr:
      "علاج قناة الجذر له سمعة غير مستحقة لكونه مؤلمًا. الحقيقة هي أن علاج قناة الجذر الحديث هو إجراء مريح يخفف الألم. تفضح هذه المقالة الخرافات الشائعة، وتشرح العملية خطوة بخطوة، وتسلط الضوء على كيفية إنقاذ علاج قناة الجذر للأسنان الطبيعية التي قد تحتاج إلى خلع. تعرف على تقنيات التخدير المتقدمة وتقنية المعالجة اللبية الدوارة.",
    image: "/images/blog/root-canal-myths.jpg",
    category: "General",
    categoryAr: "عام",
    author: "Dr. Nour Ibrahim",
    authorAr: "د. نور إبراهيم",
    date: "April 22, 2026",
    dateAr: "٢٢ أبريل ٢٠٢٦",
    readTime: "5 min read",
    readTimeAr: "٥ دقائق قراءة",
    tags: ["root canal", "dental myths", "endodontics"],
    tagsAr: ["علاج قناة الجذر", "خرافات الأسنان", "علاج لب الأسنان"],
  },
  {
    slug: "smile-makeover-with-veneers",
    title: "Transform Your Smile with Porcelain Veneers: A Complete Overview",
    titleAr: "حوّل ابتسامتك بقشور البورسلين: نظرة شاملة",
    excerpt: "Everything you need to know about porcelain veneers, from consultation to final placement and aftercare.",
    excerptAr: "كل ما تحتاج معرفته عن قشور البورسلين، من الاستشارة إلى التركيب النهائي والرعاية اللاحقة.",
    content:
      "Porcelain veneers offer a dramatic smile transformation in just two visits. This comprehensive overview covers candidacy requirements, the preparation process, what to expect during placement, and how to care for your veneers. Learn how custom-designed veneers can correct discoloration, gaps, chips, and minor misalignment for a flawless, natural-looking smile.",
    contentAr:
      "تقدم قشور البورسلين تحولاً دراماتيكيًا للابتسامة في زيارتين فقط. يغطي هذا النظرة الشاملة متطلبات الأهلية وعملية التحضير وما يمكن توقعه أثناء التركيب وكيفية العناية بقشورك. تعرف على كيفية تصحيح القشور المصممة خصيصًا لتغير اللون والفجوات والكسور وعدم الانتظام الطفيف للحصول على ابتسامة لا تشوبها شائبة وطبيعية المظهر.",
    image: "/images/blog/veneers-guide.jpg",
    category: "Cosmetic",
    categoryAr: "التجميل",
    author: "Dr. Karim Ali",
    authorAr: "د. كريم علي",
    date: "April 5, 2026",
    dateAr: "٥ أبريل ٢٠٢٦",
    readTime: "7 min read",
    readTimeAr: "٧ دقائق قراءة",
    tags: ["veneers", "porcelain veneers", "smile makeover"],
    tagsAr: ["القشور التجميلية", "قشور البورسلين", "تحويل الابتسامة"],
  },
  {
    slug: "importance-of-regular-dental-checkups",
    title: "Why Regular Dental Checkups Matter More Than You Think",
    titleAr: "لماذا الفحوصات الدورية للأسنان أهم مما تعتقد",
    excerpt: "Discover how routine dental visits prevent serious health issues and save money in the long run.",
    excerptAr: "اكتشف كيف تمنع زيارات الأسنان الروتينية المشاكل الصحية الخطيرة وتوفر المال على المدى الطويل.",
    content:
      "Regular dental checkups are about more than just clean teeth. They're essential for detecting oral cancer, gum disease, and other systemic health conditions. This article explains what happens during a comprehensive exam, how often you should visit, and why preventive care is the most cost-effective approach to dental health. Learn about the connection between oral health and overall wellbeing.",
    contentAr:
      "فحوصات الأسنان المنتظمة تتعلق بأكثر من مجرد أسنان نظيفة. إنها ضرورية للكشف عن سرطان الفم وأمراض اللثة والحالات الصحية الجهازية الأخرى. تشرح هذه المقالة ما يحدث أثناء الفحص الشامل، وعدد مرات الزيارة، ولماذا الرعاية الوقائية هي النهج الأكثر فعالية من حيث التكلفة لصحة الأسنان. تعرف على العلاقة بين صحة الفم والرفاهية العامة.",
    image: "/images/blog/dental-checkups.jpg",
    category: "General",
    categoryAr: "عام",
    author: "Dr. Nour Ibrahim",
    authorAr: "د. نور إبراهيم",
    date: "March 18, 2026",
    dateAr: "١٨ مارس ٢٠٢٦",
    readTime: "5 min read",
    readTimeAr: "٥ دقائق قراءة",
    tags: ["dental checkup", "preventive care", "oral health"],
    tagsAr: ["فحص الأسنان", "الرعاية الوقائية", "صحة الفم"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
