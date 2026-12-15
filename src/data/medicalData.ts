export type PlatformCategory = 'all' | 'patient_app' | 'clinic_ops' | 'integrations';

export interface PlatformModule {
  id: string;
  number: string;
  title: string;
  category: Exclude<PlatformCategory, 'all'>;
  categoryLabel: string;
  availabilityLabel: string;
  summary: string;
  outcome: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featuredSpan?: boolean;
}

export interface FacilitySector {
  id: string;
  number: string;
  title: string;
  targetTag: string;
  capacityInfo: string;
  summary: string;
  includedModules: string[];
  initials: string;
}

export interface PlatformStandard {
  number: string;
  title: string;
  description: string;
}

export interface ProofOutcome {
  id: string;
  metric: string;
  metricContext: string;
  quote: string;
  personName: string;
  personRole: string;
  organization: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface KpiMetric {
  value: string;
  label: string;
  detail: string;
}

export interface SiteContent {
  brand: {
    shortName: string;
    fullName: string;
    footerSummary: string;
    licenseLabel: string;
    accentColor: string;
    accentHoverColor: string;
  };
  nav: {
    modulesLabel: string;
    standardsLabel: string;
    sectorsLabel: string;
    faqLabel: string;
    contactLabel: string;
    ctaLabel: string;
  };
  hero: {
    kickerRegion: string;
    kickerTag: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageSrc: string;
    imageAlt: string;
  };
  kpis: KpiMetric[];
  modulesSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  modules: PlatformModule[];
  standardsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    proofKicker: string;
    proofTitle: string;
  };
  standards: PlatformStandard[];
  proofs: ProofOutcome[];
  sectorsSection: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  sectors: FacilitySector[];
  demoSection: {
    kicker: string;
    title: string;
    subtitle: string;
    privacyNote: string;
  };
  faqSection: {
    kicker: string;
    title: string;
  };
  faqs: FaqItem[];
  contact: {
    cardTitle: string;
    phone: string;
    email: string;
    hours: string;
    supportHoursShort: string;
    address: string;
  };
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_healthtech_app_1797356233260.jpg',
  alt: 'جهاز لوحي وهاتف ذكي يعرضان لوحة تحكم وتطبيق الحضري كير لإدارة المنشآت الصحية وجدولة المواعيد',
};

