/* ==========================================================================
   VerbaDeck — Interactive Demo Engine, Bilingual i18n (AR/EN), Checkout Modal
   ========================================================================== */

// ============================================================================
// 1. CENTRAL CONFIGURATION — Edit your links or prices here anytime
// ============================================================================
const SITE_CONFIG = {
  brandName: "VerbaDeck",
  telegramUsername: "tchabizEN",
  telegramChannel: "https://t.me/VerbaDeck",
  instagramUsername: "amir_tch7",
  instagram: "https://www.instagram.com/amir_tch7",
  instagramDm: "https://ig.me/m/amir_tch7",
  email: "amirtca127@gmail.com",

  // Optional: Paste your Payhip product URLs here when ready for automatic PayPal/Card checkout.
  // If left empty (""), clicking PayPal/Card smoothly opens a pre-filled order message.
  payhipLinks: {
    ar: {
      bundle: "",
      single: ""
    },
    en: {
      bundle: "",
      single: ""
    }
  },

  pricing: {
    ar: {
      single: 2,
      bundle: 5,
      bundleOld: 10
    },
    en: {
      single: 2,
      bundle: 5,
      bundleOld: 10
    }
  }
};

// ============================================================================
// 2. REAL VERIFIED SHOWCASE CARDS (Copied directly from Oxford 3000 V4.1)
// ============================================================================
const DEMO_CARDS = [
  {
    id: 13,
    word: "afraid",
    pos: "adj.",
    cefr: "A1",
    ipa: "/əˈfreɪd/",
    def_en: "feeling fear or worry about something",
    meaning_ar: "خَائِفٌ / قَلِقٌ",
    ex1_en: 'The little cat was <span class="hl">afraid</span> of the loud thunder.',
    ex1_ar: "كانت القطة الصغيرة خائفة من صوت الرعد العالي.",
    ex2_en: 'Don\'t be <span class="hl">afraid</span> to ask questions in class.',
    ex2_ar: "لا تخف من طرح الأسئلة في الفصل.",
    image: "assets/demo/01_afraid.jpg",
    audio: {
      uk: "assets/demo/01_afraid_uk.mp3",
      us: "assets/demo/01_afraid_us.mp3",
      ex1: "assets/demo/01_afraid_ex1.mp3",
      ex2: "assets/demo/01_afraid_ex2.mp3"
    }
  },
  {
    id: 1005,
    word: "bridge",
    pos: "n.",
    cefr: "A2",
    ipa: "/brɪdʒ/",
    def_en: "a structure built over a river, road, or railway to allow people and vehicles to cross",
    meaning_ar: "جِسْرٌ / كُوبْرِي",
    ex1_en: 'We drove across the long stone <span class="hl">bridge</span> over the Nile.',
    ex1_ar: "قدنا السيارة عبر الجسر الحجري الطويل فوق النيل.",
    ex2_en: 'Engineers designed a pedestrian <span class="hl">bridge</span> near the school.',
    ex2_ar: "صمم المهندسون جسراً للمشاة بالقرب من المدرسة.",
    image: "assets/demo/02_bridge.jpg",
    audio: {
      uk: "assets/demo/02_bridge_uk.mp3",
      us: "assets/demo/02_bridge_us.mp3",
      ex1: "assets/demo/02_bridge_ex1.mp3",
      ex2: "assets/demo/02_bridge_ex2.mp3"
    }
  },
  {
    id: 1774,
    word: "academic",
    pos: "adj.",
    cefr: "B1",
    ipa: "/ˌæk.əˈdem.ɪk/",
    def_en: "connected with education, schools, universities, and scholarly study",
    meaning_ar: "أَكَادِيمِيٌّ / دِرَاسِيٌّ",
    ex1_en: 'The university year is divided into two main <span class="hl">academic</span> terms.',
    ex1_ar: "تنقسم السنة الجامعية إلى فصلين دراسيين رئيسيين.",
    ex2_en: 'She received a prize for her high <span class="hl">academic</span> performance in biology.',
    ex2_ar: "حصلت على جائزة لأدائها الأكاديمي المتميز في علم الأحياء.",
    image: "assets/demo/03_academic.jpg",
    audio: {
      uk: "assets/demo/03_academic_uk.mp3",
      us: "assets/demo/03_academic_us.mp3",
      ex1: "assets/demo/03_academic_ex1.mp3",
      ex2: "assets/demo/03_academic_ex2.mp3"
    }
  },
  {
    id: 3145,
    word: "satellite",
    pos: "n.",
    cefr: "B2",
    ipa: "/ˈsæt.əl.aɪt/",
    def_en: "an electronic device launched into orbit around the Earth to collect information or relay signals",
    meaning_ar: "قَمَرٌ صِنَاعِيٌّ",
    ex1_en: 'A new weather <span class="hl">satellite</span> transmits detailed cloud images every hour.',
    ex1_ar: "يرسل قمر صناعي جديد للطقس صوراً تفصيلية للسحب كل ساعة.",
    ex2_en: 'Navigation apps rely on signals from multiple <span class="hl">satellites</span> in space.',
    ex2_ar: "تعتمد تطبيقات الملاحة على إشارات من عدة أقمار صناعية في الفضاء.",
    image: "assets/demo/04_satellite.jpg",
    audio: {
      uk: "assets/demo/04_satellite_uk.mp3",
      us: "assets/demo/04_satellite_us.mp3",
      ex1: "assets/demo/04_satellite_ex1.mp3",
      ex2: "assets/demo/04_satellite_ex2.mp3"
    }
  },
  {
    id: 14,
    word: "after",
    pos: "prep.",
    cefr: "A1",
    ipa: "/ˈɑːf.tə(r)/",
    def_en: "later in time than an event; following behind",
    meaning_ar: "بَعْدَ",
    ex1_en: 'We usually go for a short walk <span class="hl">after</span> dinner.',
    ex1_ar: "نذهب عادة في نزهة قصيرة مشياً بعد العشاء.",
    ex2_en: 'Tuesday comes right <span class="hl">after</span> Monday.',
    ex2_ar: "يأتي يوم الثلاثاء مباشرة بعد يوم الاثنين.",
    image: "",
    audio: {
      uk: "assets/demo/05_after_uk.mp3",
      us: "assets/demo/05_after_us.mp3",
      ex1: "assets/demo/05_after_ex1.mp3",
      ex2: "assets/demo/05_after_ex2.mp3"
    }
  }
];

