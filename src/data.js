// All site content lives here so it can be edited without touching the layout.
// `profile` holds links shared by both languages; `content.en` and `content.ar` hold the text.

export const profile = {
  email: "Sherif.taha.hamed@gmail.com",
  github: "https://github.com/sherifftaha",
  // Leave empty to hide the matching button until the link or file is ready.
  linkedin: "https://www.linkedin.com/in/sherifhassan2",
  cv: "/Sherif-Taha-CV.pdf",
};

const en = {
  meta: {
    title: "Sherif Taha | Odoo Functional Consultant & Developer",
    description:
      "Sherif Taha is an Odoo functional consultant and developer with a pharmacy background. Requirements analysis, Odoo implementation and custom module development.",
  },
  name: "Sherif Taha",
  role: "Odoo Functional Consultant & Developer",
  location: "Mansoura, Egypt · open to work in Cairo",
  ui: {
    switchTo: "عربي",
    switchLabel: "اقرأ الموقع بالعربية",
    menu: "Menu",
    close: "Close",
    downloadCv: "Download CV",
  },
  navLinks: [
    { id: "services", label: "Services" },
    { id: "case-studies", label: "Case studies" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    before: "The right system, ",
    highlight: "prescribed",
    after: " for how your business works.",
    lead:
      "I spent years in hospital pharmacy, where a wrong process has real consequences. I bring the same care to Odoo: diagnose first, then configure, then build the custom modules myself.",
    primary: "See case studies",
    secondary: "Get in touch",
    labelUse: "Use: requirements → implementation → custom development",
    labelAria: "Profile summary",
  },
  label: [
    { term: "Role", value: "Functional Consultant & Developer" },
    { term: "Versions", value: "Odoo 18 & 20, Odoo.sh" },
    { term: "Builds with", value: "Python, XML" },
    { term: "Training", value: "B.Pharm · ITI diploma in BA & automation" },
    { term: "Location", value: "Mansoura, Egypt · open to work in Cairo" },
  ],

  servicesSection: {
    eyebrow: "Services",
    title: "One person from the first workshop to the last line of code.",
    lead:
      "Most projects lose detail in the handover between the consultant and the developer. I do both, so what the business asked for is what gets built.",
  },
  services: [
    {
      step: "01 · Diagnose",
      title: "Requirements & analysis",
      summary: "Understand how the business really runs before anything is configured.",
      points: [
        "Stakeholder interviews and workshops",
        "Current-state and target-state process maps",
        "Clear scope and implementation plan",
      ],
    },
    {
      step: "02 · Treat",
      title: "Implementation",
      summary: "Set up standard Odoo so it fits the process, not the other way round.",
      points: [
        "Sales, Purchase, Inventory, Accounting, Website",
        "Products, price lists, users and approval rules",
        "Data import, user training and go-live support",
      ],
    },
    {
      step: "03 · Follow up",
      title: "Custom development",
      summary: "Build what standard Odoo doesn't cover, and keep it maintainable.",
      points: [
        "Custom modules in Python and XML",
        "B2B portals and website themes",
        "Automations and integrations, deployed on Odoo.sh",
      ],
    },
  ],

  casesSection: {
    eyebrow: "Case studies",
    title: "Problems I've worked through.",
    lead: "Each one follows the same order: the problem, what I did, and where it stands.",
    caseWord: "CASE",
    problem: "The problem",
    work: "What I did",
    result: "Where it stands",
    toolsAria: "Tools used",
  },
  caseStudies: [
    {
      tag: "Client project",
      status: "Built · pre-launch",
      title: "B2B wholesale portal for a fashion brand",
      client: "BlueBee · children's and maternity apparel",
      problem:
        "Wholesale merchants placed orders through chat apps. Orders, payments and stock were hard to track, and every order needed manual follow-up.",
      work: [
        "Interviewed the owners and documented the business rules and ordering flows before building",
        "Built an invite-only wholesale store on Odoo 18 with a custom wholesale module and an Arabic-first theme",
        "Added an invoice lifecycle with payment deadlines, payment-receipt upload and accountant approval",
        "Showed stock as availability levels instead of exact quantities, as the owners required",
      ],
      result: "The complete store is built on Odoo.sh and under owner review ahead of launch.",
      stack: ["Odoo 18", "Odoo.sh", "Python", "XML / QWeb", "B2B eCommerce"],
    },
    {
      tag: "Hospital",
      status: "In use",
      title: "Digital tools for a hospital pharmacy department",
      client: "Mansoura University Children's Hospital",
      problem:
        "The pharmacy department relied on manual calculations and paper files, which cost time and left room for error.",
      work: [
        "Built a calculation program for parenteral nutrition orders",
        "Created spreadsheet tools for recurring pharmacy tasks",
        "Moved department files to an organised cloud archive",
        "Handled day-to-day requests and support for pharmacy staff",
      ],
      result: "The work led to a formal role as Clinical Pharmacist for Digital Health in October 2026.",
      stack: ["Process analysis", "Automation", "Excel", "Healthcare"],
    },
    {
      tag: "Training case study",
      status: "Oct 2026",
      title: "Full Odoo implementation for a multi-branch coffee roastery",
      client: "30-day Odoo functional training, with management acting as the client · Odoo 20 · central warehouse and two branches · 9 user roles",
      problem:
        "In the case, the business had no accounting and no view of each branch's profit. Roasting, blending, branch supply and sales all ran on separate, manual processes.",
      work: [
        "Purchasing: owner approval on every order, lot and expiry tracking (FEFO), 3-way matching, payment and bank reconciliation",
        "Manufacturing: roasting orders with yield loss, and blend recipes that open automatically when a branch requests a blend, so no blend is stocked",
        "Inventory and point of sale: branch resupply through a transit location, min/max reordering, one register per branch with cashier and manager roles, cash in EGP, USD and EUR",
        "Accounting: per-branch revenue and cost of goods sold through fiscal positions and analytic distribution, giving a profit and loss column per branch with no manual tagging",
        "Documented the gaps between standard Odoo and the business process, with a proposed fix for each",
      ],
      result:
        "Taken from the to-be process to a working end-to-end setup and presented to management as the client: purchase, roast, blend, resupply, sell and report profit per branch.",
      stack: ["Odoo 20", "Purchase", "Manufacturing", "Inventory", "Point of Sale", "Accounting"],
    },
  ],

  experienceSection: {
    eyebrow: "Experience",
    title: "From the pharmacy counter to the system behind it.",
    lead:
      "Years of working inside real operations taught me to ask how the work is actually done before deciding what the software should do.",
    education: "Education",
  },
  experience: [
    {
      period: "May 2026 – Present",
      title: "Odoo Consultant & Developer",
      place: "Freelance · Remote",
      text: "Focused on Odoo since May 2026: a B2B wholesale portal with custom modules and an Arabic-first theme, built and maintained for BlueBee as a freelancer, and a full end-to-end implementation as a training case study.",
    },
    {
      period: "Oct 2020 – Present",
      title: "Clinical Pharmacist for Digital Health",
      place: "Mansoura University Children's Hospital",
      text: "Run the pharmacy department's digital work: calculation tools, cloud archiving and day-to-day support. Title formalised in October 2026.",
    },
    {
      period: "Sep 2019 – Oct 2020",
      title: "Hospital Pharmacist",
      place: "Mansoura University Children's Hospital",
      text: "Dispensed medications, reviewed regimens with the clinical team and counselled patients.",
    },
    {
      period: "Jul 2017 – Sep 2019",
      title: "Community Pharmacist",
      place: "Al Tarshouby Pharmacy · Al Halawany Pharmacy",
      text: "Dispensing, patient advice and stock management in busy community pharmacies.",
    },
  ],
  education: [
    {
      title: "Postgraduate Diploma in Business Analysis & Intelligent Automation Development",
      text: "Information Technology Institute (ITI), Mansoura University · 2025",
    },
    { title: "Bachelor of Pharmacy (Clinical Pharmacy)", text: "Faculty of Pharmacy, Mansoura University · 2012 – 2017" },
  ],

  skillsSection: {
    eyebrow: "Skills",
    title: "Odoo first. Everything else supports it.",
    earlierTitle: "Earlier front-end work",
    earlierText: "Before Odoo I built interfaces with React. It's why the portals and themes I deliver look finished.",
  },
  skills: [
    {
      group: "Odoo functional",
      primary: true,
      items: [
        "Purchase",
        "Inventory (multi-warehouse, routes, lots & expiry)",
        "Manufacturing",
        "Point of Sale",
        "Accounting (analytic, fiscal positions, reconciliation)",
        "Loyalty",
        "Users & access rights",
      ],
    },
    {
      group: "Odoo development",
      primary: true,
      items: ["Python", "XML", "Custom modules & themes", "Integrations", "Scheduled actions", "Odoo.sh"],
    },
    { group: "Analysis & automation", items: ["Business analysis", "Process mapping", "Requirements", "UML", "Agile", "RPA (UiPath)"] },
    { group: "Web & data", items: ["JavaScript", "TypeScript", "React", "Angular", "Node.js", ".NET Core", "SQL Server", "MongoDB"] },
    { group: "Tools", items: ["Git", "Jira", "VS Code", "Figma", "Excel"] },
    { group: "Languages", items: ["Arabic (native)", "English (proficient)"] },
  ],
  earlierWork: [
    { label: "Admin dashboard (React)", url: "https://sh-dashboard-syncfusion.netlify.app" },
    { label: "Restaurant booking site (React)", url: "https://sh-little-lemon.netlify.app" },
    { label: "All repositories on GitHub", url: "https://github.com/sherifftaha" },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Tell me what isn't working.",
    lead: "Hiring for an Odoo role, or need a system that fits your business? Send a short note and I'll reply with next steps.",
    email: "Email",
    linkedinValue: "View profile",
    locationLabel: "Location",
    downloadCv: "Download CV",
    name: "Your name",
    yourEmail: "Your email",
    message: "Message",
    placeholder: "What are you trying to fix or build?",
    send: "Send message",
    sending: "Sending…",
    sent: "Thanks, your message is on its way. I'll get back to you soon.",
    error: "The message didn't send. Please try again, or email me directly.",
  },
  footer: "Odoo is a trademark of Odoo S.A. This is an independent site.",
};

const ar = {
  meta: {
    title: "شريف طه | مستشار تطبيق ومطوّر Odoo",
    description:
      "شريف طه مستشار تطبيق ومطوّر Odoo بخلفية في الصيدلة: تحليل المتطلبات، وتطبيق Odoo، وتطوير الموديولات الخاصة.",
  },
  name: "شريف طه",
  role: "مستشار تطبيق ومطوّر Odoo",
  location: "المنصورة، مصر · متاح للعمل في القاهرة",
  ui: {
    switchTo: "English",
    switchLabel: "Read this site in English",
    menu: "القائمة",
    close: "إغلاق",
    downloadCv: "السيرة الذاتية (EN)",
  },
  navLinks: [
    { id: "services", label: "الخدمات" },
    { id: "case-studies", label: "دراسات الحالة" },
    { id: "experience", label: "الخبرة" },
    { id: "contact", label: "تواصل معي" },
  ],

  hero: {
    before: "النظام المناسب، ",
    highlight: "موصوفٌ بدقة",
    after: " لطريقة عمل شركتك.",
    lead:
      "عملتُ سنوات في صيدلة المستشفيات، حيث يكون لأي خطأ في الإجراءات عواقب حقيقية. وأنقل الدقة نفسها إلى Odoo: أشخّص أولًا، ثم أضبط النظام، ثم أبني الموديولات الخاصة بنفسي.",
    primary: "اطّلع على دراسات الحالة",
    secondary: "تواصل معي",
    labelUse: "الاستخدام: تحليل المتطلبات ← التطبيق ← التطوير الخاص",
    labelAria: "ملخص الملف الشخصي",
  },
  label: [
    { term: "الدور", value: "مستشار تطبيق ومطوّر" },
    { term: "الإصدارات", value: "Odoo 18 و Odoo 20 · Odoo.sh" },
    { term: "أدوات البناء", value: "Python · XML" },
    { term: "التأهيل", value: "بكالوريوس صيدلة · دبلومة ITI في تحليل الأعمال والأتمتة" },
    { term: "المقر", value: "المنصورة، مصر · متاح للعمل في القاهرة" },
  ],

  servicesSection: {
    eyebrow: "الخدمات",
    title: "شخص واحد من أول ورشة عمل حتى آخر سطر برمجي.",
    lead:
      "تضيع تفاصيل كثيرة في معظم المشاريع عند التسليم بين الاستشاري والمطوّر. أنا أقوم بالدورين، فيُبنى ما طلبته الشركة فعلًا.",
  },
  services: [
    {
      step: "01 · التشخيص",
      title: "تحليل المتطلبات",
      summary: "أفهم كيف يسير العمل فعلًا قبل ضبط أي إعداد.",
      points: [
        "مقابلات وورش عمل مع أصحاب القرار والمستخدمين",
        "خرائط للإجراءات الحالية والمستهدفة",
        "نطاق عمل واضح وخطة للتطبيق",
      ],
    },
    {
      step: "02 · العلاج",
      title: "تطبيق النظام",
      summary: "أضبط Odoo القياسي ليناسب طريقة العمل، لا العكس.",
      points: [
        "المبيعات والمشتريات والمخزون والحسابات والموقع الإلكتروني",
        "المنتجات وقوائم الأسعار والمستخدمون وقواعد الموافقات",
        "نقل البيانات وتدريب المستخدمين والدعم عند بدء التشغيل",
      ],
    },
    {
      step: "03 · المتابعة",
      title: "التطوير الخاص",
      summary: "أبني ما لا يغطيه Odoo القياسي، بطريقة يسهل صيانتها.",
      points: [
        "موديولات خاصة بلغتي Python وXML",
        "بوابات B2B وقوالب للمواقع",
        "أتمتة وتكاملات مع أنظمة أخرى، تُنشر على Odoo.sh",
      ],
    },
  ],

  casesSection: {
    eyebrow: "دراسات الحالة",
    title: "مشكلات عملتُ على حلّها.",
    lead: "تُعرض كل حالة بالترتيب نفسه: المشكلة، وما قمتُ به، وإلى أين وصلت.",
    caseWord: "حالة",
    problem: "المشكلة",
    work: "ما قمتُ به",
    result: "إلى أين وصلت",
    toolsAria: "الأدوات المستخدمة",
  },
  caseStudies: [
    {
      tag: "مشروع لعميل",
      status: "مكتمل · قبل الإطلاق",
      title: "بوابة بيع بالجملة (B2B) لعلامة أزياء",
      client: "BlueBee · ملابس الأطفال والأمومة",
      problem:
        "كان تجار الجملة يرسلون طلباتهم عبر تطبيقات المحادثة، فصعُبت متابعة الطلبات والمدفوعات والمخزون، واحتاج كل طلب إلى متابعة يدوية.",
      work: [
        "قابلتُ أصحاب العلامة ووثّقتُ قواعد العمل ومسارات الطلب قبل البدء في البناء",
        "بنيتُ متجر جملة لا يدخله إلا المدعوون على Odoo 18، بموديول جملة خاص وقالب مصمم للعربية أولًا",
        "أضفتُ دورة كاملة للفواتير: مهلة للسداد، ورفع إيصال الدفع، واعتماد المحاسب",
        "عرضتُ المخزون في صورة مستويات توفر بدلًا من الكميات الدقيقة، بناءً على طلب أصحاب العلامة",
      ],
      result: "المتجر مكتمل على Odoo.sh، ويراجعه أصحاب العلامة قبل الإطلاق.",
      stack: ["Odoo 18", "Odoo.sh", "Python", "XML / QWeb", "B2B eCommerce"],
    },
    {
      tag: "مستشفى",
      status: "قيد الاستخدام",
      title: "أدوات رقمية لقسم الصيدلة في مستشفى",
      client: "مستشفى الأطفال الجامعي، جامعة المنصورة",
      problem:
        "اعتمد قسم الصيدلة على الحسابات اليدوية والملفات الورقية، مما استهلك الوقت وترك مجالًا للخطأ.",
      work: [
        "بنيتُ برنامجًا لحساب طلبات التغذية الوريدية",
        "أعددتُ أدوات على جداول البيانات للمهام المتكررة في الصيدلة",
        "نقلتُ ملفات القسم إلى أرشيف سحابي منظم",
        "تولّيتُ الطلبات اليومية ودعم فريق الصيدلة",
      ],
      result: "أدى هذا العمل إلى تعييني رسميًا صيدليًا إكلينيكيًا للصحة الرقمية في أكتوبر 2026.",
      stack: ["تحليل الإجراءات", "الأتمتة", "Excel", "الرعاية الصحية"],
    },
    {
      tag: "دراسة حالة تدريبية",
      status: "أكتوبر 2026",
      title: "تطبيق Odoo كامل لمحمصة قهوة متعددة الفروع",
      client: "تدريب وظيفي على Odoo لمدة 30 يومًا، أدّت فيه الإدارة دور العميل · Odoo 20 · مخزن رئيسي وفرعان · 9 أدوار للمستخدمين",
      problem:
        "في هذه الحالة، لم يكن لدى النشاط نظام محاسبي، ولا رؤية لربح كل فرع. وكان التحميص والخلط وتوريد الفروع والبيع يسير كلٌّ منها بإجراءات يدوية منفصلة.",
      work: [
        "المشتريات: موافقة المالك على كل أمر شراء، وتتبع التشغيلات وتواريخ الصلاحية (FEFO)، والمطابقة الثلاثية، والسداد والتسوية البنكية",
        "التصنيع: أوامر تحميص تحسب نسبة الفاقد، ووصفات خلطات تُفتح تلقائيًا عندما يطلب الفرع خلطة، فلا تُخزَّن أي خلطة مسبقًا",
        "المخزون ونقاط البيع: توريد الفروع عبر موقع عبور، وحد أدنى وأقصى لإعادة الطلب، وخزينة لكل فرع بصلاحيات للكاشير والمدير، والتحصيل بالجنيه المصري والدولار واليورو",
        "الحسابات: إيرادات وتكلفة مبيعات لكل فرع عبر الأوضاع الضريبية والتوزيع التحليلي، لتظهر قائمة أرباح وخسائر بعمود لكل فرع دون أي تصنيف يدوي",
        "وثّقتُ الفجوات بين Odoo القياسي وإجراءات العمل، مع حل مقترح لكل فجوة",
      ],
      result:
        "من تصميم الإجراءات المستهدفة إلى إعداد يعمل من البداية إلى النهاية، عُرض على الإدارة بصفتها العميل: الشراء، والتحميص، والخلط، والتوريد، والبيع، وتقرير الربح لكل فرع.",
      stack: ["Odoo 20", "Purchase", "Manufacturing", "Inventory", "Point of Sale", "Accounting"],
    },
  ],

  experienceSection: {
    eyebrow: "الخبرة",
    title: "من الصيدلية إلى النظام الذي يقف خلفها.",
    lead:
      "علّمتني سنوات العمل داخل تشغيل حقيقي أن أسأل كيف يُنجَز العمل فعلًا، قبل أن أقرر ما يجب أن يفعله البرنامج.",
    education: "التعليم",
  },
  experience: [
    {
      period: "مايو 2026 – الآن",
      title: "مستشار تطبيق ومطوّر Odoo",
      place: "عمل حر · عن بُعد",
      text: "أركّز على Odoo منذ مايو 2026: بوابة جملة (B2B) بموديولات خاصة وقالب مصمم للعربية، بنيتُها وأتولى صيانتها لصالح BlueBee كعمل حر، وتطبيق كامل من البداية إلى النهاية في دراسة حالة تدريبية.",
    },
    {
      period: "أكتوبر 2020 – الآن",
      title: "صيدلي إكلينيكي للصحة الرقمية",
      place: "مستشفى الأطفال الجامعي، جامعة المنصورة",
      text: "أتولى العمل الرقمي لقسم الصيدلة: أدوات الحساب، والأرشفة السحابية، والدعم اليومي. صدر المسمى الوظيفي رسميًا في أكتوبر 2026.",
    },
    {
      period: "سبتمبر 2019 – أكتوبر 2020",
      title: "صيدلي مستشفى",
      place: "مستشفى الأطفال الجامعي، جامعة المنصورة",
      text: "صرف الأدوية، ومراجعة الخطط العلاجية مع الفريق الطبي، وإرشاد المرضى.",
    },
    {
      period: "يوليو 2017 – سبتمبر 2019",
      title: "صيدلي مجتمعي",
      place: "صيدلية الطرشوبي · صيدلية الحلواني",
      text: "صرف الأدوية، وإرشاد المرضى، وإدارة المخزون في صيدليات مزدحمة.",
    },
  ],
  education: [
    {
      title: "دبلومة الدراسات العليا في تحليل الأعمال وتطوير الأتمتة الذكية",
      text: "معهد تكنولوجيا المعلومات (ITI)، جامعة المنصورة · 2025",
    },
    { title: "بكالوريوس الصيدلة (صيدلة إكلينيكية)", text: "كلية الصيدلة، جامعة المنصورة · 2012 – 2017" },
  ],

  skillsSection: {
    eyebrow: "المهارات",
    title: "Odoo أولًا، وكل ما عداه يدعمه.",
    earlierTitle: "أعمال سابقة في تطوير الواجهات",
    earlierText: "قبل Odoo بنيتُ واجهات باستخدام React، ولهذا تخرج البوابات والقوالب التي أسلّمها بشكل مكتمل.",
  },
  skills: [
    {
      group: "Odoo: الجانب الوظيفي",
      primary: true,
      items: [
        "Purchase",
        "Inventory (مخازن متعددة، مسارات، تشغيلات وصلاحية)",
        "Manufacturing",
        "Point of Sale",
        "Accounting (محاسبة تحليلية، أوضاع ضريبية، تسويات)",
        "Loyalty",
        "المستخدمون والصلاحيات",
      ],
    },
    {
      group: "Odoo: التطوير",
      primary: true,
      items: ["Python", "XML", "موديولات وقوالب خاصة", "التكاملات", "الإجراءات المجدولة", "Odoo.sh"],
    },
    { group: "التحليل والأتمتة", items: ["تحليل الأعمال", "رسم خرائط الإجراءات", "توثيق المتطلبات", "UML", "Agile", "RPA (UiPath)"] },
    { group: "الويب والبيانات", items: ["JavaScript", "TypeScript", "React", "Angular", "Node.js", ".NET Core", "SQL Server", "MongoDB"] },
    { group: "الأدوات", items: ["Git", "Jira", "VS Code", "Figma", "Excel"] },
    { group: "اللغات", items: ["العربية (اللغة الأم)", "الإنجليزية (إجادة)"] },
  ],
  earlierWork: [
    { label: "لوحة تحكم إدارية (React)", url: "https://sh-dashboard-syncfusion.netlify.app" },
    { label: "موقع حجز لمطعم (React)", url: "https://sh-little-lemon.netlify.app" },
    { label: "كل المستودعات على GitHub", url: "https://github.com/sherifftaha" },
  ],

  contact: {
    eyebrow: "تواصل معي",
    title: "أخبرني بما لا يعمل كما يجب.",
    lead: "تبحث عن موظف لوظيفة في Odoo، أو تحتاج نظامًا يناسب عملك؟ أرسل رسالة قصيرة وسأرد عليك بالخطوات التالية.",
    email: "البريد",
    linkedinValue: "عرض الملف الشخصي",
    locationLabel: "المقر",
    downloadCv: "تحميل السيرة الذاتية (بالإنجليزية)",
    name: "اسمك",
    yourEmail: "بريدك الإلكتروني",
    message: "الرسالة",
    placeholder: "ما الذي تريد إصلاحه أو بناءه؟",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    sent: "شكرًا لك، رسالتك في الطريق وسأرد عليك قريبًا.",
    error: "لم تُرسَل الرسالة. حاول مرة أخرى، أو راسلني على البريد مباشرة.",
  },
  footer: "Odoo علامة تجارية مملوكة لشركة Odoo S.A.، وهذا موقع مستقل.",
};

export const content = { en, ar };
