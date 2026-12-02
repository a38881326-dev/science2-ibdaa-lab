// المحتوى العلمي الإثرائي المبسّط بالصور لطالبات الصف الثاني الابتدائي (عمر ٨ - ٩ سنوات)
// مطابق ١٠٠٪ لكتاب العلوم ف١ (طبعة ١٤٤٨هـ / ٢٠٢٦م) من ص ١ إلى ص ١٣٥ — بكلمات قصيرة جداً وبطاقات مصورة واضحة

window.SCHOOL_CONFIG = {
  ministry: "وزارة التعليم — المملكة العربية السعودية",
  schoolName: "الابتدائية الحادية والستون",
  teacherName: "أ. وفاء الرضيان",
  principalName: "أ. حليمة زبير هوساوي",
  platformTitle: "نجمات مختبر الإبداع",
  platformSubtitle: "الخطط الإثرائية التفاعلية لمادة العلوم — الصف الثاني الابتدائي (ف١)",
  bookReference: "كتاب العلوم للصف الثاني الابتدائي (الجزء الأول ١٤٤٨هـ) — ص ١ إلى ص ١٣٥",
  classes: ["ثاني ١", "ثاني ٢", "ثاني ٣"],
  defaultTeacherPin: "2030",
  motivationalQuotes: [
    "أهلاً بالعالمة العبقرية! كل إجابة صحيحة تضيء نجمة باسمكِ ✨",
    "أنتِ فخر الابتدائية الحادية والستون! استمتعي بالصور والألعاب 🌸",
    "العالمات الصغيرات مبدعات.. انطلقي واجمعي أوسمة التفوق 👑"
  ]
};