// ============================================================================
// 3. BILINGUAL TRANSLATIONS (Arabic + English)
// ============================================================================
const I18N = {
  ar: {
    pageTitle: "VerbaDeck — رزم Anki احترافية لتعلم اللغات",
    "nav.decks": "اللغات والرزم",
    "nav.demo": "تجربة البطاقة",
    "nav.features": "المميزات",
    "nav.pricing": "الأسعار",
    "nav.faq": "الأسئلة الشائعة",
    "nav.tryFree": "جرّب 200 كلمة مجاناً",

    "hero.badge": "متوافق مع Anki على الكمبيوتر والأندرويد والآيفون و AnkiWeb",
    "hero.title": "أتقن أهم كلمات اللغة في 15 دقيقة يومياً.",
    "hero.subtitle":
      "رزم Anki مصممة بعناية وفق مستويات CEFR، بنطق بريطاني وأمريكي، تحكم مدمج بسرعة النطق، أمثلة صوتية عملية، ورسوم توضيحية تعليمية واضحة.",
    "hero.ctaBundle": "احصل على الباقة الكاملة — $5",
    "hero.ctaFree": "جرّب 200 كلمة مجاناً",
    "hero.trust1": "دفع مرة واحدة بدون اشتراك",
    "hero.trust2": "تحميل فوري بصيغة .apkg",
    "hero.trust3": "3,308 كلمة (A1 إلى B2)",

    "demo.liveBadge": "معاينة حية",
    "demo.again": "مجدداً",
    "demo.hard": "صعب",
    "demo.good": "جيد",
    "demo.easy": "سهل",
    "demo.revealMeaning": "إظهار المعنى بالعربية",
    "demo.revealEx": "إظهار ترجمة المثال",
    "demo.functionNote": "كلمة وظيفية/نحوية: يتم إخفاء إطار الصورة تلقائياً للحفاظ على نظافة البطاقة.",
    "demo.hint":
      "جرّب بنفسك: اضغط على UK أو US، غيّر سرعة النطق إلى 0.6x، وتنقّل بين 5 بطاقات حقيقية من مستويات A1 إلى B2.",

    "langs.kicker": "كتالوج اللغات",
    "langs.title": "اختر لغتك المستهدفة",
    "langs.sub":
      "نبني كل رزمة بالاعتماد على أشهر القوائم الرسمية المعتمدة لكل لغة وفق مستويات CEFR، بنفس الجودة والتصميم الموحد.",
    "langs.live": "متاح الآن",
    "langs.soon": "قريباً",
    "langs.enTitle": "الإنجليزية — Oxford 3000",
    "langs.enSub": "القائمة الرسمية لأهم 3,308 كلمة أساسية",
    "langs.enCta": "عرض الباقات والأسعار",
    "langs.deTitle": "الألمانية — Goethe A1–B2",
    "langs.deSub": "مفردات معهد غوته الرسمية مع الأدوات Der/Die/Das والجمع",
    "langs.frTitle": "الفرنسية — DELF A1–B2",
    "langs.frSub": "المفردات الأساسية لاختبارات DELF و TCF مع النطق الفرنسي الواضح",
    "langs.esTitle": "الإسبانية — DELE A1–B2",
    "langs.esSub": "مفردات معهد ثيربانتس الأساسية مع الأمثلة الصوتية والصور",
    "langs.notifyCta": "تابع الإطلاق على تليجرام",

    "stats.words": "بطاقة مصنفة بدقة (A1–B2)",
    "stats.audio": "تسجيل صوتي (UK + US + جملتين)",
    "stats.images": "رسم توضيحي تعليمي مفلتر",
    "stats.speeds": "سرعات نطق مدمجة (1x / 0.75x / 0.6x)",

    "feat.kicker": "لماذا VerbaDeck؟",
    "feat.title": "مصممة لحفظ حقيقي بدون تشتيت",
    "feat.sub":
      "كل تفصيلة في القالب والوسائط تم اختبارها على تطبيق Anki وموقع AnkiWeb لتعمل بسلاسة من أول ثانية.",
    "feat.f1Title": "نطق بريطاني وأمريكي + أمثلة صوتية",
    "feat.f1Desc":
      "كل بطاقة تحتوي على 4 مقاطع صوتية واضحة: نطق الكلمة باللهجتين البريطانية والأمريكية ونطق جملتين كاملتين في سياق يومي.",
    "feat.f2Title": "تحكم مدمج بسرعة النطق",
    "feat.f2Desc":
      "أبطئ النطق إلى 0.75x أو 0.6x بضغطة زر واحدة داخل البطاقة لسماع مخارج الحروف بوضوح بدون أي إضافات خارجية.",
    "feat.f3Title": "رسوم تعليمية وفلترة ذكية",
    "feat.f3Desc":
      "رسوم توضيحية واضحة تعبّر عن المعنى مباشرة، مع إخفاء إطار الصورة تلقائياً للكلمات النحوية مثل حروف الجر وأدوات الربط.",
    "feat.f4Title": "تفكير بالإنجليزي قبل كشف العربي",
    "feat.f4Desc":
      "التعريف الإنجليزي يظهر أولاً لتعوّد عقلك على الفهم المباشر، والترجمة العربية مخفية خلف زر كشف فوري عند الحاجة.",
    "feat.f5Title": "توافق كامل مع كل الأجهزة و AnkiWeb",
    "feat.f5Desc":
      "قالب متجاوب بمقاسات مدروسة ليظهر كامل البطاقة على شاشة الهاتف والكمبيوتر و AnkiWeb بدون روابط مكسورة.",
    "feat.f6Title": "تدرج منظم ومحتوى نظيف",
    "feat.f6Desc":
      "رزم مقسمة بوضوح من A1 إلى B2 لتبدأ من مستواك مباشرة، مع أمثلة يومية عملية ونظيفة ومناسبة لجميع الأعمار.",

    "cmp.badTitle": "الرزم المجانية العشوائية",
    "cmp.b1": "كلمات مدموجة بدون ترتيب مستويات واضح.",
    "cmp.b2": "صور عشوائية غير معبّرة أو غياب الصور بالكامل.",
    "cmp.b3": "صوت آلي قديم بلهجة واحدة وبدون نطق للأمثلة.",
    "cmp.b4": "أعطال في الصوت والصور على موقع AnkiWeb والهاتف.",
    "cmp.b5": "لا يوجد تحكم في سرعة النطق داخل البطاقة.",
    "cmp.goodTitle": "رزم VerbaDeck الاحترافية",
    "cmp.g1": "مقسمة بدقة إلى A1 و A2 و B1 و B2 مع ملف شامل مرتب.",
    "cmp.g2": "3,011 رسماً توضيحياً تعليمياً (أكثر من 91% من الكلمات).",
    "cmp.g3": "4 تسجيلات لكل كلمة: نطق بريطاني + أمريكي + نطق الجملتين.",
    "cmp.g4": "مفحوصة بالكامل وتعمل بسلاسة على التطبيق و AnkiWeb.",
    "cmp.g5": "أزرار سرعة نطق مدمجة (1x / 0.75x / 0.6x) بدون إضافات.",

    "price.kicker": "الأسعار والباقات",
    "price.title": "دفع مرة واحدة، ملكك للأبد",
    "price.sub": "جرّب أول 200 كلمة مجاناً وتأكد من الجودة بنفسك قبل ما تدفع دولاراً واحداً.",
    "price.t1Tier": "للتجربة",
    "price.t1Name": "عينة مجانية — 200 كلمة",
    "price.t1Desc": "أول 200 كلمة من مستوى A1 بكامل المميزات لتجربة القالب والصوتيات والصور بنفسك.",
    "price.t1Price": "مجاناً",
    "price.t1Note": "16.2 ميجابايت",
    "price.t1F1": "200 بطاقة من المستوى الأول A1",
    "price.t1F2": "نطق UK + US ونطق الأمثلة + التحكم بالسرعة",
    "price.t1F3": "188 رسماً توضيحياً تعليمياً + توافق AnkiWeb",
    "price.t1Cta": "تحميل العينة المجانية (.apkg)",
    "price.t1Foot": "تحميل مباشر فوري بدون تسجيل",

    "price.t2Tier": "مستوى واحد",
    "price.t2Name": "اختر مستواك (A1 أو A2 أو B1 أو B2)",
    "price.t2Desc": "مناسب إذا كنت تريد التركيز على مستوى محدد فقط من Oxford 3000.",
    "price.once": "دفع مرة واحدة",
    "price.bundleNote": "عرض الإطلاق (أو 1,000 دج)",
    "price.t2F1": "مستوى كامل واحد (من 727 إلى 900 كلمة)",
    "price.t2F2": "جميع الصوتيات (UK + US + جملتين لكل كلمة)",
    "price.t2F3": "الرسوم التعليمية + أزرار سرعة النطق",
    "price.t2F4": "دعم فني عبر إنستغرام وتليجرام",
    "price.t2Cta": "اطلب مستوى واحد",

    "price.popular": "عرض الإطلاق",
    "price.t3Tier": "الباقة الشاملة",
    "price.t3Name": "Oxford 3000 الكاملة (A1–B2)",
    "price.t3Desc": "جميع المستويات الأربعة كاملة في ملفات منفصلة + ملف واحد مجمع مرتب بـ Subdecks.",
    "price.t3F1": "جميع الـ 3,308 كلمة (A1 + A2 + B1 + B2)",
    "price.t3F2": "5 ملفات .apkg (كل مستوى مستقل + الملف الشامل)",
    "price.t3F3": "13,232 مقطعاً صوتياً + 3,011 رسماً توضيحياً",
    "price.t3F4": "تحديثات مجانية للرزمة + دعم سريع عبر إنستغرام وتليجرام",
    "price.t3Cta": "احصل على الباقة الكاملة",
    "price.payMethodsShort": "PayPal / بطاقة • كريبتو USDT • دفع محلي بالجزائر",

    "steps.kicker": "طريقة الاستعمال",
    "steps.title": "ابدأ في أقل من دقيقتين",
    "steps.sub": "لا تحتاج أي إعدادات معقدة أو إضافات إضافية — كل شيء مبرمج داخل الملف.",
    "steps.s1Title": "ثبّت تطبيق Anki",
    "steps.s1Desc":
      "تطبيق Anki مجاني تماماً على الكمبيوتر والأندرويد (AnkiDroid) والويب (AnkiWeb)، ومتوفر أيضاً على الآيفون (AnkiMobile).",
    "steps.s2Title": "افتح ملف .apkg",
    "steps.s2Desc":
      "بعد التحميل اضغط مباشرة على الملف (أو اختر Import من داخل التطبيق) وسيتم استيراد البطاقات مع كل الصور والصوتيات تلقائياً.",
    "steps.s3Title": "راجع 15 دقيقة يومياً",
    "steps.s3Desc":
      "خصص 15–20 كلمة جديدة يومياً، وسيقوم نظام التكرار المتباعد (SRS) في Anki بتذكيرك بكل كلمة قبل أن تنساها.",

    "faq.kicker": "الأسئلة الشائعة",
    "faq.title": "كل ما تحتاج معرفته قبل الشراء",
    "faq.q1": "هل تعمل الرزم على الهاتف (أندرويد وآيفون) والكمبيوتر؟",
    "faq.a1":
      "نعم، القالب مصمم ومتوافق بالكامل مع Anki Desktop (ويندوز، ماك، لينكس)، و AnkiDroid (أندرويد)، و AnkiMobile (آيفون وآيباد)، وحتى موقع AnkiWeb في المتصفح بما في ذلك أزرار سرعة النطق والصور.",
    "faq.q2": "هل السعر اشتراك شهري أم دفع لمرة واحدة؟",
    "faq.a2":
      "دفع لمرة واحدة فقط. بمجرد استلام ملفات .apkg تصبح ملكك للأبد وتعمل حتى بدون اتصال بالإنترنت بعد استيرادها في تطبيق Anki.",
    "faq.q3": "كيف أستلم الملفات بعد الدفع؟",
    "faq.a3":
      "عند الدفع المحلي داخل الجزائر (BaridiMob / CCP) أو الكريبتو (USDT) أو PayPal، نرسل لك جميع ملفات المستويات مباشرة عبر رسائل إنستغرام (@amir_tch7) أو تليجرام (@tchabizEN) فور التأكيد.",
    "faq.q4": "لماذا لا تحتوي بعض الكلمات مثل (after, because, the) على صورة؟",
    "faq.a4":
      "لأن بعض الكلمات المجردة جداً أو غير القابلة للتصوير لا تتوفر لها رسمة دقيقة، فنقوم بإخفاء إطار الصورة تلقائياً لتبقى البطاقة نظيفة ومركزة على الأمثلة والنطق (بينما تحتوي 3,011 كلمة — أكثر من 91% — على رسوم توضيحية دقيقة).",
    "faq.q5": "متى تتوفر رزم الألمانية والفرنسية والإسبانية؟",
    "faq.a5":
      "نعمل عليها بالتدريج بنفس الجودة والمعايير (البداية بالألمانية Goethe A1–B2 ثم الفرنسية والإسبانية). انضم لقناة VerbaDeck على تليجرام ليصلك إشعار فور إطلاق كل لغة جديدة مع العينة المجانية الخاصة بها.",

    "cta.title": "جاهز تبدأ حفظ الكلمات بذكاء؟",
    "cta.sub": "حمّل عينة الـ 200 كلمة المجانية الآن أو احصل على حزمة Oxford 3000 الكاملة دفعة واحدة.",
    "cta.btnBuy": "احصل على الباقة الكاملة",
    "cta.btnChannel": "انضم لقناة VerbaDeck",

    "footer.desc": "رزم Anki مصممة بعناية لتعلم أهم مفردات اللغات العالمية بالصوت والصور التعليمية.",
    "footer.channel": "قناة تليجرام",
    "footer.support": "التواصل عبر تليجرام",
    "footer.instagram": "إنستغرام (@amir_tch7)",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.disclaimer": "منتج مستقل متوافق مع تطبيق Anki ولا يتبع رسمياً لـ Anki أو Oxford University Press.",

    "modal.title": "اختر طريقة الدفع المناسبة",
    "modal.pickLevel": "اختر المستوى المطلوب:",
    "modal.igTitle": "الطلب السريع عبر رسائل إنستغرام (@amir_tch7)",
    "modal.igDesc": "الأسرع — الدفع المحلي بالجزائر (BaridiMob / CCP: 1,000 دج) أو PayPal / USDT",
    "modal.paypalTitle": "PayPal أو بطاقة بنكية",
    "modal.paypalDesc": "دفع دولي سريع واستلام فوري لملفات .apkg",
    "modal.cryptoTitle": "كريبتو (USDT / Binance Pay)",
    "modal.cryptoDesc": "تواصل سريع عبر تليجرام @tchabizEN أو إنستغرام @amir_tch7",
    "modal.localTitle": "الدفع المحلي داخل الجزائر عبر تليجرام (BaridiMob / CCP)",
    "modal.localDesc": "إرسال فوري للملفات عبر @tchabizEN بعد التحويل",
    "modal.note": "تحتاج مساعدة قبل الدفع؟ راسلني مباشرة على إنستغرام @amir_tch7 أو تليجرام @tchabizEN أو الإيميل amirtca127@gmail.com",
    "modal.bundleTitle": "Oxford 3000 — الباقة الكاملة (A1–B2)",
    "modal.bundleSub": "3,308 كلمة • 5 ملفات .apkg",
    "modal.singleTitle": "Oxford 3000 — مستوى واحد",
    "modal.singleSub": "ملف .apkg كامل للمستوى المختار"
  },

  en: {
    pageTitle: "VerbaDeck — Smart CEFR Anki Decks for Language Mastery",
    "nav.decks": "Decks",
    "nav.demo": "Live Demo",
    "nav.features": "Features",
    "nav.pricing": "Pricing",
    "nav.faq": "FAQ",
    "nav.tryFree": "Try 200 Words Free",

    "hero.badge": "Compatible with Anki Desktop, Mobile & AnkiWeb",
    "hero.title": "Master Core Vocabulary in 15 Minutes a Day.",
    "hero.subtitle":
      "Curated CEFR Anki decks with dual UK/US audio, built-in playback speed controls, spoken example sentences, and clean educational illustrations.",
    "hero.ctaBundle": "Get Full Bundle — $5",
    "hero.ctaFree": "Try 200 Words Free",
    "hero.trust1": "One-time payment",
    "hero.trust2": "Instant .apkg download",
    "hero.trust3": "3,308 Words (A1–B2)",

    "demo.liveBadge": "Live Card Demo",
    "demo.again": "Again",
    "demo.hard": "Hard",
    "demo.good": "Good",
    "demo.easy": "Easy",
    "demo.revealMeaning": "Reveal Arabic Translation",
    "demo.revealEx": "Show Arabic translation",
    "demo.functionNote": "Function/grammar word: image frame hidden automatically for clean review.",
    "demo.hint":
      "Try it live: press UK or US, switch playback speed to 0.6x, and browse 5 real cards across A1 to B2.",

    "langs.kicker": "Language Catalog",
    "langs.title": "Choose Your Language",
    "langs.sub":
      "Every deck is built from the most respected CEFR vocabulary standard for each language, sharing the same clean design and audio controls.",
    "langs.live": "Available Now",
    "langs.soon": "Coming Soon",
    "langs.enTitle": "English — Oxford 3000",
    "langs.enSub": "3,308 essential English-Arabic cards across A1–B2",
    "langs.enCta": "View Pricing",
    "langs.deTitle": "German — Goethe A1–B2",
    "langs.deSub": "Official Goethe-Institut vocabulary with Der/Die/Das articles & audio",
    "langs.frTitle": "French — DELF A1–B2",
    "langs.frSub": "Essential DELF & TCF vocabulary with crisp native-style pronunciation",
    "langs.esTitle": "Spanish — DELE A1–B2",
    "langs.esSub": "Instituto Cervantes core vocabulary with spoken examples & visuals",
    "langs.notifyCta": "Follow Launch on Telegram",

    "stats.words": "Structured CEFR cards (A1–B2)",
    "stats.audio": "Audio clips (UK + US + 2 examples)",
    "stats.images": "Filtered educational illustrations",
    "stats.speeds": "Built-in speeds (1x / 0.75x / 0.6x)",

    "feat.kicker": "Why VerbaDeck?",
    "feat.title": "Engineered for Retention Without Clutter",
    "feat.sub":
      "Every card field, audio slot, and layout detail is tested on Anki Desktop, Mobile, and AnkiWeb so everything works on day one.",
    "feat.f1Title": "Dual UK & US Audio + Spoken Examples",
    "feat.f1Desc":
      "Every card includes 4 crystal-clear audio tracks: British pronunciation, American pronunciation, and two full spoken example sentences.",
    "feat.f2Title": "Built-In Playback Speed Controls",
    "feat.f2Desc":
      "Slow down any word or sentence to 0.75x or 0.6x with one tap right inside the card — zero Anki add-ons required.",
    "feat.f3Title": "Curated Illustrations & Smart Filtering",
    "feat.f3Desc":
      "Clear educational illustrations for visual words, while grammar/function words automatically hide empty image frames.",
    "feat.f4Title": "English-First Recall with Spoiler Reveal",
    "feat.f4Desc":
      "See the concise English definition first to train direct thinking, then tap to reveal the Arabic translation only when needed.",
    "feat.f5Title": "100% Tested on Mobile & AnkiWeb",
    "feat.f5Desc":
      "Compact responsive layout fits cleanly on phones and desktops, with AnkiWeb-safe audio slots and zero broken media.",
    "feat.f6Title": "Clean CEFR Progression",
    "feat.f6Desc":
      "Neatly organized from A1 through B2 with family-friendly, everyday examples so you build vocabulary in the right order.",

    "cmp.badTitle": "Random Free Shared Decks",
    "cmp.b1": "Unorganized word dumps with no CEFR progression.",
    "cmp.b2": "Mismatched stock photos or hundreds of blank broken images.",
    "cmp.b3": "Robotic single-accent audio with no spoken example sentences.",
    "cmp.b4": "Broken JavaScript audio and images on AnkiWeb or mobile.",
    "cmp.b5": "No built-in speed controls for difficult words.",
    "cmp.goodTitle": "VerbaDeck Curated Decks",
    "cmp.g1": "Clean A1, A2, B1, and B2 decks plus a unified subdeck bundle.",
    "cmp.g2": "3,011 curated educational illustrations (91%+ visual coverage).",
    "cmp.g3": "4 spoken tracks per note: UK, US, Example 1, and Example 2.",
    "cmp.g4": "Verified media integrity working seamlessly on App and AnkiWeb.",
    "cmp.g5": "Native 1x / 0.75x / 0.6x speed selector built directly into every card.",

    "price.kicker": "Simple Pricing",
    "price.title": "Pay Once, Keep Forever",
    "price.sub": "Download 200 free A1 cards first and experience the full quality before spending a dollar.",
    "price.t1Tier": "Free Trial",
    "price.t1Name": "Free Sample — 200 Words",
    "price.t1Desc": "The first 200 cards of Level A1 with full audio, illustrations, and speed controls.",
    "price.t1Price": "Free",
    "price.t1Note": "16.2 MB .apkg",
    "price.t1F1": "200 verified Oxford 3000 A1 cards",
    "price.t1F2": "UK + US audio, spoken examples & speed controls",
    "price.t1F3": "188 educational illustrations + AnkiWeb compatible",
    "price.t1Cta": "Download Free Sample (.apkg)",
    "price.t1Foot": "Direct download, no signup required",

    "price.t2Tier": "Single Level",
    "price.t2Name": "Pick Any Level (A1, A2, B1, or B2)",
    "price.t2Desc": "Ideal if you want to focus on one specific CEFR tier of Oxford 3000.",
    "price.once": "one-time",
    "price.bundleNote": "Launch price • one-time",
    "price.t2F1": "1 full CEFR level (727 to 900 cards)",
    "price.t2F2": "Full UK/US word audio + 2 spoken examples per card",
    "price.t2F3": "Educational illustrations + built-in speed selector",
    "price.t2F4": "Direct support via Instagram & Telegram",
    "price.t2Cta": "Get Single Level",

    "price.popular": "Launch Offer",
    "price.t3Tier": "Complete Bundle",
    "price.t3Name": "Full Oxford 3000 (A1–B2)",
    "price.t3Desc": "All 4 separate level packages plus 1 unified deck organized into A1–B2 subdecks.",
    "price.t3F1": "All 3,308 words across A1, A2, B1, and B2",
    "price.t3F2": "5 .apkg files (4 individual levels + 1 complete deck)",
    "price.t3F3": "13,232 audio clips + 3,011 curated illustrations",
    "price.t3F4": "Free deck updates + priority Instagram & Telegram support",
    "price.t3Cta": "Get Full Bundle",
    "price.payMethodsShort": "PayPal / Card • Crypto (USDT) • Instant Delivery",

    "steps.kicker": "How It Works",
    "steps.title": "Start Learning in Under 2 Minutes",
    "steps.sub": "Zero plugins or complicated setup — everything is pre-wired inside the .apkg file.",
    "steps.s1Title": "Install Anki",
    "steps.s1Desc":
      "Download Anki free for Windows, macOS, Linux, or AnkiDroid on Android (AnkiMobile is also available on iOS).",
    "steps.s2Title": "Open the .apkg File",
    "steps.s2Desc":
      "Double-click or import the downloaded file — all cards, audio tracks, and illustrations load automatically.",
    "steps.s3Title": "Review 15 Minutes Daily",
    "steps.s3Desc":
      "Study 15–20 new words a day and let Anki's spaced repetition algorithm schedule reviews right before you forget.",

    "faq.kicker": "FAQ",
    "faq.title": "Everything You Should Know",
    "faq.q1": "Do these decks work on Android, iPhone, Desktop, and AnkiWeb?",
    "faq.a1":
      "Yes. The custom V4 template is verified across Anki Desktop (Windows, macOS, Linux), AnkiDroid (Android), AnkiMobile (iOS), and AnkiWeb in the browser — including speed controls and illustrations.",
    "faq.q2": "Is this a recurring subscription or a one-time payment?",
    "faq.a2":
      "One-time payment only. Once you download the .apkg files, you own them forever and can study completely offline inside Anki.",
    "faq.q3": "How do I receive the files after paying?",
    "faq.a3":
      "Orders via Instagram DM (@amir_tch7), Telegram (@tchabizEN), PayPal, or Crypto (USDT) are delivered directly right after confirmation.",
    "faq.q4": "Why don't function words like 'after' or 'the' show an image?",
    "faq.a4":
      "For the few abstract or sensitive entries without an accurate illustration, VerbaDeck automatically hides the image frame cleanly — while 3,011 cards (over 91%) include crisp educational visuals.",
    "faq.q5": "When will German, French, and Spanish decks launch?",
    "faq.a5":
      "They are next on our roadmap (starting with German Goethe A1–B2, followed by French DELF and Spanish DELE). Join the VerbaDeck Telegram channel to get notified first with free sample decks.",

    "cta.title": "Ready to Build Lasting Vocabulary?",
    "cta.sub": "Download the 200-word free sample right now or unlock the complete Oxford 3000 bundle today.",
    "cta.btnBuy": "Get Full Bundle",
    "cta.btnChannel": "Join VerbaDeck Channel",

    "footer.desc": "Curated CEFR Anki decks with dual pronunciation, speed controls, and clear educational visuals.",
    "footer.channel": "Telegram Channel",
    "footer.support": "Telegram Support",
    "footer.instagram": "Instagram (@amir_tch7)",
    "footer.rights": "All rights reserved.",
    "footer.disclaimer": "Independent product compatible with Anki; not affiliated with Anki or Oxford University Press.",

    "modal.title": "Choose Your Payment Method",
    "modal.pickLevel": "Select your level:",
    "modal.igTitle": "Fast Order via Instagram DM (@amir_tch7)",
    "modal.igDesc": "Fastest option — PayPal, Crypto (USDT), or local Algeria transfer",
    "modal.paypalTitle": "PayPal or Bank Card",
    "modal.paypalDesc": "Fast international checkout and instant .apkg delivery",
    "modal.cryptoTitle": "Crypto (USDT / Binance Pay)",
    "modal.cryptoDesc": "Fast checkout via Telegram @tchabizEN or Instagram @amir_tch7",
    "modal.localTitle": "Local Payment in Algeria via Telegram (BaridiMob / CCP)",
    "modal.localDesc": "Direct file delivery on @tchabizEN after transfer",
    "modal.note": "Questions before buying? Message @amir_tch7 on Instagram, @tchabizEN on Telegram, or email amirtca127@gmail.com",
    "modal.bundleTitle": "Oxford 3000 — Full Bundle (A1–B2)",
    "modal.bundleSub": "3,308 cards • 5 .apkg files",
    "modal.singleTitle": "Oxford 3000 — Single Level",
    "modal.singleSub": "1 complete CEFR level .apkg file"
  }
};