export const KPI_METRICS: KpiMetric[] = [
  {
    value: '+140',
    label: 'منشأة صحية شريكة',
    detail: 'مستشفيات ومجمعات طبية ومختبرات',
  },
  {
    value: '99.95%',
    label: 'استقرار وتشغيل سحابي',
    detail: 'بنية تحتية عالية الاعتمادية',
  },
  {
    value: '62%',
    label: 'تقليص وقت الانتظار والاستقبال',
    detail: 'بفضل الحجز والتسجيل الذكي',
  },
  {
    value: '14 يوماً',
    label: 'متوسط مدة التفعيل والربط',
    detail: 'إعداد كامل وتدريب للطاقم الطبي',
  },
];

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'patient-mobile-app',
    number: '01.',
    title: 'تطبيق المراجعين وحجز المواعيد بهوية المنشأة',
    category: 'patient_app',
    categoryLabel: 'تجربة المريض والتطبيق',
    availabilityLabel: 'iOS و Android · هوية مخصصة',
    summary:
      'تطبيق جوال باسم وشعار منشأتك يتيح للمراجعين حجز المواعيد، تأكيد الحضور، استلام التنبيهات الآلية، والاطلاع على الوصفات ونتائج الفحوصات بسهولة.',
    outcome: 'خفض نسبة التغيب عن المواعيد بنسبة 48% خلال أول 3 أشهر من التفعيل',
    highlights: [
      'إطلاق التطبيق باسم وشعار المنشأة الصحية (White-Label)',
      'تذكير تلقائي بالمواعيد عبر الإشعارات والرسائل النصية',
      'دفع إلكتروني مسبق واستعراض سجل الزيارات والفواتير',
    ],
    image: '/src/assets/images/platform_clinic_workflow_1797356231580.jpg',
    imageAlt: 'مدير عمليات وطبيبة يراجعان جدول المواعيد وحركة المرضى عبر تطبيق الحضري كير',
    featuredSpan: true,
  },
  {
    id: 'emr-clinic-management',
    number: '02.',
    title: 'الملف الطبي الإلكتروني وإدارة العيادات (EMR)',
    category: 'clinic_ops',
    categoryLabel: 'إدارة المنشأة والعيادات',
    availabilityLabel: 'لوحة تحكم سحابية للأطباء',
    summary:
      'واجهة سريرية سريعة للأطباء والتمريض لتوثيق التاريخ المرضي، العلامات الحيوية، التشخيص، وإصدار الوصفات الإلكترونية وإدارة قوائم الانتظار.',
    outcome: 'توفير 7 دقائق في توثيق كل زيارة طبية مقارنة بالأنظمة التقليدية',
    highlights: [
      'قوالب فحص مخصصة لكل تخصص طبي (باطنية، أسنان، جلدية، أطفال)',
      'تنظيم آلي لطابور الانتظار وشاشات النداء داخل العيادات',
      'صلاحيات دقيقة تحمي سرية الملفات الطبية بين الأقسام',
    ],
  },
  {
    id: 'lab-radiology-portal',
    number: '03.',
    title: 'إدارة المختبرات والأشعة وإصدار النتائج الفوري',
    category: 'clinic_ops',
    categoryLabel: 'إدارة المنشأة والعيادات',
    availabilityLabel: 'ربط مباشر مع الأجهزة المخبرية',
    summary:
      'متابعة دورة العينة من سحبها بالباركود حتى اعتماد النتيجة من الطبيب المخبري، مع إرسال نسخة PDF مشفرة تلقائياً إلى تطبيق المريض.',
    outcome: 'تقليل أخطاء إدخال النتائج اليدوية بنسبة 96% عبر الربط الآلي',
    highlights: [
      'تتبع العينات بالباركود وتنبيهات الحالات الحرجة',
      'إتاحة نتائج المختبر والأشعة للمريض والطبيب لحظياً',
      'أرشيف رقمي لنتائج الفحوصات السابقة لمقارنة المؤشرات',
    ],
    image: '/src/assets/images/service_diagnostics_lab_1797355838867.jpg',
    imageAlt: 'تكامل نظام الحضري كير مع أجهزة المختبرات الطبية لإصدار النتائج رقمياً',
  },
  {
    id: 'billing-insurance',
    number: '04.',
    title: 'الفوترة الإلكترونية وإدارة المطالبات التأمينية',
    category: 'clinic_ops',
    categoryLabel: 'إدارة المنشأة والعيادات',
    availabilityLabel: 'تدقيق مالي وتأميني آلي',
    summary:
      'محرك مالي متكامل لإصدار الفواتير، إدارة خصومات الباقات والعقود، التحقق من تغطية التأمين، وتقليل مرفوضات المطالبات.',
    outcome: 'رفع كفاءة التحصيل وتسريع تسوية المطالبات التأمينية بنسبة 35%',
    highlights: [
      'إصدار فواتير إلكترونية متوافقة مع المتطلبات الضريبية',
      'تنبيهات فورية لنواقص المستندات قبل رفع المطالبة',
      'تقارير يومية للإيرادات حسب الفرع والعيادة والطبيب',
    ],
  },
  {
    id: 'executive-analytics',
    number: '05.',
    title: 'مركز التحليلات ومؤشرات الأداء للمنشآت متعددة الفروع',
    category: 'integrations',
    categoryLabel: 'التكامل والأمان',
    availabilityLabel: 'تقارير تنفيذية لحظية',
    summary:
      'لوحة قيادة موحدة للإدارة التنفيذية لمتابعة نسب إشغال العيادات، أوقات انتظار المرضى، أداء الكوادر، وتدفق الإيرادات عبر كافة الفروع.',
    outcome: 'رؤية تشغيلية موحدة لجميع الفروع من شاشة واحدة في الوقت الفعلي',
    highlights: [
      'مقارنة أداء الفروع والعيادات يومياً وأسبوعياً',
      'قياس رضا المراجعين بعد كل زيارة عبر تقييم فوري في التطبيق',
      'تصدير التقارير المالية والتشغيلية بضغطة زر',
    ],
    featuredSpan: true,
  },
  {
    id: 'api-security-compliance',
    number: '06.',
    title: 'الربط البرمجي (API) وحوكمة أمن البيانات الصحية',
    category: 'integrations',
    categoryLabel: 'التكامل والأمان',
    availabilityLabel: 'تشفير شامل وسجلات تدقيق',
    summary:
      'بنية ربط معيارية تدعم التكامل مع أنظمة المستشفيات القائمة، برامج المحاسبة، وبوابات الدفع، مع تشفير كامل ونسخ احتياطي يومي.',
    outcome: 'حماية صارمة للبيانات الصحية مع سجل تدقيق كامل لكل عملية وصول',
    highlights: [
      'واجهات برمجية موثقة للربط مع أنظمة ERP وأجهزة المختبر',
      'تشفير البيانات أثناء النقل والتخزين وصلاحيات متعددة المستويات',
      'نسخ احتياطي سحابي آلي يضمن استمرارية الأعمال دون توقف',
    ],
  },
];

