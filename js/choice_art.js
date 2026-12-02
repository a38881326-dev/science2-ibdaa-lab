// مكتبة الرسوم التوضيحية الملونة للبطاقات المصورة (تتكامل مع الصور الحقيقية المقصوصة من كتاب العلوم لتسهيل الاختيار لطالبات الصف الثاني)

window.CHOICE_SCENES = {
  leaf_sun: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#ecfdf5"/>
    <circle cx="132" cy="26" r="16" fill="#fbbf24"/>
    <g stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round">
      <line x1="108" y1="26" x2="98" y2="26"/><line x1="115" y1="43" x2="105" y2="51"/><line x1="132" y1="50" x2="132" y2="60"/>
    </g>
    <path d="M28 84 C32 42, 86 28, 108 54 C88 86, 48 94, 28 84Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
    <path d="M28 84 Q68 64 102 55" fill="none" stroke="#bbf7d0" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  stem_water: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#f0fdf4"/>
    <rect x="73" y="14" width="14" height="84" rx="6" fill="#16a34a"/>
    <path d="M87 48 C108 38, 118 48, 100 60 Z" fill="#4ade80"/>
    <path d="M73 66 C52 56, 42 66, 60 78 Z" fill="#4ade80"/>
    <!-- سهام صعود الماء -->
    <path d="M52 86 L52 30 M46 38 L52 28 L58 38" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="110" cy="80" r="6" fill="#38bdf8"/><circle cx="110" cy="58" r="6" fill="#38bdf8"/><circle cx="110" cy="36" r="6" fill="#38bdf8"/>
  </svg>`,

  roots_soil: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="52" fill="#e0f2fe"/>
    <rect y="52" width="160" height="58" fill="#92400e"/>
    <rect x="75" y="20" width="10" height="34" fill="#22c55e"/>
    <g stroke="#fde68a" stroke-width="3.5" fill="none" stroke-linecap="round">
      <path d="M80 53 Q80 76 80 98"/>
      <path d="M80 60 Q58 72 42 92"/>
      <path d="M80 62 Q102 74 118 92"/>
      <path d="M64 74 Q55 86 52 98"/>
      <path d="M96 74 Q106 86 108 98"/>
    </g>
    <circle cx="35" cy="74" r="5" fill="#38bdf8"/><circle cx="126" cy="76" r="5" fill="#38bdf8"/>
  </svg>`,

  wilted_plant: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#fef3c7"/>
    <!-- نبتة ذابلة صفراء بدون شمس -->
    <polygon points="56,74 104,74 96,102 64,102" fill="#c2410c"/>
    <path d="M80 74 C80 50, 102 42, 114 58" fill="none" stroke="#ca8a04" stroke-width="5" stroke-linecap="round"/>
    <path d="M92 52 C106 54, 114 68, 98 70 Z" fill="#eab308"/>
    <path d="M78 58 C60 58, 52 70, 68 72 Z" fill="#eab308"/>
    <circle cx="34" cy="28" r="14" fill="#94a3b8"/>
    <line x1="22" y1="16" x2="46" y2="40" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  happy_tree: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#dcfce7"/>
    <rect x="72" y="64" width="16" height="36" fill="#854d0e"/>
    <circle cx="80" cy="44" r="28" fill="#16a34a"/>
    <circle cx="60" cy="52" r="18" fill="#22c55e"/>
    <circle cx="100" cy="52" r="18" fill="#22c55e"/>
    <circle cx="72" cy="36" r="5" fill="#ef4444"/><circle cx="92" cy="44" r="5" fill="#ef4444"/>
  </svg>`,

  rocks_pile: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#f1f5f9"/>
    <ellipse cx="62" cy="76" rx="28" ry="18" fill="#64748b"/>
    <ellipse cx="100" cy="78" rx="26" ry="16" fill="#94a3b8"/>
    <ellipse cx="80" cy="58" rx="22" ry="15" fill="#475569"/>
  </svg>`,

  sun_bright: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#fef9c3"/>
    <circle cx="80" cy="55" r="26" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>
    <g stroke="#f59e0b" stroke-width="4" stroke-linecap="round">
      <line x1="80" y1="14" x2="80" y2="22"/><line x1="80" y1="88" x2="80" y2="96"/>
      <line x1="36" y1="55" x2="46" y2="55"/><line x1="114" y1="55" x2="124" y2="55"/>
      <line x1="49" y1="26" x2="56" y2="33"/><line x1="104" y1="77" x2="111" y2="84"/>
      <line x1="111" y1="26" x2="104" y2="33"/><line x1="56" y1="77" x2="49" y2="84"/>
    </g>
  </svg>`,

  grass_patch: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#ecfccb"/>
    <rect y="84" width="160" height="26" fill="#84cc16"/>
    <g fill="#16a34a">
      <path d="M32 86 Q26 46 18 34 Q36 52 42 86Z"/>
      <path d="M56 86 Q56 38 64 26 Q66 54 66 86Z"/>
      <path d="M82 86 Q76 42 70 28 Q88 50 92 86Z"/>
      <path d="M108 86 Q116 42 126 32 Q120 58 118 86Z"/>
      <path d="M132 86 Q138 52 146 42 Q142 66 140 86Z"/>
    </g>
  </svg>`,

  grasshopper: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#f0fdf4"/>
    <path d="M16 92 Q80 76 144 92" fill="none" stroke="#4ade80" stroke-width="8" stroke-linecap="round"/>
    <!-- جرادة خضراء لطيفة -->
    <ellipse cx="82" cy="62" rx="28" ry="11" fill="#65a30d"/>
    <circle cx="52" cy="58" r="10" fill="#84cc16"/>
    <circle cx="49" cy="56" r="2.5" fill="#1e293b"/>
    <path d="M46 50 Q38 36 30 34 M50 49 Q46 35 40 32" fill="none" stroke="#4d7c0f" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M88 62 L106 38 L118 78" fill="none" stroke="#4d7c0f" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62 70 L54 84 M74 71 L70 84" stroke="#4d7c0f" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  shrimp_sea: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#e0f2fe"/>
    <path d="M52 68 C48 40, 96 32, 112 56 C118 68, 102 82, 86 76 C94 64, 72 56, 52 68Z" fill="#fb7185" stroke="#e11d48" stroke-width="2.5"/>
    <circle cx="54" cy="56" r="3" fill="#0f172a"/>
    <path d="M46 54 Q26 44 20 32 M46 58 Q24 58 18 52" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round"/>
    <circle cx="128" cy="28" r="4" fill="#7dd3fc"/><circle cx="136" cy="42" r="3" fill="#7dd3fc"/>
  </svg>`,

  hawk_predator: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#fef3c7"/>
    <path d="M22 44 Q58 18 80 52 Q102 18 138 44 Q106 58 80 68 Q54 58 22 44Z" fill="#92400e"/>
    <circle cx="80" cy="48" r="12" fill="#fef3c7"/>
    <polygon points="80,50 75,58 85,58" fill="#f59e0b"/>
    <circle cx="76" cy="46" r="2.2" fill="#1e293b"/><circle cx="84" cy="46" r="2.2" fill="#1e293b"/>
  </svg>`,

  rabbit_herb: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#fce7f3"/>
    <ellipse cx="70" cy="30" rx="7" ry="18" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/>
    <ellipse cx="90" cy="30" rx="7" ry="18" fill="#fbcfe8" stroke="#f472b6" stroke-width="2"/>
    <circle cx="80" cy="62" r="22" fill="#ffffff" stroke="#f9a8d4" stroke-width="2"/>
    <circle cx="72" cy="58" r="3" fill="#1e293b"/><circle cx="88" cy="58" r="3" fill="#1e293b"/>
    <polygon points="80,64 76,69 84,69" fill="#fb7185"/>
    <path d="M108 82 L128 74 L114 90 Z" fill="#f97316"/>
  </svg>`,

  hungry_rabbit: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#ffedd5"/>
    <rect y="82" width="160" height="28" fill="#d6d3d1"/>
    <ellipse cx="72" cy="34" rx="6" ry="15" fill="#e7e5e4"/>
    <ellipse cx="88" cy="34" rx="6" ry="15" fill="#e7e5e4"/>
    <circle cx="80" cy="62" r="20" fill="#f5f5f4" stroke="#a8a29e" stroke-width="2"/>
    <circle cx="73" cy="58" r="2.8" fill="#1e293b"/><circle cx="87" cy="58" r="2.8" fill="#1e293b"/>
    <path d="M74 71 Q80 66 86 71" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
    <text x="124" y="54" font-size="24">❓</text>
  </svg>`,

  night_moon: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#1e1b4b"/>
    <path d="M96 24 A24 24 0 1 0 120 62 A18 18 0 1 1 96 24Z" fill="#fde047"/>
    <circle cx="38" cy="32" r="2.5" fill="#fff"/><circle cx="58" cy="22" r="2" fill="#fde047"/>
    <circle cx="46" cy="56" r="2" fill="#fff"/><circle cx="132" cy="30" r="2" fill="#fff"/>
    <path d="M0 88 Q45 72 90 86 T160 84 L160 110 L0 110Z" fill="#78350f"/>
  </svg>`,

  island_palm: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#38bdf8"/>
    <ellipse cx="80" cy="78" rx="46" ry="16" fill="#fde047" stroke="#eab308" stroke-width="2"/>
    <path d="M80 74 Q84 50 76 34" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
    <g fill="#16a34a">
      <path d="M76 34 Q52 28 46 42 Q64 40 76 34Z"/>
      <path d="M76 34 Q100 28 106 42 Q88 40 76 34Z"/>
      <path d="M76 34 Q68 16 56 20 Q68 28 76 34Z"/>
      <path d="M76 34 Q88 16 98 20 Q86 28 76 34Z"/>
    </g>
  </svg>`,

  salty_wave: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#bae6fd"/>
    <path d="M0 68 Q25 52 50 68 T100 68 T160 68 L160 110 L0 110Z" fill="#0284c7"/>
    <circle cx="80" cy="46" r="22" fill="#ffffff" stroke="#ef4444" stroke-width="4"/>
    <text x="80" y="54" text-anchor="middle" font-size="22">🧂</text>
    <line x1="65" y1="31" x2="95" y2="61" stroke="#ef4444" stroke-width="4"/>
  </svg>`,

  ice_cubes: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#ecfeff"/>
    <rect x="44" y="42" width="34" height="34" rx="7" fill="#67e8f9" stroke="#0891b2" stroke-width="2.5"/>
    <rect x="84" y="34" width="34" height="34" rx="7" fill="#a5f3fc" stroke="#0891b2" stroke-width="2.5"/>
  </svg>`,

  wind_clouds: `<svg viewBox="0 0 160 110" class="w-full h-full">
    <rect width="160" height="110" rx="14" fill="#f1f5f9"/>
    <circle cx="62" cy="54" r="18" fill="#cbd5e1"/><circle cx="84" cy="48" r="22" fill="#cbd5e1"/><circle cx="106" cy="56" r="16" fill="#cbd5e1"/>
    <path d="M32 82 H112 M46 92 H126" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`
};

// دالة موحدة لعرض الصورة أو الرسم التوضيحي داخل أي بطاقة خيار
window.renderVisualMedia = function (obj, heightClass = "h-24 sm:h-28") {
  if (!obj) return "";
  if (obj.img) {
    return `<div class="${heightClass} w-full rounded-xl overflow-hidden bg-white border border-slate-100 flex items-center justify-center">
      <img src="${obj.img}" alt="" class="w-full h-full object-cover" loading="lazy" />
    </div>`;
  }
  if (obj.scene && window.CHOICE_SCENES[obj.scene]) {
    return `<div class="${heightClass} w-full rounded-xl overflow-hidden border border-slate-100">
      ${window.CHOICE_SCENES[obj.scene]}
    </div>`;
  }
  if (obj.icon) {
    return `<div class="text-4xl py-2">${obj.icon}</div>`;
  }
  return "";
};