// ============================================================================
// 4. APPLICATION STATE
// ============================================================================
let currentLang = detectInitialLang();
let currentCardIndex = 0;
let currentSpeed = 1.0;
let activeAudio = null;
let activeAudioBtn = null;
let modalPlan = "bundle";
let modalSelectedLevel = "A1";

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (q === "ar" || q === "en") return q;
  try {
    const saved = localStorage.getItem("verbadeck_lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch (_) {}
  return navigator.language && navigator.language.toLowerCase().startsWith("ar") ? "ar" : "ar";
}

// ============================================================================
// 5. LANGUAGE & PRICING APPLICATION
// ============================================================================
function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dict.pageTitle;

  try {
    localStorage.setItem("verbadeck_lang", lang);
  } catch (_) {}

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Update dynamic prices
  const prices = SITE_CONFIG.pricing[lang];
  const priceSingleEl = document.getElementById("priceSingle");
  const priceBundleEl = document.getElementById("priceBundle");
  const priceBundleOldEl = document.getElementById("priceBundleOld");
  const heroBundleBtn = document.querySelector("#heroBundleBtn span");

  if (priceSingleEl) priceSingleEl.textContent = `$${prices.single}`;
  if (priceBundleEl) priceBundleEl.textContent = `$${prices.bundle}`;
  if (priceBundleOldEl) priceBundleOldEl.textContent = `$${prices.bundleOld}`;
  if (heroBundleBtn) {
    heroBundleBtn.textContent =
      lang === "ar"
        ? `احصل على الباقة الكاملة — $${prices.bundle}`
        : `Get Full Bundle — $${prices.bundle}`;
  }

  // Toggle active lang pill
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  // Show Algeria local payment option prominently in Arabic mode (also keep visible if user prefers)
  const localPayEl = document.getElementById("payLocalLink");
  if (localPayEl) {
    localPayEl.style.display = lang === "ar" ? "flex" : "none";
  }

  // Refresh dynamic card labels & modal if open
  renderCard(currentCardIndex, false);
  if (document.getElementById("checkoutModal").classList.contains("open")) {
    updateCheckoutModal();
  }
}