export const PLATFORM_STANDARDS: PlatformStandard[] = [
  {
    number: '01.',
    title: 'أمان وخصوصية بيانات المنشآت والمرضى',
    description:
      'صُممت البنية السحابية لتطبيق الحضري كير بعزل كامل لبيانات كل منشأة صحية، مع تشفير متقدم وصلاحيات وصول دقيقة وسجلات تدقيق شاملة.',
  },
  {
    number: '02.',
    title: 'تفعيل سريع وترحيل سلس للبيانات',
    description:
      'يتولى فريق التنفيذ الهندسي لدينا نقل ملفات المرضى وجداول العيادات من نظامكم السابق وتدريب الكوادر الطبية والإدارية خلال أسبوعين.',
  },
  {
    number: '03.',
    title: 'تطبيق بهوية منشأتك وتحديثات مستمرة',
    description:
      'يحصل شركاؤنا على تطبيق خاص يحمل هوية منشأتهم الصحية دون تكاليف تطوير من الصفر، مع تحديثات أمنية ومزايا دورية مشمولة.',
  },
];

export const PROOF_OUTCOMES: ProofOutcome[] = [
  {
    id: 'proof-1',
    metric: '48% انخفاضاً',
    metricContext: 'في نسبة عدم حضور المواعيد بعد إطلاق تطبيق المراجعين',
    quote:
      'كنا نواجه ضغطاً كبيراً على مركز الاتصال وتأخراً في تأكيد المواعيد عبر 18 عيادة. بعد تفعيل تطبيق الحضري كير بهوية مجمعنا، أصبح أكثر من 70% من الحجوزات يتم ذاتياً عبر الجوال، وانخفضت حالات التغيب للنصف تقريباً.',
    personName: 'د. فهد الجبرين',
    personRole: 'المدير التنفيذي',
    organization: 'مجمع النخبة الطبي التخصصي',
  },
  {
    id: 'proof-2',
    metric: '3 دقائق',
    metricContext: 'وصول نتائج التحاليل لتطبيق المراجع فور اعتماد الطبيب المخبري',
    quote:
      'الربط المباشر بين أجهزة المختبر وتطبيق الحضري كير أنهى مكالمات الاستفسار عن جاهزية النتائج وطباعة الأوراق. الآن يستلم المراجع تقريره الموثق فور الاعتماد، ما رفع سرعة الخدمة ورضا العملاء بشكل ملموس.',
    personName: 'أ. لمياء الحربي',
    personRole: 'مديرة العمليات التشغيلية',
    organization: 'شبكة مختبرات الدقة التشخيصية',
  },
];