window.ENRICHMENT_ISLANDS = [
  {
    id: "island-1",
    number: 1,
    emoji: "🌱",
    badgeEmoji: "🌸",
    badgeTitle: "عالمة النبات الذكية",
    title: "واحة النباتات العجيبة",
    shortHook: "اكتشفي بالصور أجزاء النبات وكيف تنمو البذرة!",
    unitTitle: "الوحدة الأولى: النباتات والحيوانات",
    chapterTitle: "الفصل الأول: النباتات",
    lessonsTitle: "الدرس ١: حاجات المخلوقات الحية • الدرس ٢: النباتات تنتج نباتات جديدة",
    pageRange: "ص ١٠ – ٤٩",
    enrichmentLevel: "الملاحظة العلمية، ربط الجزء بالوظيفة، والتنبؤ بالصور",
    theme: {
      gradient: "from-emerald-400 via-teal-400 to-lime-400",
      cardBg: "#ecfdf5",
      borderColor: "#10b981",
      accentColor: "#059669",
      pillBg: "#d1fae5"
    },
    peerRoles: [
      "أشرح لزميلاتي أجزاء النبات (تدريس أقران)",
      "أساعد معلمتي أ. وفاء في عرض البذور (إعانة المعلمة)",
      "أشارك بمعلومة عن فائدة النباتات"
    ],
    games: [
      {
        id: "g1-1",
        type: "classify",
        lessonRef: "الدرس ١: حاجات المخلوقات الحية (ص ٣٤) + الدرس ٢ (ص ٤٠)",
        skillTag: "ربط الجزء بوظيفته بالصور",
        title: "أجزاء النبات بالصور 🌿",
        instruction: "اضغطي على الصورة في الأعلى ثم اختاري عملها الصحيح:",
        image: "assets/book/ch1_plant_parts.jpg",
        imageCaption: "أجزاء النبات — كتاب العلوم ص ٣٤",
        pairs: [
          {
            id: "p1",
            scene: "leaf_sun",
            itemIcon: "🍃",
            itemLabel: "الأوراق",
            targetIcon: "☀️",
            targetLabel: "تصنع الغذاء بضوء الشمس"
          },
          {
            id: "p2",
            scene: "stem_water",
            itemIcon: "🌿",
            itemLabel: "الساق",
            targetIcon: "💧",
            targetLabel: "تنقل الماء وتدعم النبات"
          },
          {
            id: "p3",
            scene: "roots_soil",
            itemIcon: "🌱",
            itemLabel: "الجذور",
            targetIcon: "🪴",
            targetLabel: "تثبت النبات وتمتص الماء"
          },
          {
            id: "p4",
            img: "assets/choices/flower_yellow.jpg",
            itemIcon: "🌼",
            itemLabel: "الزهرة",
            targetIcon: "🍎",
            targetLabel: "تكوّن البذور والثمار"
          }
        ],
        successMsg: "أحسنتِ يا عالمة النبات! عرفتِ عمل الجذور والساق والأوراق والزهرة!"
      },
      {
        id: "g1-2",
        type: "order",
        lessonRef: "مراجعة الفصل الأول — التتابع: دورة حياة الفاصولياء (ص ٤٧)",
        skillTag: "ترتيب مراحل نمو النبات بالصور",
        title: "كيف تنمو النبتة؟ 🌱",
        instruction: "اضغطي على الصور بالترتيب من (١) إلى (٤):",
        steps: [
          { id: "s1", img: "assets/choices/bean_1_seed.jpg", icon: "🌰", text: "بذرة نسقيها بالماء" },
          { id: "s2", img: "assets/choices/bean_2_root.jpg", icon: "🌱", text: "يخرج الجذر الصغير" },
          { id: "s3", img: "assets/choices/bean_3_sprout.jpg", icon: "🌿", text: "تنمو البادرة لأعلى" },
          { id: "s4", img: "assets/choices/bean_4_plant.jpg", icon: "🪴", text: "تكبر النبتة والأوراق" }
        ],
        successMsg: "ترتيب ممتاز بالصور! البذرة تنبت فتصير بادرة ثم نباتاً كبيراً!"
      },
      {
        id: "g1-3",
        type: "think",
        lessonRef: "نشاط أستكشف (ص ٣١) + الشرح والتفسير (ص ٣٤)",
        skillTag: "ماذا يحدث لو؟ (تنبؤ مصور)",
        title: "فكّري بالصور: نبتة بلا شمس! ☀️",
        question: "لو غطّينا أوراق النبتة ومنعنا عنها ضوء الشمس.. ماذا يحدث لها؟",
        options: [
          {
            id: "o1",
            scene: "wilted_plant",
            icon: "🥀",
            text: "تذبل وتصفرّ",
            correct: true
          },
          {
            id: "o2",
            scene: "happy_tree",
            icon: "🌳",
            text: "تصبح شجرة عملاقة",
            correct: false
          },
          {
            id: "o3",
            scene: "rocks_pile",
            icon: "🪨",
            text: "تتحول إلى صخور",
            correct: false
          }
        ],
        hint: "النبتة تحتاج إلى ضوء الشمس لتصنع غذاءها.. ماذا يحدث لها بدون شمس؟",
        successMsg: "رائعة! بدون ضوء الشمس لا تستطيع الأوراق صنع الغذاء فتذبل!"
      }
    ]
  },
  {
    id: "island-2",
    number: 2,
    emoji: "🦋",
    badgeEmoji: "🦋",
    badgeTitle: "خبيرة مملكة الحيوانات",
    title: "مملكة الحيوانات المدهشة",
    shortHook: "صنّفي صور الحيوانات ورتّبي صور نمو الفراشة!",
    unitTitle: "الوحدة الأولى: النباتات والحيوانات",
    chapterTitle: "الفصل الثاني: الحيوانات",
    lessonsTitle: "الدرس ١: مجموعات الحيوانات • الدرس ٢: الحيوانات تنمو وتتغير",
    pageRange: "ص ٥٠ – ٧٢",
    enrichmentLevel: "التصنيف البصري للمجموعات، التتابع، والتمييز بالصور",
    theme: {
      gradient: "from-fuchsia-400 via-purple-400 to-pink-400",
      cardBg: "#fdf4ff",
      borderColor: "#a855f7",
      accentColor: "#7e22ce",
      pillBg: "#f3e8ff"
    },
    peerRoles: [
      "أعرض صور مجموعات الحيوانات لزميلاتي (تدريس أقران)",
      "أساعد معلمتي أ. وفاء في لوحة التصنيف (إعانة المعلمة)",
      "أشارك برسمة لدورة حياة الفراشة"
    ],
    games: [
      {
        id: "g2-1",
        type: "classify",
        lessonRef: "الدرس ١: مجموعات الحيوانات (ص ٥٤ – ٥٥)",
        skillTag: "تصنيف الحيوانات بالصور",
        title: "مجموعات الحيوانات 🐪🐸",
        instruction: "اضغطي على صورة الحيوان ثم اختاري مجموعته الصحيحة:",
        pairs: [
          {
            id: "p1",
            img: "assets/book/ch2_camel.jpg",
            itemIcon: "🐪",
            itemLabel: "الجمل",
            targetIcon: "🥛",
            targetLabel: "الثدييات (يرضع صغاره)"
          },
          {
            id: "p2",
            img: "assets/choices/animal_lizard.jpg",
            itemIcon: "🦎",
            itemLabel: "الضب",
            targetIcon: "🛡️",
            targetLabel: "الزواحف (جلده حراشف)"
          },
          {
            id: "p3",
            img: "assets/choices/animal_frog.jpg",
            itemIcon: "🐸",
            itemLabel: "الضفدع",
            targetIcon: "💧",
            targetLabel: "البرمائيات (جلده رطب)"
          },
          {
            id: "p4",
            img: "assets/choices/animal_fish.jpg",
            itemIcon: "🐟",
            itemLabel: "السمكة",
            targetIcon: "🌊",
            targetLabel: "الأسماك (قشور وزعانف)"
          }
        ],
        successMsg: "بطلة التصنيف! تعرّفتِ على الثدييات والزواحف والبرمائيات والأسماك!"
      },
      {
        id: "g2-2",
        type: "order",
        lessonRef: "الدرس ٢: دورة حياة الفراشة (ص ٦٤، ٧٠)",
        skillTag: "ترتيب دورة حياة الفراشة بالصور",
        title: "دورة حياة الفراشة 🦋",
        instruction: "اضغطي على صور نمو الفراشة بالترتيب من (١) إلى (٤):",
        steps: [
          { id: "s1", img: "assets/choices/bfly_1_egg.jpg", icon: "🥚", text: "بيضة" },
          { id: "s2", img: "assets/choices/bfly_2_larva.jpg", icon: "🐛", text: "يرقة" },
          { id: "s3", img: "assets/choices/bfly_3_pupa.jpg", icon: "🫘", text: "عذراء (شرنقة)" },
          { id: "s4", img: "assets/choices/bfly_4_adult.jpg", icon: "🦋", text: "فراشة مكتملة" }
        ],
        successMsg: "رائعة! بيضة ← يرقة ← عذراء ← فراشة جميلة تطير!"
      },
      {
        id: "g2-3",
        type: "think",
        lessonRef: "الحشرات (ص ٥٦) + تقويم الأداء: هل العنكبوت من الحشرات؟ (ص ٧١)",
        skillTag: "تمييز الحشرات بعدد الأرجل بالصور",
        title: "ملاحظة العالمة: من هي الحشرة؟ 🐞",
        question: "الحشرات لها (٦ أرجل فقط).. أي صورة من هذه الصور هي حشرة؟",
        options: [
          {
            id: "o1",
            img: "assets/book/ch2_beetle.jpg",
            icon: "🐞",
            text: "الخنفساء (٦ أرجل)",
            correct: true
          },
          {
            id: "o2",
            img: "assets/choices/animal_spider.jpg",
            icon: "🕷️",
            text: "العنكبوت (٨ أرجل)",
            correct: false
          },
          {
            id: "o3",
            img: "assets/choices/animal_bird.jpg",
            icon: "🦩",
            text: "الطائر (له ريش ورجلان)",
            correct: false
          }
        ],
        hint: "عدّي الأرجل في الصورة! الحشرة لها ٦ أرجل وقرنا استشعار، بينما العنكبوت له ٨ أرجل!",
        successMsg: "ذكية جداً! الخنفساء حشرة لأن لها ٦ أرجل، أما العنكبوت فله ٨ أرجل فليس حشرة!"
      }
    ]
  },
  {
    id: "island-3",
    number: 3,
    emoji: "🦊",
    badgeEmoji: "🌿",
    badgeTitle: "حامية المواطن والسلاسل",
    title: "أسرار الموطن وسلاسل الغذاء",
    shortHook: "ركّبي صور السلسلة الغذائية وتعرّفي على المفترس والفريسة!",
    unitTitle: "الوحدة الثانية: المواطن",
    chapterTitle: "الفصل الثالث: نظرة إلى الموطن",
    lessonsTitle: "الدرس ١: أماكن العيش • الدرس ٢: سلاسل الغذاء",
    pageRange: "ص ٧٤ – ٩٣",
    enrichmentLevel: "بناء السلاسل الغذائية بالصور وتحليل العلاقات البيئية",
    theme: {
      gradient: "from-amber-400 via-orange-400 to-rose-400",
      cardBg: "#fffbeb",
      borderColor: "#f59e0b",
      accentColor: "#d97706",
      pillBg: "#fef3c7"
    },
    peerRoles: [
      "أرتب صور سلسلة غذائية مع زميلاتي (تدريس أقران)",
      "أساعد معلمتي أ. وفاء في بطاقات الموطن (إعانة المعلمة)",
      "أذكر مثالاً لمفترس وفريسة في الحصة"
    ],
    games: [
      {
        id: "g3-1",
        type: "order",
        lessonRef: "الدرس ٢: سلاسل الغذاء على اليابسة (ص ٨٦)",
        skillTag: "ترتيب السلسلة الغذائية بالصور",
        title: "قطار السلسلة الغذائية ☀️🦎",
        instruction: "رتبي صور السلسلة الغذائية من البداية (١) إلى (٤):",
        image: "assets/book/ch3_foodchain_land.jpg",
        imageCaption: "سلسلة غذائية على اليابسة — ص ٨٦",
        steps: [
          { id: "s1", scene: "sun_bright", icon: "☀️", text: "ضوء الشمس" },
          { id: "s2", scene: "grass_patch", icon: "🌿", text: "النبات والأعشاب" },
          { id: "s3", scene: "grasshopper", icon: "🦗", text: "الجرادة تأكل النبات" },
          { id: "s4", img: "assets/choices/animal_lizard.jpg", icon: "🦎", text: "السحلية تأكل الجرادة" }
        ],
        successMsg: "ممتازة! تبدأ السلسلة بضوء الشمس ← النبات ← الحشرة ← السحلية!"
      },
      {
        id: "g3-2",
        type: "classify",
        lessonRef: "أماكن العيش (ص ٨١) + المفترس والفريسة (ص ٨٦ – ٨٨)",
        skillTag: "المطابقة البصرية للتكيف والغذاء",
        title: "أسرار المخلوقات بالصور 🌵🦅",
        instruction: "اضغطي على الصورة ثم اختاري الوصف القصير المناسب لها:",
        pairs: [
          {
            id: "p1",
            img: "assets/book/ch3_cactus.jpg",
            itemIcon: "🌵",
            itemLabel: "نبات الصبار",
            targetIcon: "💧",
            targetLabel: "يخزن الماء في ساقه"
          },
          {
            id: "p2",
            scene: "shrimp_sea",
            itemIcon: "🦐",
            itemLabel: "الروبيان",
            targetIcon: "🌊",
            targetLabel: "سلسلة غذائية في الماء"
          },
          {
            id: "p3",
            scene: "hawk_predator",
            itemIcon: "🦅",
            itemLabel: "الصقر",
            targetIcon: "🎯",
            targetLabel: "مفترس يصطاد الفريسة"
          },
          {
            id: "p4",
            scene: "rabbit_herb",
            itemIcon: "🐇",
            itemLabel: "الأرنب",
            targetIcon: "🌿",
            targetLabel: "فريسة يأكل النباتات"
          }
        ],
        successMsg: "رائعة! عرفتِ الصبار والروبيان والفرق بين المفترس والفريسة!"
      },
      {
        id: "g3-3",
        type: "think",
        lessonRef: "السلسلة الغذائية في الصحراء (ص ٨٨)",
        skillTag: "التفكير في التوازن البيئي بالصور",
        title: "ماذا لو اختفت النباتات؟ 🐇",
        question: "الأرنب يأكل النباتات.. ماذا يحدث للأرانب لو اختفت كل النباتات؟",
        options: [
          {
            id: "o1",
            scene: "hungry_rabbit",
            icon: "😢",
            text: "لا تجد غذاءً",
            correct: true
          },
          {
            id: "o2",
            scene: "sun_bright",
            icon: "☀️",
            text: "تصنع غذاءها بالشمس",
            correct: false
          },
          {
            id: "o3",
            img: "assets/choices/animal_fish.jpg",
            icon: "🐟",
            text: "تعيش تحت الماء",
            correct: false
          }
        ],
        hint: "الأرنب لا يصنع غذاءه بنفسه بل يأكل النباتات.. فماذا يحدث له بلا نباتات؟",
        successMsg: "إجابة ذكية! الحيوانات تعتمد على النباتات في غذائها!"
      }
    ]
  },
  {
    id: "island-4",
    number: 4,
    emoji: "🏜️",
    badgeEmoji: "🌲",
    badgeTitle: "مستكشفة الصحاري والغابات",
    title: "مغامرة الصحاري والغابات",
    shortHook: "طابقي صور المواطن من كتابكِ وتسابقـي في عربة المختبر!",
    unitTitle: "الوحدة الثانية: المواطن",
    chapterTitle: "الفصل الرابع: أنواع المواطن",
    lessonsTitle: "الدرس ١: الصحاري الحارة والباردة • الدرس ٢: الغابات وغابات المملكة",
    pageRange: "ص ٩٤ – ١١٢",
    enrichmentLevel: "المقارنة البصرية بين المواطن والربط ببيئة المملكة",
    theme: {
      gradient: "from-teal-400 via-cyan-400 to-indigo-400",
      cardBg: "#f0fdfa",
      borderColor: "#14b8a6",
      accentColor: "#0f766e",
      pillBg: "#ccfbf1"
    },
    peerRoles: [
      "أحدث زميلاتي عن غابة رغدان بالباحة (تدريس أقران)",
      "أساعد معلمتي أ. وفاء في صور المواطن (إعانة المعلمة)",
      "أقارن بالصور بين الصحراء الحارة والباردة"
    ],
    games: [
      {
        id: "g4-1",
        type: "classify",
        lessonRef: "مراجعة الفصل الرابع — صور المواطن الأربعة (ص ١٠٩)",
        skillTag: "تمييز أنواع المواطن بالصور",
        title: "صور المواطن الأربعة 🌍",
        instruction: "اضغطي على صورة الموطن من كتابكِ ثم اختاري اسمه الصحيح:",
        pairs: [
          {
            id: "p1",
            img: "assets/choices/hab_desert.jpg",
            itemIcon: "🏜️",
            itemLabel: "حار وجاف",
            targetIcon: "☀️",
            targetLabel: "الصحراء الحارة"
          },
          {
            id: "p2",
            img: "assets/choices/hab_forest.jpg",
            itemIcon: "🌲",
            itemLabel: "أشجار وأمطار معتدلة",
            targetIcon: "🦉",
            targetLabel: "الغابة"
          },
          {
            id: "p3",
            img: "assets/choices/hab_rainforest.jpg",
            itemIcon: "🌴",
            itemLabel: "أمطار كل يوم",
            targetIcon: "🦜",
            targetLabel: "الغابة المطيرة"
          },
          {
            id: "p4",
            img: "assets/choices/hab_arctic.jpg",
            itemIcon: "❄️",
            itemLabel: "بارد وفيه ثلوج",
            targetIcon: "🐻‍❄️",
            targetLabel: "المنطقة القطبية"
          }
        ],
        successMsg: "ممتازة! ميّزتِ صور المواطن الأربعة تماماً كما في كتاب العلوم!"
      },
      {
        id: "g4-2",
        type: "race",
        lessonRef: "الصحاري الحارة والباردة (ص ٩٩ – ١٠٠) + غابات المملكة (ص ١٠٨)",
        skillTag: "سباق الصور السريع",
        title: "سباق عربة المواطن السريعة 🏎️",
        instruction: "اختاري الصورة الصحيحة في كل محطة لتفوز عربتكِ بالسباق!",
        checkpoints: [
          {
            q: "متى تخرج حيوانات الصحراء الحارة للبحث عن طعامها؟",
            choices: [
              { scene: "night_moon", text: "🌙 في الليل البارد", correct: true },
              { scene: "sun_bright", text: "☀️ في حر الظهر", correct: false }
            ],
            hint: "حيوانات الصحراء تنام نهاراً عن الحر وتخرج عندما يبرد الجو ليلاً!"
          },
          {
            q: "أي حيوان يعيش في المنطقة القطبية الباردة وله فراء سميكة؟",
            choices: [
              { img: "assets/book/ch4_arctic.jpg", text: "🐻‍❄️ الثعلب القطبي والفقمة", correct: true },
              { img: "assets/choices/animal_lizard.jpg", text: "🦎 الضب الصحراوي", correct: false }
            ],
            hint: "انظري للصورة التي فيها ثلوج وفراء أبيض دافئ!"
          },
          {
            q: "أي صورة تمثل غابة رغدان الجميلة في الباحة بمملكتنا؟",
            choices: [
              { img: "assets/book/ch4_raghadan.jpg", text: "🌲 غابة رغدان (أشجار العرعر)", correct: true },
              { img: "assets/choices/hab_desert.jpg", text: "🏜️ رمال خالية من الشجر", correct: false }
            ],
            hint: "غابة رغدان في الباحة خضراء وتشتهر بشجر العرعر!"
          }
        ],
        successMsg: "فوز رائع في السباق! عرفتِ الصحاري والقطب وغابة رغدان في وطننا الغالي!"
      },
      {
        id: "g4-3",
        type: "think",
        lessonRef: "نباتات المنطقة القطبية (ص ١٠١، ١٠٩)",
        skillTag: "استنتاج مصور",
        title: "سر نباتات القطب البارد ❄️",
        question: "لماذا تنمو نباتات المنطقة القطبية قصيرة وقريبة من الأرض؟",
        options: [
          {
            id: "o1",
            img: "assets/choices/hab_arctic.jpg",
            icon: "❄️",
            text: "لتحتمي من الرياح الباردة",
            correct: true
          },
          {
            id: "o2",
            img: "assets/choices/hab_desert.jpg",
            icon: "🔥",
            text: "بسبب الحر الشديد",
            correct: false
          },
          {
            id: "o3",
            img: "assets/choices/water_ocean.jpg",
            icon: "🐬",
            text: "لأنها تسبح في المحيط",
            correct: false
          }
        ],
        hint: "في القطب الشمالي رياح باردة جداً، فتبقى النباتات قصيرة قرب الأرض لتحتمي!",
        successMsg: "بطلة الاستنتاج! النباتات القصيرة تحتمي قرب الأرض من الرياح الباردة!"
      }
    ]
  },
  {
    id: "island-5",
    number: 5,
    emoji: "🌍",
    badgeEmoji: "👑",
    badgeTitle: "سفيرة كوكب الأرض والماء",
    title: "كنوز اليابسة والماء",
    shortHook: "طابقي صور الجبل والوادي واصطادي صور الماء العذب!",
    unitTitle: "الوحدة الثالثة: أرضنا",
    chapterTitle: "الفصل الخامس: اليابسة والماء",
    lessonsTitle: "الدرس ١: اليابسة • الدرس ٢: الماء على الأرض",
    pageRange: "ص ١١٤ – ١٣٥",
    enrichmentLevel: "تمييز أشكال اليابسة ومصادر الماء العذب بالصور",
    theme: {
      gradient: "from-sky-400 via-blue-400 to-indigo-500",
      cardBg: "#f0f9ff",
      borderColor: "#0ea5e9",
      accentColor: "#0369a1",
      pillBg: "#e0f2fe"
    },
    peerRoles: [
      "أشرح الفرق بين الجبل والوادي والجزيرة (تدريس أقران)",
      "أساعد معلمتي أ. وفاء في مجسم اليابسة والماء (إعانة المعلمة)",
      "أنصح زميلاتي بالمحافظة على الماء العذب"
    ],
    games: [
      {
        id: "g5-1",
        type: "classify",
        lessonRef: "الدرس ١: أشكال اليابسة (ص ١١٧ – ١٢٠)",
        skillTag: "تمييز التضاريس بالصور",
        title: "أشكال اليابسة بالصور ⛰️🏝️",
        instruction: "اضغطي على صورة اليابسة ثم اختاري اسمها الصحيح:",
        pairs: [
          {
            id: "p1",
            img: "assets/choices/land_mountain.jpg",
            itemIcon: "⛰️",
            itemLabel: "مرتفع وله قمة",
            targetIcon: "🏔️",
            targetLabel: "الجبل"
          },
          {
            id: "p2",
            img: "assets/choices/land_valley.jpg",
            itemIcon: "🏞️",
            itemLabel: "منخفض بين جبلين",
            targetIcon: "⬇️",
            targetLabel: "الوادي"
          },
          {
            id: "p3",
            img: "assets/choices/land_plain.jpg",
            itemIcon: "🌾",
            itemLabel: "أرض منبسطة واسعة",
            targetIcon: "🌿",
            targetLabel: "السهل"
          },
          {
            id: "p4",
            scene: "island_palm",
            itemIcon: "🏝️",
            itemLabel: "يحيط بها الماء",
            targetIcon: "🌊",
            targetLabel: "الجزيرة"
          }
        ],
        successMsg: "إبداع! عرفتِ الجبل والوادي والسهل والجزيرة بالصور!"
      },
      {
        id: "g5-2",
        type: "starCatch",
        lessonRef: "الدرس ٢: الماء العذب والماء المالح (ص ١٢٦ – ١٢٩)",
        skillTag: "تمييز صور الماء العذب",
        title: "اصطادي صور الماء العذب 🌟💧",
        instruction: "اضغطي على الـ (٣) صور التي تمثل (ماءً عذباً غير مالح)، وتجنبي الماء المالح!",
        starsNeeded: 3,
        starItems: [
          { id: "st1", img: "assets/choices/water_cup.jpg", icon: "🥤", text: "كوب ماء للشرب", correct: true },
          { id: "st2", img: "assets/choices/water_gazelle.jpg", icon: "🦌", text: "جدول ونهر يشرب منه الغزال", correct: true },
          { id: "st3", img: "assets/choices/water_dam.jpg", icon: "🏞️", text: "مياه السدود والأمطار", correct: true },
          { id: "st4", img: "assets/choices/water_ocean.jpg", icon: "🐬", text: "ماء المحيط المالح", correct: false }
        ],
        hint: "تذكري: ماء المحيط والبحر مالح! اختاري فقط الصور الثلاث للماء العذب!",
        successMsg: "اصطياد رائع للنجوم الثلاث! الماء العذب يوجد في الأنهار والجداول والعيون والسدود ونشرب منه!"
      },
      {
        id: "g5-3",
        type: "think",
        lessonRef: "حقيقة علمية (ص ١٢٨) + نموذج الاختبار (ص ١٣٥)",
        skillTag: "استنتاج علمي بالصور",
        title: "لماذا لا نشرب ماء المحيط؟ 🌊",
        question: "الغزال يشرب من النهر، لكنه لا يستطيع الشرب من المحيط.. لماذا؟",
        options: [
          {
            id: "o1",
            scene: "salty_wave",
            icon: "🧂",
            text: "لأنه ماء مالح",
            correct: true
          },
          {
            id: "o2",
            scene: "ice_cubes",
            icon: "🧊",
            text: "لأنه ثلج صلب",
            correct: false
          },
          {
            id: "o3",
            scene: "wind_clouds",
            icon: "💨",
            text: "لأنه هواء وغاز",
            correct: false
          }
        ],
        hint: "ما طعم ماء البحر والمحيط؟ هل يصلح الماء المالح للشرب؟",
        successMsg: "ختام عبقري! ماء المحيط مالح لا يصلح للشرب، أما ماء النهر فماء عذب!"
      }
    ]
  }
];