// ============================================================================
// 6. INTERACTIVE ANKI CARD ENGINE (Real Audio + Speed + Spoiler)
// ============================================================================
function stopActiveAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (activeAudioBtn) {
    activeAudioBtn.classList.remove("playing");
    activeAudioBtn = null;
  }
}

function playCardAudio(slot, btnEl) {
  const card = DEMO_CARDS[currentCardIndex];
  const src = card.audio[slot];
  if (!src) return;

  stopActiveAudio();

  const audio = new Audio(src);
  audio.playbackRate = currentSpeed;
  activeAudio = audio;
  activeAudioBtn = btnEl;
  btnEl.classList.add("playing");

  audio.addEventListener("ended", () => {
    if (activeAudio === audio) {
      btnEl.classList.remove("playing");
      activeAudio = null;
      activeAudioBtn = null;
    }
  });

  audio.addEventListener("error", () => {
    btnEl.classList.remove("playing");
  });

  audio.play().catch(() => {
    btnEl.classList.remove("playing");
  });
}

function renderCard(index, resetSpoilers = true) {
  stopActiveAudio();
  currentCardIndex = (index + DEMO_CARDS.length) % DEMO_CARDS.length;
  const card = DEMO_CARDS[currentCardIndex];
  const dict = I18N[currentLang];

  document.getElementById("demoCounter").textContent = `${currentCardIndex + 1} / ${DEMO_CARDS.length}`;
  document.getElementById("cardWord").textContent = card.word;
  document.getElementById("cardPos").textContent = card.pos;
  document.getElementById("cardCefr").textContent = card.cefr;
  document.getElementById("cardIpa").textContent = card.ipa;
  document.getElementById("cardDefEn").textContent = card.def_en;
  document.getElementById("cardEx1En").innerHTML = card.ex1_en;
  document.getElementById("cardEx2En").innerHTML = card.ex2_en;

  const imgWrap = document.getElementById("cardImageWrap");
  const imgEl = document.getElementById("cardImage");
  const fnNote = document.getElementById("functionWordNote");
  const fnNoteText = document.getElementById("functionWordNoteText");

  if (card.image) {
    imgEl.src = card.image;
    imgEl.alt = `${card.word} educational illustration`;
    imgWrap.classList.remove("is-hidden");
    fnNote.classList.remove("visible");
  } else {
    imgWrap.classList.add("is-hidden");
    fnNoteText.textContent = dict["demo.functionNote"];
    fnNote.classList.add("visible");
  }

  const meaningBtn = document.getElementById("btnRevealMeaning");
  const meaningText = document.getElementById("meaningBtnText");
  const ex1Btn = document.getElementById("btnRevealEx1");
  const ex2Btn = document.getElementById("btnRevealEx2");

  if (resetSpoilers || !meaningBtn.classList.contains("revealed")) {
    meaningBtn.classList.remove("revealed");
    meaningText.textContent = dict["demo.revealMeaning"];
  }
  if (resetSpoilers || !ex1Btn.classList.contains("revealed")) {
    ex1Btn.classList.remove("revealed");
    ex1Btn.textContent = dict["demo.revealEx"];
  }
  if (resetSpoilers || !ex2Btn.classList.contains("revealed")) {
    ex2Btn.classList.remove("revealed");
    ex2Btn.textContent = dict["demo.revealEx"];
  }
}