export const FACILITY_SECTORS: FacilitySector[] = [
  {
    id: 'sector-clinics',
    number: '01.',
    title: 'المجمعات والعيادات التخصصية',
    targetTag: 'عيادات مفردة ومتعددة الفروع',
    capacityInfo: 'يدعم من 3 إلى 100+ عيادة',
    summary:
      'حل متكامل لإدارة حجوزات الأطباء، قوائم الانتظار، الملف الطبي الإلكتروني، وتطبيق المراجعين بهوية المجمع الطبي.',
    includedModules: [
      'تطبيق جوال للمرضى بهوية المجمع',
      'إدارة طابور الانتظار والملف الطبي',
      'الفوترة الإلكترونية والتذكير الآلي',
    ],
    initials: 'ع ت',
  },
  {
    id: 'sector-hospitals',
    number: '02.',
    title: 'المستشفيات والمراكز الجراحية',
    targetTag: 'منشآت متعددة الأقسام',
    capacityInfo: 'تكامل أقسام ووحدات رعاية',
    summary:
      'تنظيم تدفق المراجعين بين العيادات الخارجية، المختبرات، الأشعة، والصيدلية مع لوحة قيادة مركزية للإدارة الطبية.',
    includedModules: [
      'صلاحيات متعددة الأقسام والتخصصات',
      'إدارة المطالبات التأمينية والموافقات',
      'ربط برمجي مع الأنظمة القائمة (API)',
    ],
    initials: 'م ج',
  },
  {
    id: 'sector-labs',
    number: '03.',
    title: 'المختبرات ومراكز الأشعة',
    targetTag: 'مراكز تشخيصية مستقلة',
    capacityInfo: 'ربط أجهزة وتتبع عينات',
    summary:
      'أتمتة استقبال الطلبات، تتبع العينات بالباركود، وتوصيل التقارير المخبرية وتقارير الأشعة للمراجعين والأطباء عبر التطبيق.',
    includedModules: [
      'جدولة سحب العينات المنزلية والفرعية',
      'إصدار فوري لنتائج PDF الموثقة',
      'بوابة خاصة للأطباء المحيلين',
    ],
    initials: 'م خ',
  },
  {
    id: 'sector-homecare',
    number: '04.',
    title: 'شركات ومراكز الرعاية المنزلية',
    targetTag: 'فرق طبية متنقلة',
    capacityInfo: 'تتبع مسار الفرق والزيارات',
    summary:
      'منظومة مخصصة لجدولة الزيارات المنزلية، توجيه الكوادر الميدانية، توثيق العلامات الحيوية من الموقع، وإشراك الأسرة في التقرير.',
    includedModules: [
      'تطبيق خاص للأطباء والممرضين الميدانيين',
      'جدولة جغرافية ذكية للزيارات',
      'تقارير متابعة لحظية لذوي المريض',
    ],
    initials: 'ر م',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'هل يظهر التطبيق باسم منشأتنا الصحية وشعارنا؟',
    answer:
      'نعم، نوفر خيار التطبيق ذو الهوية الخاصة (White-Label) بحيث يُنشر التطبيق على متجري Apple App Store وGoogle Play باسم وشعار وألوان منشأتكم الصحية، مع ارتباطه الكامل بلوحة التحكم السحابية.',
  },
  {
    id: 'faq-2',
    question: 'كم تستغرق مدة التفعيل ونقل البيانات من نظامنا الحالي؟',
    answer:
      'يستغرق التفعيل القياسي للمجمعات والعيادات 10 إلى 14 يوماً عمل، ويشمل تهيئة المنصة، استيراد بيانات المرضى والمواعيد السابقة، ربط الفوترة، وتدريب الكوادر الطبية والإدارية.',
  },
  {
    id: 'faq-3',
    question: 'هل تعمل المنصة للمنشآت متعددة الفروع من لوحة واحدة؟',
    answer:
      'بكل تأكيد. تتيح منظومة الحضري كير إدارة كافة الفروع من لوحة تحكم مركزية واحدة مع إمكانية تخصيص الجداول والأسعار والصلاحيات لكل فرع على حدة.',
  },
  {
    id: 'faq-4',
    question: 'كيف يتم التسعير؟ وهل توجد عقود مرنة للعيادات الناشئة؟',
    answer:
      'تعتمد باقات الاشتراك على حجم المنشأة وعدد الأطباء أو الفروع والوحدات المفعلة، مع باقات مرنة تبدأ من العيادات المستقلة وتصل إلى حلول المؤسسات الكبرى للمستشفيات وشبكات المختبرات.',
  },
  {
    id: 'faq-5',
    question: 'ماذا عن الدعم الفني والتحديثات بعد إطلاق النظام؟',
    answer:
      'تشمل جميع الباقات دعماً فنياً مخصصاً للفرق التشغيلية، ومراقبة مستمرة لأداء الخوادم، وتحديثات دورية للنظام وتطبيق الجوال دون أي رسوم تطوير إضافية.',
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    shortName: 'الحضري كير',
    fullName: 'الحضري كير للحلول والتطبيقات الصحية',
    footerSummary:
      'شركة تقنية صحية متخصصة في تطوير وتوفير التطبيقات الذكية والأنظمة السحابية للمستشفيات والمجمعات الطبية والمختبرات ومراكز الرعاية.',
    licenseLabel: 'منصة سحابية معتمدة للمنشآت الصحية · أمان وخصوصية بيانات متقدمة',
    accentColor: '#0D7A72',
    accentHoverColor: '#095D57',
  },
  nav: {
    modulesLabel: 'مميزات التطبيق',
    standardsLabel: 'الأمان والتكامل',
    sectorsLabel: 'قطاعات المنشآت',
    faqLabel: 'الأسئلة الشائعة',
    contactLabel: 'تواصل معنا',
    ctaLabel: 'اطلب عرضاً تجريبياً',
  },
  hero: {
    kickerRegion: 'تطبيق ومنصة للمنشآت الصحية',
    kickerTag: 'للمستشفيات والمجمعات الطبية والمختبرات',
    headline: 'تطبيق ذكي ومنظومة تشغيل متكاملة لرفع كفاءة منشأتك الصحية',
    subheadline:
      'توفر شركة الحضري كير للمنشآت الصحية تطبيقاً خاصاً للمراجعين ولوحة تحكم سحابية موحدة لأتمتة حجوزات المواعيد، الملف الطبي الإلكتروني، المختبرات، والفوترة الطبية.',
    primaryCta: 'اطلب عرضاً تجريبياً',
    secondaryCta: 'استكشف مميزات التطبيق',
    imageSrc: HERO_MEDIA.src,
    imageAlt: HERO_MEDIA.alt,
  },
  kpis: KPI_METRICS,
  modulesSection: {
    kicker: 'وحدات المنظومة والتطبيق',
    title: 'كل ما تحتاجه المنشأة الصحية لإدارة المرضى والعمليات في منصة واحدة',
    subtitle:
      'وحدات مترابطة تمنح إدارتك الطبية رؤية لحظية، وتوفر للمراجع تجربة حجز ومتابعة سلسة عبر الجوال.',
  },
  modules: PLATFORM_MODULES,
  standardsSection: {
    kicker: 'البنية التقنية والأمان',
    title: 'معايير هندسية وأمنية مصممة لبيئة الرعاية الصحية الحساسة',
    subtitle:
      'نجمع في الحضري كير بين سهولة الاستخدام للكوادر الطبية وموثوقية البنية السحابية لضمان عمل منشأتك دون انقطاع.',
    proofKicker: 'نتائج المنشآت الشريكة',
    proofTitle: 'أثر تشغيلي ملموس في العيادات والمختبرات المعتمدة للمنصة',
  },
  standards: PLATFORM_STANDARDS,
  proofs: PROOF_OUTCOMES,
  sectorsSection: {
    kicker: 'حلول مخصصة حسب نوع المنشأة',
    title: 'منظومة مرنة تتكيف مع حجم ونشاط منشأتك الصحية',
    subtitle:
      'سواء كنت تدير عيادة تخصصية، مجمعاً طبياً، مختبراً تشخيصياً، أو شبكة مستشفيات، تتهيأ المنصة لتناسب سير عملك.',
  },
  sectors: FACILITY_SECTORS,
  demoSection: {
    kicker: 'تواصل مع فريق الحلول الصحية',
    title: 'اطلب عرضاً تجريبياً مخصصاً لمنشأتك',
    subtitle:
      'أدخل بيانات منشأتك وسيتواصل معك مستشار الحلول الصحية لتقديم عرض حي للمنصة والتطبيق.',
    privacyNote: 'تُستخدم بياناتك فقط لتنسيق العرض التجريبي وتقديم عرض السعر.',
  },
  faqSection: {
    kicker: 'إجابات لمديري المنشآت الصحية',
    title: 'الأسئلة الشائعة',
  },
  faqs: FAQ_ITEMS,
  contact: {
    cardTitle: 'مبيعات المنشآت والدعم التقني',
    phone: '+966 11 490 2800',
    email: 'partners@alhadaricare.tech',
    hours: 'فريق المبيعات والتفعيل: الأحد – الخميس (9:00 ص – 6:00 م) · الدعم التقني: 24/7',
    supportHoursShort: 'الدعم التقني للمنشآت متاح على مدار الساعة 24/7',
    address: 'حي العليا، برج الأعمال التقنية، الرياض',
  },
};

export const COLOR_PRESETS = [
  { name: 'تركوازي طبي', accent: '#0D7A72', hover: '#095D57' },
  { name: 'أزرق إكلينيكي', accent: '#1E40AF', hover: '#1E3A8A' },
  { name: 'زمردي عميق', accent: '#047857', hover: '#065F46' },
  { name: 'أردوازي رصين', accent: '#334155', hover: '#1E293B' },
  { name: 'عنابي علاجي', accent: '#881337', hover: '#6B0F2B' },
];