// ============================================================================
// 7. CHECKOUT MODAL ENGINE
// ============================================================================
function buildTelegramUrl(message) {
  return `https://t.me/${SITE_CONFIG.telegramUsername}?text=${encodeURIComponent(message)}`;
}

function updateCheckoutModal() {
  const dict = I18N[currentLang];
  const prices = SITE_CONFIG.pricing[currentLang];
  const isSingle = modalPlan === "single";
  const amount = isSingle ? prices.single : prices.bundle;

  const planTitle = isSingle
    ? `${dict["modal.singleTitle"]} (${modalSelectedLevel})`
    : dict["modal.bundleTitle"];
  const planSub = isSingle ? dict["modal.singleSub"] : dict["modal.bundleSub"];

  document.getElementById("modalPlanTitle").textContent = planTitle;
  document.getElementById("modalPlanSub").textContent = planSub;
  document.getElementById("modalPlanPrice").textContent = `$${amount}`;

  const picker = document.getElementById("levelPicker");
  picker.classList.toggle("visible", isSingle);
  picker.querySelectorAll(".level-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.level === modalSelectedLevel);
  });

  // Payment links
  const payhipUrl = SITE_CONFIG.payhipLinks[currentLang][modalPlan];
  const igLink = document.getElementById("payInstagramLink");
  const paypalLink = document.getElementById("payPaypalLink");
  const cryptoLink = document.getElementById("payCryptoLink");
  const localLink = document.getElementById("payLocalLink");

  const orderLabelAr = isSingle
    ? `مستوى ${modalSelectedLevel} من Oxford 3000 ($${amount})`
    : `الباقة الكاملة Oxford 3000 جميع المستويات A1–B2 ($${amount})`;
  const orderLabelEn = isSingle
    ? `Oxford 3000 Level ${modalSelectedLevel} ($${amount})`
    : `Oxford 3000 Full Bundle A1–B2 ($${amount})`;

  const msgIg =
    currentLang === "ar"
      ? `السلام عليكم، أريد طلب ${orderLabelAr} من VerbaDeck.`
      : `Hello! I would like to buy ${orderLabelEn} from VerbaDeck.`;

  const msgPaypal =
    currentLang === "ar"
      ? `السلام عليكم، أريد طلب ${orderLabelAr} من VerbaDeck والدفع عبر PayPal.`
      : `Hello! I would like to buy ${orderLabelEn} from VerbaDeck via PayPal.`;

  const msgCrypto =
    currentLang === "ar"
      ? `السلام عليكم، أريد طلب ${orderLabelAr} من VerbaDeck والدفع عبر كريبتو (USDT / Binance Pay).`
      : `Hello! I would like to buy ${orderLabelEn} from VerbaDeck via Crypto (USDT / Binance Pay).`;

  const msgLocal = `السلام عليكم، أريد طلب ${orderLabelAr} من VerbaDeck والدفع محلياً داخل الجزائر (BaridiMob / CCP).`;

  if (igLink) {
    igLink.href = SITE_CONFIG.instagramDm;
    igLink.dataset.copyMsg = msgIg;
  }
  paypalLink.href = payhipUrl ? payhipUrl : buildTelegramUrl(msgPaypal);
  cryptoLink.href = buildTelegramUrl(msgCrypto);
  localLink.href = buildTelegramUrl(msgLocal);
}

function openCheckoutModal(plan) {
  modalPlan = plan === "single" ? "single" : "bundle";
  updateCheckoutModal();
  const modal = document.getElementById("checkoutModal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

// ============================================================================
// 8. EVENT WIRING
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Year in footer
  const yr = document.getElementById("yearNow");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Language switcher buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Mobile menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Demo card navigation
  document.getElementById("demoPrevBtn").addEventListener("click", () => renderCard(currentCardIndex - 1, true));
  document.getElementById("demoNextBtn").addEventListener("click", () => renderCard(currentCardIndex + 1, true));
  document.querySelectorAll("[data-rate-next]").forEach((btn) => {
    btn.addEventListener("click", () => renderCard(currentCardIndex + 1, true));
  });

  // Audio play buttons
  document.querySelectorAll("[data-audio-slot]").forEach((btn) => {
    btn.addEventListener("click", () => playCardAudio(btn.dataset.audioSlot, btn));
  });

  // Playback speed buttons
  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSpeed = parseFloat(btn.dataset.speed) || 1.0;
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
      if (activeAudio) {
        activeAudio.playbackRate = currentSpeed;
      }
    });
  });

  // Spoiler toggles
  document.getElementById("btnRevealMeaning").addEventListener("click", function () {
    const card = DEMO_CARDS[currentCardIndex];
    const textEl = document.getElementById("meaningBtnText");
    if (this.classList.toggle("revealed")) {
      textEl.textContent = card.meaning_ar;
    } else {
      textEl.textContent = I18N[currentLang]["demo.revealMeaning"];
    }
  });

  document.getElementById("btnRevealEx1").addEventListener("click", function () {
    const card = DEMO_CARDS[currentCardIndex];
    if (this.classList.toggle("revealed")) {
      this.textContent = card.ex1_ar;
    } else {
      this.textContent = I18N[currentLang]["demo.revealEx"];
    }
  });

  document.getElementById("btnRevealEx2").addEventListener("click", function () {
    const card = DEMO_CARDS[currentCardIndex];
    if (this.classList.toggle("revealed")) {
      this.textContent = card.ex2_ar;
    } else {
      this.textContent = I18N[currentLang]["demo.revealEx"];
    }
  });

  // FAQ accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const willOpen = !item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Checkout modal triggers
  document.querySelectorAll("[data-open-checkout]").forEach((btn) => {
    btn.addEventListener("click", () => openCheckoutModal(btn.dataset.openCheckout));
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeCheckoutModal);
  document.getElementById("checkoutModal").addEventListener("click", (e) => {
    if (e.target.id === "checkoutModal") closeCheckoutModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCheckoutModal();
  });

  document.querySelectorAll(".level-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      modalSelectedLevel = pill.dataset.level;
      updateCheckoutModal();
    });
  });

  // Auto-copy order text when clicking Instagram DM checkout so buyer can paste & send immediately
  const igCheckoutBtn = document.getElementById("payInstagramLink");
  if (igCheckoutBtn) {
    igCheckoutBtn.addEventListener("click", () => {
      const msg = igCheckoutBtn.dataset.copyMsg;
      if (msg && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(() => {});
      }
    });
  }

  // Initial render
  applyLanguage(currentLang);
});
