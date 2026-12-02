// المحرك التفاعلي الرئيسي لمنصة «نجمات مختبر الإبداع» — الصف الثاني الابتدائي (علوم ف١)
// صُمّم خصيصاً لطالبات عمر ٩ سنوات: ألوان مبهرة، تفاعل لمس سريع، تعزيز مبهج، وشهادات شكر فورية

window.App = {
  currentView: "home", // home | island | cert | teacher
  selectedAvatarId: "noura",
  selectedClassInput: "ثاني ١",
  activeIsland: null,
  activeGameIndex: 0,
  selectedPeerRole: "",
  // حالة الألعاب التفاعلية
  classifyState: { selectedItemId: null, matched: {} },
  orderState: { pickedIds: [], pool: [] },
  thinkState: { answeredCorrect: false },
  raceState: { stepIdx: 0, finished: false, shuffledChoices: [] },
  starCatchState: { caughtIds: [], shuffledItems: [] },

  init() {
    window.DataStore.init();
    window.DataStore.subscribe(() => {
      this.refreshHeader();
      if (this.currentView === "home") this.renderHome();
      if (this.currentView === "teacher" && window.TeacherDashboard.unlocked) {
        window.TeacherDashboard.render();
      }
    });

    const stu = window.DataStore.getCurrentStudent();
    if (stu) {
      this.selectedAvatarId = stu.avatarId || "noura";
      this.selectedClassInput = stu.className || "ثاني ١";
    }

    this.refreshHeader();
    this.renderHome();
  },

  toggleSound() {
    window.SoundFX.muted = !window.SoundFX.muted;
    if (!window.SoundFX.muted) window.SoundFX.click();
    this.refreshHeader();
  },

  refreshHeader() {
    const stu = window.DataStore.getCurrentStudent();
    const badgeBox = document.getElementById("header-student-pill");
    const soundBtn = document.getElementById("header-sound-btn");
    if (soundBtn) {
      soundBtn.textContent = window.SoundFX.muted ? "🔇" : "🔊";
      soundBtn.title = window.SoundFX.muted ? "تشغيل الصوت" : "كتم الصوت";
    }
    if (!badgeBox) return;

    if (stu) {
      const av = window.STUDENT_AVATARS.find((a) => a.id === stu.avatarId) || window.STUDENT_AVATARS[0];
      badgeBox.innerHTML = `
        <div class="flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur px-2 sm:px-3 py-1 rounded-full border-2 border-pink-300 shadow-sm">
          <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full overflow-hidden shrink-0 border border-pink-200">${av.svg}</div>
          <span class="text-[11px] sm:text-sm font-extrabold text-pink-800 max-w-[82px] sm:max-w-[160px] truncate">${this.escapeHtml(stu.displayName)}</span>
          <span class="hidden md:inline-block px-2 py-0.5 rounded-full text-[11px] font-black bg-purple-100 text-purple-800">${this.escapeHtml(stu.className)}</span>
          <span class="px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black bg-amber-100 text-amber-800">⭐${stu.stars || 0}</span>
          <button onclick="App.switchStudent()" title="تبديل الطالبة" class="text-[10px] sm:text-xs text-slate-500 hover:text-rose-600 font-bold">خروج</button>
        </div>
      `;
    } else {
      badgeBox.innerHTML = `
        <span class="hidden sm:inline-block text-xs font-bold text-pink-700 bg-pink-50 px-3 py-1.5 rounded-full border border-pink-200">
          ✨ سجلي اسمكِ وابدئي المغامرة!
        </span>
      `;
    }
  },

  switchStudent() {
    window.DataStore.logoutStudent();
    this.showView("home");
  },

  showView(viewName) {
    this.currentView = viewName;
    ["home", "island", "cert", "teacher"].forEach((v) => {
      const el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("hidden", v !== viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewName === "home") this.renderHome();
    if (viewName === "teacher") window.TeacherDashboard.render();
  },

  selectLoginAvatar(id) {
    window.SoundFX.click();
    this.selectedAvatarId = id;
    this.renderHome();
  },

  selectLoginClass(cls) {
    window.SoundFX.click();
    this.selectedClassInput = cls;
    this.renderHome();
  },

  handleStudentLogin(e) {
    if (e) e.preventDefault();
    const inp = document.getElementById("student-name-input");
    const err = document.getElementById("student-login-error");
    const rawName = (inp ? inp.value : "").trim();
    const parts = rawName.split(/\s+/).filter(Boolean);

    if (parts.length < 2 || rawName.length < 4) {
      window.SoundFX.hint();
      if (err) {
        err.textContent = "لطفاً يا جميلة اكتبي اسمكِ الأول والثاني (مثل: سارة أحمد) 🌸";
        err.classList.remove("hidden");
      }
      return;
    }

    window.SoundFX.celebrate();
    window.DataStore.loginOrRegisterStudent(rawName, this.selectedClassInput, this.selectedAvatarId);
    this.launchConfetti();
    this.refreshHeader();
    this.renderHome();
  },

  // ================= الواجهة الرئيسية (الترحيب + خريطة الجزر الـ ٥ + لوحة الشرف نجمات مختبر الإبداع) =================
  renderHome() {
    const container = document.getElementById("view-home");
    if (!container) return;

    const stu = window.DataStore.getCurrentStudent();
    const honorList = window.DataStore.getHonorBoardStudents();
    const allStats = window.DataStore.getSummaryStats("ALL");
    const quote =
      window.SCHOOL_CONFIG.motivationalQuotes[
        (stu ? stu.visitsCount || 0 : 0) % window.SCHOOL_CONFIG.motivationalQuotes.length
      ];

    container.innerHTML = `
      <div class="max-w-6xl mx-auto space-y-7 pb-16">
        <!-- البطاقة الترحيبية المبهرة -->
        ${
          !stu
            ? this.renderWelcomeRegistrationCard()
            : this.renderLoggedInHeroBanner(stu, quote)
        }

        <!-- بلورة / واحة الإبداع التراكمية (يكتمل جزء منها مع كل فصل حتى تكتمل الفصول الخمسة!) -->
        ${this.renderProgressiveOasisWidget(stu)}

        <!-- خريطة الجزر العلمية الخمس (تظهر بوضوح الوحدات والفصول والدروس) -->
        <section class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 class="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2">
                <span>🗺️</span><span>خريطة مغامرات العلوم الخمس</span>
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 font-semibold">
                اختاري أي جزيرة وأنجزي ٣ ألعاب سريعة وممتعة لتحصلي فوراً على وسام التميز وشهادة شكر باسمكِ!
              </p>
            </div>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-white border-2 border-purple-200 text-purple-800 self-start sm:self-auto shadow-sm">
              📖 مطابق لكتاب العلوم ف١ (ص ١ – ١٣٥)
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            ${window.ENRICHMENT_ISLANDS.map((isl) => this.renderIslandCard(isl, stu)).join("")}
          </div>
        </section>

        <!-- شريط التنافس الحماسي بين الفصول الثلاثة -->
        <section class="bg-gradient-to-r from-amber-100/90 via-pink-100/90 to-purple-100/90 rounded-3xl p-5 sm:p-6 border-2 border-amber-300 shadow-sm space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-lg sm:text-xl font-black text-amber-950 flex items-center gap-2">
              <span>🏆</span><span>سباق نجوم الفصول الثلاثة</span>
            </h3>
            <span class="text-xs font-extrabold text-pink-800 bg-white/80 px-3 py-1 rounded-full">أي فصل يجمع نجوماً أكثر؟ 🌟</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${window.SCHOOL_CONFIG.classes
              .map((cls, i) => {
                const c = allStats.classBreakdown[cls] || { stars: 0, certs: 0, students: 0 };
                const colors = [
                  "border-pink-400 bg-white",
                  "border-purple-400 bg-white",
                  "border-emerald-400 bg-white"
                ];
                const medals = ["💖", "💜", "💚"];
                return `
                  <div class="rounded-2xl p-4 border-2 ${colors[i]} shadow-sm flex items-center justify-between">
                    <div>
                      <div class="text-lg font-black text-slate-800">${medals[i]} ${cls}</div>
                      <div class="text-xs font-bold text-slate-500 mt-0.5">${c.students} بطلة • ${c.certs} شهادة</div>
                    </div>
                    <div class="text-right">
                      <div class="text-xl font-black text-amber-500">⭐ ${c.stars}</div>
                      <div class="text-[11px] font-bold text-amber-700">نجمة إبداع</div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- لوحة الشرف الحية في الصفحة الرئيسية: «نجمات مختبر الإبداع» -->
        <section id="honor-board-section" class="bg-white rounded-3xl p-5 sm:p-7 border-4 border-pink-300 shadow-lg space-y-5 relative overflow-hidden">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-1">
                <span>✨ لوحة الشرف المعتمدة</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-black bg-gradient-to-r from-pink-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
                🔬 نجمات مختبر الإبداع 🌟
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 font-semibold mt-0.5">
                لوحة الشرف الذهبية المخصصة للبطلات اللواتي أتممن جميع الفصول الخمسة كاملة (٥ / ٥)! 👑
              </p>
            </div>
            <div class="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-2xl">
              إشراف المعلمة: ${window.SCHOOL_CONFIG.teacherName}
            </div>
          </div>

          ${
            honorList.length === 0
              ? `
                <div class="text-center py-10 px-4 rounded-2xl bg-gradient-to-b from-pink-50/70 to-amber-50/70 border-2 border-dashed border-pink-200 space-y-2">
                  <div class="text-5xl animate-bounce">👑</div>
                  <div class="text-lg font-black text-pink-900">أكملي الجزر العلمية الخمس ليضيء اسمكِ وصورتكِ في «نجمات مختبر الإبداع»!</div>
                  <p class="text-xs sm:text-sm text-slate-600 font-medium">كل فصل تنهينه يبني جزءاً جديداً في واحتكِ العلمية، وعند اكتمال الفصول الـ ٥ تتوجين هنا رسمياً!</p>
                </div>
              `
              : `
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  ${honorList.map((hStu, idx) => this.renderHonorStudentCard(hStu, idx)).join("")}
                </div>
              `
          }
        </section>
      </div>
    `;
  },

  renderWelcomeRegistrationCard() {
    return `
      <section class="bg-white rounded-[2rem] p-5 sm:p-8 shadow-xl border-4 border-pink-300 relative overflow-hidden">
        <div class="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-pink-200/40 pointer-events-none"></div>
        <div class="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-amber-200/40 pointer-events-none"></div>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <!-- الترحيب التشويقي -->
          <div class="lg:col-span-5 space-y-3 text-center lg:text-right">
            <div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-extrabold shadow-sm">
              <span>🏫 ${window.SCHOOL_CONFIG.schoolName}</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-black text-slate-800 leading-tight">
              أهلاً بكِ في <span class="text-pink-600">نجمات مختبر الإبداع</span> ✨
            </h1>
            <div class="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-pink-50 border border-pink-200 text-xs sm:text-sm font-bold text-pink-900 leading-relaxed">
              💖 صغيرتي العبقرية.. أنتِ اليوم عالمة المستقبل! اختاري شخصيتكِ اللطيفة واكتبي اسمكِ لننطلق في مغامرة العلوم المشوقة ونحتفل بشهادتكِ!
            </div>
            <div class="text-xs text-slate-600 font-bold space-y-0.5">
              <div>👩‍🏫 معلمة المادة: <span class="text-pink-700">${window.SCHOOL_CONFIG.teacherName}</span></div>
              <div>🏛️ مديرة المدرسة: <span class="text-emerald-700">${window.SCHOOL_CONFIG.principalName}</span></div>
            </div>
          </div>

          <!-- نموذج دخول الطالبة السهل لعمر ٩ سنوات -->
          <form onsubmit="App.handleStudentLogin(event)" class="lg:col-span-7 bg-gradient-to-br from-pink-50/90 via-purple-50/70 to-sky-50/90 rounded-3xl p-4 sm:p-6 border-2 border-pink-200 space-y-4">
            <!-- 1. اختيار الشخصية الكرتونية الجذابة -->
            <div>
              <label class="block text-xs sm:text-sm font-black text-slate-800 mb-2">
                ١. اختاري شخصيتكِ الكرتونية المفضلة 🎨:
              </label>
              <div class="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                ${window.STUDENT_AVATARS.map((av) => {
                  const selected = this.selectedAvatarId === av.id;
                  return `
                    <button
                      type="button"
                      onclick="App.selectLoginAvatar('${av.id}')"
                      class="p-2 rounded-2xl border-2 transition transform ${
                        selected
                          ? "border-pink-500 bg-white scale-105 shadow-lg ring-2 ring-pink-300"
                          : "border-white/90 bg-white/75 hover:bg-white shadow-sm"
                      } flex flex-col items-center gap-1.5"
                    >
                      <div class="w-16 h-16 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-pink-200 shadow-inner bg-pink-50">${av.svg}</div>
                      <span class="text-[11px] font-extrabold text-slate-800 truncate w-full text-center">${av.name}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>

            <!-- 2. كتابة الاسم الأول والثاني -->
            <div>
              <label for="student-name-input" class="block text-xs sm:text-sm font-black text-slate-800 mb-1.5">
                ٢. اكتبي اسمكِ الأول والثاني يا بطلة ✍️:
              </label>
              <input
                id="student-name-input"
                type="text"
                autocomplete="off"
                placeholder="مثال: سارة أحمد"
                class="w-full px-4 py-3 rounded-2xl border-2 border-pink-300 bg-white text-base sm:text-lg font-extrabold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-600 focus:ring-4 focus:ring-pink-200"
              />
              <div id="student-login-error" class="hidden text-xs font-extrabold text-rose-600 mt-1.5"></div>
            </div>

            <!-- 3. اختيار الفصل بضغطة زر كبيرة -->
            <div>
              <label class="block text-xs sm:text-sm font-black text-slate-800 mb-1.5">
                ٣. اختاري فصلكِ 🌟:
              </label>
              <div class="grid grid-cols-3 gap-2.5">
                ${window.SCHOOL_CONFIG.classes
                  .map((cls) => {
                    const active = this.selectedClassInput === cls;
                    return `
                      <button
                        type="button"
                        onclick="App.selectLoginClass('${cls}')"
                        class="py-3 rounded-2xl text-sm sm:text-base font-black border-2 transition ${
                          active
                            ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white border-pink-600 shadow-md scale-[1.02]"
                            : "bg-white text-slate-700 border-slate-200 hover:border-pink-300"
                        }"
                      >
                        ${cls}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <button
              type="submit"
              class="w-full py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 hover:from-emerald-600 hover:to-sky-600 text-white text-base sm:text-lg font-black shadow-lg transform active:scale-98 transition flex items-center justify-center gap-2"
            >
              <span>🚀 انطلقي إلى الجزر العلمية!</span>
            </button>
          </form>
        </div>
      </section>
    `;
  },

  renderLoggedInHeroBanner(stu, quote) {
    const av = window.STUDENT_AVATARS.find((a) => a.id === stu.avatarId) || window.STUDENT_AVATARS[0];
    const certsCount = Object.keys(stu.completedIslands || {}).length;
    const gamesCount = Object.keys(stu.completedGames || {}).length;

    return `
      <section class="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-[2rem] p-5 sm:p-7 text-white shadow-xl relative overflow-hidden">
        <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div class="flex items-center gap-4">
            <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-1.5 shadow-lg shrink-0">
              ${av.svg}
            </div>
            <div class="space-y-1">
              <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/20 text-xs font-extrabold">
                <span>${this.escapeHtml(stu.className)}</span> • <span>${av.name}</span>
              </div>
              <h1 class="text-2xl sm:text-3xl font-black">
                أهلاً بالعالمة المبدعة ${this.escapeHtml(stu.displayName)}! 🌟
              </h1>
              <p class="text-xs sm:text-sm text-pink-50 font-bold max-w-xl">${quote}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5 self-stretch md:self-center justify-center">
            <div class="bg-white/20 backdrop-blur rounded-2xl px-4 py-2.5 text-center">
              <div class="text-xl font-black">⭐ ${stu.stars || 0}</div>
              <div class="text-[11px] font-bold">نجمة</div>
            </div>
            <div class="bg-white/20 backdrop-blur rounded-2xl px-4 py-2.5 text-center">
              <div class="text-xl font-black">🎮 ${gamesCount}/15</div>
              <div class="text-[11px] font-bold">لعبة منجزة</div>
            </div>
            <div class="bg-white/20 backdrop-blur rounded-2xl px-4 py-2.5 text-center">
              <div class="text-xl font-black">🎓 ${certsCount}/5</div>
              <div class="text-[11px] font-bold">شهادات شكر</div>
            </div>
            ${
              certsCount >= 5
                ? `<button onclick="App.openCertificateView('MASTER')" class="px-4 py-3 rounded-2xl bg-amber-300 hover:bg-amber-200 text-amber-950 font-black text-xs sm:text-sm shadow-md transition animate-pulse">👑 شهادة التاج الذهبي الكبرى!</button>`
                : ""
            }
          </div>
        </div>
      </section>
    `;
  },

  // واحة كوكب الإبداع التفاعلية (يكتمل جزء حي منها عند إنهاء كل فصل حتى تكتمل الفصول الـ ٥ وتدخل الطالبة لوحة الشرف!)
  renderProgressiveOasisWidget(stu) {
    const doneMap = (stu && stu.completedIslands) || {};
    const c1 = Boolean(doneMap["island-1"]);
    const c2 = Boolean(doneMap["island-2"]);
    const c3 = Boolean(doneMap["island-3"]);
    const c4 = Boolean(doneMap["island-4"]);
    const c5 = Boolean(doneMap["island-5"]);
    const count = [c1, c2, c3, c4, c5].filter(Boolean).length;

    const pieces = [
      { done: c1, icon: "🌸", label: "١. أزهار النبات" },
      { done: c2, icon: "🦋", label: "٢. فراشات الموطن" },
      { done: c3, icon: "☀️", label: "٣. شمس السلسلة" },
      { done: c4, icon: "🌲", label: "٤. غابات رغدان" },
      { done: c5, icon: "🌊", label: "٥. أنهار وجبال الأرض" }
    ];

    return `
      <section class="bg-white rounded-3xl p-4 sm:p-6 border-2 border-purple-200 shadow-md">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <!-- الرسم التفاعلي الذي ينبض بالحياة تدريجياً مع كل فصل -->
          <div class="md:col-span-5">
            <div class="rounded-2xl overflow-hidden border-2 ${count === 5 ? "border-amber-400 shadow-lg ring-2 ring-amber-200" : "border-sky-200"}">
              <svg viewBox="0 0 320 170" class="w-full h-auto block">
                <!-- السماء (تشرق وتتلألأ في الفصل ٣) -->
                <rect width="320" height="170" fill="${c3 ? "#bae6fd" : "#f1f5f9"}"/>
                <!-- الشمس الذهبية (الفصل ٣) -->
                <g opacity="${c3 ? "1" : "0.18"}">
                  <circle cx="272" cy="36" r="22" fill="${c3 ? "#facc15" : "#cbd5e1"}"/>
                  <circle cx="272" cy="36" r="29" fill="${c3 ? "#fde047" : "#e2e8f0"}" opacity="0.35"/>
                </g>
                <!-- الجبال والشلال والماء العذب (الفصل ٥) -->
                <g opacity="${c5 ? "1" : "0.18"}">
                  <polygon points="15,135 78,48 142,135" fill="${c5 ? "#78716c" : "#cbd5e1"}"/>
                  <polygon points="62,70 78,48 94,70" fill="#ffffff"/>
                  <path d="M78 70 Q88 105 70 145 L125 170 L45 170 Z" fill="${c5 ? "#38bdf8" : "#cbd5e1"}"/>
                </g>
                <!-- أرض الواحة الخضراء -->
                <path d="M0 128 Q160 108 320 128 L320 170 L0 170 Z" fill="${c1 || c4 ? "#4ade80" : "#e2e8f0"}"/>
                <!-- أشجار الغابة وغابة رغدان (الفصل ٤) -->
                <g opacity="${c4 ? "1" : "0.18"}">
                  <rect x="216" y="96" width="8" height="34" fill="#78350f"/>
                  <polygon points="220,52 198,100 242,100" fill="${c4 ? "#15803d" : "#94a3b8"}"/>
                  <polygon points="220,68 202,108 238,108" fill="${c4 ? "#16a34a" : "#94a3b8"}"/>
                </g>
                <!-- الأزهار والنباتات (الفصل ١) -->
                <g opacity="${c1 ? "1" : "0.2"}">
                  <line x1="145" y1="148" x2="145" y2="112" stroke="#15803d" stroke-width="4"/>
                  <circle cx="145" cy="108" r="10" fill="${c1 ? "#ec4899" : "#94a3b8"}"/>
                  <circle cx="145" cy="108" r="4" fill="#fef08a"/>
                  <line x1="175" y1="152" x2="175" y2="120" stroke="#15803d" stroke-width="4"/>
                  <circle cx="175" cy="116" r="9" fill="${c1 ? "#f43f5e" : "#94a3b8"}"/>
                  <circle cx="175" cy="116" r="3.5" fill="#fef08a"/>
                </g>
                <!-- الفراشات والطيور المحلقة (الفصل ٢) -->
                <g opacity="${c2 ? "1" : "0.18"}">
                  <path d="M118 58 C108 46, 98 58, 112 64 C100 70, 110 78, 118 66 C126 78, 136 70, 124 64 C138 58, 128 46, 118 58Z" fill="${c2 ? "#a855f7" : "#94a3b8"}"/>
                  <path d="M178 44 C170 36, 164 44, 174 48 C166 52, 172 58, 178 50 C184 58, 190 52, 182 48 C192 44, 186 36, 178 44Z" fill="${c2 ? "#ec4899" : "#94a3b8"}"/>
                </g>
                ${count === 5 ? `<text x="160" y="32" text-anchor="middle" font-size="22">👑 اكتملت واحة الإبداع!</text>` : ""}
              </svg>
            </div>
          </div>

          <!-- شرح التقدم نحو لوحة «نجمات مختبر الإبداع» -->
          <div class="md:col-span-7 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base sm:text-lg font-black text-slate-800">
                🌈 لوحة واحتي العلمية (${count} من ٥ فصول مكتملة)
              </h3>
              <span class="px-3 py-1 rounded-full text-xs font-black ${
                count === 5 ? "bg-amber-200 text-amber-950" : "bg-purple-100 text-purple-800"
              }">
                ${count === 5 ? "👑 تأهلتِ لنجمات مختبر الإبداع!" : `باقي ${5 - count} للوصول للوحة الشرف`}
              </span>
            </div>
            <p class="text-xs sm:text-sm font-bold text-slate-600">
              مع كل فصل تنهينه ينبض جزء جديد بالحياة في واحتكِ! وعند إكمال الفصول الخمسة كلها تتوجين في لوحة الشرف <strong>«نجمات مختبر الإبداع»</strong> 🌟
            </p>
            <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
              ${pieces
                .map(
                  (p) => `
                  <div class="p-2 rounded-2xl border-2 text-center ${
                    p.done
                      ? "bg-emerald-50 border-emerald-400 text-emerald-900 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-400 opacity-70"
                  }">
                    <div class="text-xl sm:text-2xl">${p.done ? p.icon : "🔒"}</div>
                    <div class="text-[10px] sm:text-[11px] font-extrabold leading-tight mt-1">${p.label}</div>
                  </div>
                `
                )
                .join("")}
            </div>
            ${count === 5 && stu ? `<div class="pt-2">${this.renderTeacherNoteBoxHTML(stu)}</div>` : ""}
          </div>
        </div>
      </section>
    `;
  },

  // صندوق «اكتبي كلمة لمعلمتكِ أ. وفاء الرضيان» يظهر بعد إنجاز الشهادات الخمس كاملة!
  renderTeacherNoteBoxHTML(stu) {
    const quickChips = [
      "أحبكِ معلمتي وفاء شكراً لكِ 💖",
      "أجمل حصة علوم مع معلمتي أ. وفاء 🌸",
      "شكراً معلمتي الغالية استمتعت باللعب والتعلم 🌟"
    ];
    return `
      <div class="p-4 rounded-2xl bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 border-2 border-pink-300 text-right space-y-2.5 shadow-sm">
        <div class="flex items-center justify-between gap-2">
          <div class="text-xs sm:text-sm font-black text-pink-900">
            💌 اكتبي كلمة جميلة لمعلمتكِ ${window.SCHOOL_CONFIG.teacherName} بمناسبة إتمامكِ الفصول الخمسة:
          </div>
          ${stu.teacherNote ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black">تم الإرسال ✅</span>` : ""}
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${quickChips
            .map(
              (ch) => `
              <button
                type="button"
                onclick="document.getElementById('student-teacher-note-input').value='${ch}';"
                class="px-2.5 py-1 rounded-full bg-white hover:bg-pink-100 border border-pink-200 text-[11px] font-extrabold text-pink-800 transition"
              >
                ${ch}
              </button>
            `
            )
            .join("")}
        </div>

        <div class="flex flex-col sm:flex-row gap-2">
          <input
            id="student-teacher-note-input"
            type="text"
            maxlength="140"
            value="${this.escapeHtml(stu.teacherNote || "")}"
            placeholder="اكتبي رسالتكِ الحلوة لمعلمتكِ هنا..."
            class="flex-1 px-3.5 py-2.5 rounded-xl border-2 border-pink-200 bg-white text-xs sm:text-sm font-bold text-slate-800 focus:outline-none focus:border-pink-500"
          />
          <button
            type="button"
            onclick="App.submitTeacherNote()"
            class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:opacity-95 text-white text-xs sm:text-sm font-black shadow-sm shrink-0 transition"
          >
            💝 إرسال لمعلمتي
          </button>
        </div>
        <div id="teacher-note-saved-msg" class="hidden text-xs font-black text-emerald-700">
          🎉 وصلت كلمتكِ الجميلة إلى معلمتكِ ${window.SCHOOL_CONFIG.teacherName}!
        </div>
      </div>
    `;
  },

  submitTeacherNote() {
    const inp = document.getElementById("student-teacher-note-input");
    const txt = (inp ? inp.value : "").trim();
    if (!txt) return;
    window.SoundFX.celebrate();
    this.launchConfetti();
    window.DataStore.saveTeacherNote(txt);
    const msg = document.getElementById("teacher-note-saved-msg");
    if (msg) msg.classList.remove("hidden");
  },

  renderIslandCard(isl, stu) {
    const isDone = Boolean(stu && stu.completedIslands && stu.completedIslands[isl.id]);
    const doneGamesInIsland = stu
      ? isl.games.filter((g) => stu.completedGames && stu.completedGames[g.id]).length
      : 0;

    return `
      <div class="bg-white rounded-3xl border-2 transition transform hover:-translate-y-1 hover:shadow-xl overflow-hidden flex flex-col justify-between" style="border-color:${isl.theme.borderColor}">
        <div>
          <!-- شريط علوي ملون مبهر مع رقم الجزيرة والوحدة -->
          <div class="bg-gradient-to-r ${isl.theme.gradient} p-4 text-white flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="text-3xl bg-white/25 w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm">${isl.emoji}</span>
              <div>
                <div class="text-[11px] font-extrabold opacity-95">${isl.unitTitle}</div>
                <h3 class="text-lg font-black leading-snug">${isl.title}</h3>
              </div>
            </div>
            ${
              isDone
                ? `<span class="px-2.5 py-1 rounded-full bg-white text-emerald-700 text-xs font-black shadow">مكتملة ✅</span>`
                : `<span class="px-2.5 py-1 rounded-full bg-white/25 text-white text-xs font-extrabold">${doneGamesInIsland}/3 ألعاب</span>`
            }
          </div>

          <!-- تفاصيل الفصل والدروس والمستوى الإثرائي (واضحة للطالبة وللمشرفة التربوية) -->
          <div class="p-4 space-y-2.5">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold" style="background:${isl.theme.pillBg}; color:${isl.theme.accentColor}">
                📘 ${isl.chapterTitle}
              </span>
              <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700">
                ${isl.pageRange}
              </span>
            </div>

            <p class="text-sm font-extrabold text-slate-800">${isl.shortHook}</p>

            <div class="text-[11px] text-slate-600 bg-slate-50 rounded-xl p-2.5 border border-slate-100 space-y-1">
              <div><strong class="text-slate-700">الدروس:</strong> ${isl.lessonsTitle}</div>
              <div><strong class="text-purple-700">الإثراء:</strong> ${isl.enrichmentLevel}</div>
            </div>
          </div>
        </div>

        <div class="px-4 pb-4 pt-1 flex items-center gap-2">
          <button
            onclick="App.startIsland('${isl.id}')"
            class="flex-1 py-3 rounded-2xl font-black text-sm text-white bg-gradient-to-r ${isl.theme.gradient} shadow-md hover:opacity-95 transition"
          >
            ${isDone ? "🔄 العبي مرة أخرى" : stu ? "🎮 ابدئي المغامرة الآن!" : "✨ سجلي اسمكِ ثم ابدئي"}
          </button>
          ${
            isDone
              ? `<button onclick="App.openCertificateView('${isl.id}')" class="px-3.5 py-3 rounded-2xl font-black text-xs bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 transition">🎓 شهادتي</button>`
              : ""
          }
        </div>
      </div>
    `;
  },

  renderHonorStudentCard(hStu, idx) {
    const av = window.STUDENT_AVATARS.find((a) => a.id === hStu.avatarId) || window.STUDENT_AVATARS[0];
    const certsCount = Object.keys(hStu.completedIslands || {}).length;
    const gamesCount = Object.keys(hStu.completedGames || {}).length;
    const badges = window.ENRICHMENT_ISLANDS.filter((isl) => hStu.completedIslands?.[isl.id]).map(
      (isl) => isl.badgeEmoji
    );
    const rankIcon = idx === 0 ? "👑" : idx === 1 ? "🥇" : idx === 2 ? "🥈" : "🌟";

    return `
      <div class="p-4 rounded-2xl bg-gradient-to-br from-pink-50/70 via-white to-amber-50/70 border-2 border-pink-200 shadow-sm flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="relative shrink-0">
            <div class="w-14 h-14 rounded-full overflow-hidden border-2 border-pink-400 bg-white shadow-sm">${av.svg}</div>
            <span class="absolute -top-1.5 -right-1.5 text-lg">${rankIcon}</span>
          </div>
          <div class="min-w-0">
            <div class="text-sm sm:text-base font-black text-slate-800 truncate">${this.escapeHtml(hStu.displayName)}</div>
            <div class="flex items-center gap-1.5 mt-0.5">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-purple-100 text-purple-800">${this.escapeHtml(hStu.className)}</span>
              <span class="text-xs font-extrabold text-amber-600">⭐ ${hStu.stars || 0}</span>
            </div>
            <div class="text-[11px] font-bold text-emerald-700 mt-1">
              ${
                certsCount > 0
                  ? `🎓 ${certsCount} شهادة • الأوسمة: ${badges.join(" ")}`
                  : `🎮 أنجزت ${gamesCount} تحديات إثرائية`
              }
            </div>
            ${
              hStu.teacherNote
                ? `<div class="mt-1.5 p-2 rounded-xl bg-pink-50 border border-pink-200 text-[11px] font-bold text-pink-900 leading-snug">💌 لمعلمتي: «${this.escapeHtml(hStu.teacherNote)}»</div>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
  },

  // ================= تشغيل الجزيرة والألعاب الإثرائية الثلاث القصيرة =================
  startIsland(islandId) {
    const stu = window.DataStore.getCurrentStudent();
    if (!stu) {
      window.SoundFX.hint();
      const inp = document.getElementById("student-name-input");
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (inp) setTimeout(() => inp.focus(), 300);
      return;
    }

    const isl = window.ENRICHMENT_ISLANDS.find((x) => x.id === islandId);
    if (!isl) return;

    window.SoundFX.click();
    this.activeIsland = isl;
    this.activeGameIndex = 0;
    this.selectedPeerRole = isl.peerRoles[0];
    this.prepareCurrentGameState();
    this.showView("island");
    this.renderActiveIslandGame();
  },

  prepareCurrentGameState() {
    if (!this.activeIsland) return;
    const game = this.activeIsland.games[this.activeGameIndex];
    if (!game) return;

    if (game.type === "classify") {
      this.classifyState = {
        selectedItemId: game.pairs[0].id,
        matched: {},
        shuffledTargets: this.shuffleArray([...game.pairs])
      };
    } else if (game.type === "order") {
      this.orderState = {
        pickedIds: [],
        shuffledSteps: this.shuffleArray([...game.steps])
      };
    } else if (game.type === "think") {
      this.thinkState = {
        answeredCorrect: false,
        shuffledOptions: this.shuffleArray([...game.options])
      };
    } else if (game.type === "race") {
      this.raceState = {
        stepIdx: 0,
        finished: false,
        shuffledChoices: this.shuffleArray([...game.checkpoints[0].choices])
      };
    } else if (game.type === "starCatch") {
      this.starCatchState = {
        caughtIds: [],
        shuffledItems: this.shuffleArray([...game.starItems])
      };
    }
  },

  renderActiveIslandGame() {
    const container = document.getElementById("view-island");
    if (!container || !this.activeIsland) return;

    const isl = this.activeIsland;
    // إذا أتمت الألعاب الـ ٣ نعرض شاشة اختيار "نجمة الفصل / مساعدة المعلمة" السريعة لإصدار الشهادة فوراً
    if (this.activeGameIndex >= isl.games.length) {
      this.renderIslandFinishStep(container, isl);
      return;
    }

    const game = isl.games[this.activeGameIndex];
    const stepNum = this.activeGameIndex + 1;

    container.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-4 pb-16">
        <!-- شريط العنوان الإشرافي والتقدم في الجزيرة -->
        <div class="bg-white rounded-3xl p-4 sm:p-5 shadow-md border-2" style="border-color:${isl.theme.borderColor}">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <button onclick="App.showView('home')" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700 transition">
              ← الخروج للخريطة
            </button>
            <div class="text-center">
              <div class="text-[11px] font-extrabold text-purple-700">${isl.unitTitle} • ${isl.chapterTitle}</div>
              <div class="text-sm sm:text-base font-black text-slate-800">${isl.emoji} ${isl.title}</div>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-black text-white bg-gradient-to-r ${isl.theme.gradient}">
              اللعبة ${stepNum} من ٣
            </span>
          </div>

          <!-- شريط التقدم الملون -->
          <div class="grid grid-cols-3 gap-2 pt-3">
            ${isl.games
              .map((_, i) => {
                const stateClass =
                  i < this.activeGameIndex
                    ? "bg-emerald-500"
                    : i === this.activeGameIndex
                    ? "bg-pink-500 animate-pulse"
                    : "bg-slate-200";
                return `<div class="h-2.5 rounded-full ${stateClass}"></div>`;
              })
              .join("")}
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 text-[11px] font-bold text-slate-600">
            <span>📖 المرجع بالكتاب: <strong class="text-slate-800">${game.lessonRef}</strong></span>
            <span class="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200">🎯 المهارة: ${game.skillTag}</span>
          </div>
        </div>

        <!-- بطاقة اللعبة التفاعلية -->
        <div class="bg-white rounded-3xl p-4 sm:p-6 shadow-lg border-2 border-pink-200 space-y-5">
          <div class="space-y-1">
            <h2 class="text-xl sm:text-2xl font-black text-slate-800">${game.title}</h2>
            ${game.instruction ? `<p class="text-xs sm:text-sm font-bold text-pink-700">${game.instruction}</p>` : ""}
          </div>

          <!-- الصورة العلمية المعتمدة من الكتاب المدرسي -->
          ${
            game.image
              ? `
                <figure class="rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-50">
                  <img src="${game.image}" alt="${this.escapeHtml(game.imageCaption)}" class="w-full max-h-64 object-contain mx-auto bg-white" />
                  <figcaption class="text-center text-[11px] font-bold text-slate-600 py-1.5 px-3 bg-slate-100 border-t border-slate-200">
                    📌 ${game.imageCaption}
                  </figcaption>
                </figure>
              `
              : ""
          }

          <!-- جسم اللعبة حسب نوعها -->
          <div id="active-game-interactive-area">
            ${
              game.type === "classify"
                ? this.renderClassifyGameHTML(game)
                : game.type === "order"
                ? this.renderOrderGameHTML(game)
                : game.type === "race"
                ? this.renderRaceGameHTML(game)
                : game.type === "starCatch"
                ? this.renderStarCatchGameHTML(game)
                : this.renderThinkGameHTML(game)
            }
          </div>

          <!-- صندوق التعزيز الفوري والانتقال للتحدي التالي -->
          <div id="game-feedback-banner" class="hidden rounded-2xl p-4 text-center space-y-3"></div>
        </div>
      </div>
    `;
  },

  // --- النوع ١: لعبة التصنيف والمطابقة البصرية بالصور والكلمات البسيطة ---
  renderClassifyGameHTML(game) {
    const { selectedItemId, matched, shuffledTargets } = this.classifyState;
    return `
      <div class="space-y-4">
        <div class="text-xs sm:text-sm font-black text-slate-700">١. اضغطي على الصورة من الأعلى:</div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          ${game.pairs
            .map((p) => {
              const isDone = Boolean(matched[p.id]);
              const isSelected = selectedItemId === p.id && !isDone;
              return `
                <button
                  type="button"
                  ${isDone ? "disabled" : ""}
                  onclick="App.pickClassifyItem('${p.id}')"
                  class="p-2.5 rounded-2xl border-2 text-center transition transform flex flex-col items-center gap-1.5 ${
                    isDone
                      ? "bg-emerald-50 border-emerald-400 opacity-65"
                      : isSelected
                      ? "bg-pink-50 border-pink-500 scale-[1.03] shadow-lg ring-2 ring-pink-300"
                      : "bg-white border-slate-200 hover:border-pink-300 shadow-sm"
                  }"
                >
                  <div class="w-full relative">
                    ${window.renderVisualMedia(p, "h-24 sm:h-28")}
                    ${isDone ? `<div class="absolute inset-0 bg-emerald-500/25 rounded-xl flex items-center justify-center text-3xl">✅</div>` : ""}
                  </div>
                  <div class="text-xs sm:text-sm font-black text-slate-800">${p.itemIcon || ""} ${p.itemLabel}</div>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="text-xs sm:text-sm font-black text-slate-700 pt-1">٢. ثم اضغطي على البطاقة المناسبة لها:</div>
        <div class="grid grid-cols-2 gap-2.5">
          ${shuffledTargets
            .map((t) => {
              const isMatched = Boolean(matched[t.id]);
              return `
                <button
                  type="button"
                  ${isMatched ? "disabled" : ""}
                  onclick="App.tryMatchClassifyTarget('${t.id}')"
                  class="p-3 sm:p-4 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 min-h-[84px] ${
                    isMatched
                      ? "bg-emerald-100 border-emerald-500 text-emerald-950 shadow-sm"
                      : "bg-amber-50/60 hover:bg-amber-100 border-amber-300 hover:border-pink-500 text-slate-800 shadow-sm active:scale-98"
                  }"
                >
                  <span class="text-2xl sm:text-3xl">${isMatched ? "✅" : t.targetIcon || "🌟"}</span>
                  <span class="text-xs sm:text-base font-black leading-snug">${t.targetLabel}</span>
                  ${
                    isMatched
                      ? `<span class="px-2 py-0.5 rounded-full bg-white text-emerald-800 text-[11px] font-extrabold">${t.itemLabel}</span>`
                      : ""
                  }
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  },

  pickClassifyItem(itemId) {
    window.SoundFX.click();
    this.classifyState.selectedItemId = itemId;
    const game = this.activeIsland.games[this.activeGameIndex];
    document.getElementById("active-game-interactive-area").innerHTML = this.renderClassifyGameHTML(game);
  },

  tryMatchClassifyTarget(targetId) {
    const game = this.activeIsland.games[this.activeGameIndex];
    const sel = this.classifyState.selectedItemId;
    if (!sel) {
      this.showTempFeedback("اضغطي أولاً على إحدى البطاقات في الأعلى يا بطلة! 👆", false);
      return;
    }

    if (sel === targetId) {
      window.SoundFX.correct();
      this.classifyState.matched[targetId] = true;
      const nextRemaining = game.pairs.find((p) => !this.classifyState.matched[p.id]);
      this.classifyState.selectedItemId = nextRemaining ? nextRemaining.id : null;
      document.getElementById("active-game-interactive-area").innerHTML = this.renderClassifyGameHTML(game);

      if (Object.keys(this.classifyState.matched).length === game.pairs.length) {
        this.completeCurrentGame(game);
      } else {
        this.showTempFeedback("أحسنتِ! إجابة صحيحة 🌟 أكملي البطاقات المتبقية!", true, true);
      }
    } else {
      window.SoundFX.hint();
      this.showTempFeedback("💡 قريبة جداً يا عالمتنا! اقرئي الوصف العلمي بتمعّن وجربي بطاقة أخرى.", false);
    }
  },

  // --- النوع ٢: لعبة الترتيب المتسلسل باللمس (مع سباق عربة المختبر السريعة 🏎️💨) ---
  renderOrderGameHTML(game) {
    const { pickedIds, shuffledSteps } = this.orderState;
    const progressPct = Math.round((pickedIds.length / game.steps.length) * 100);
    return `
      <div class="space-y-4">
        <!-- مضمار سباق عربة المختبر السريعة -->
        <div class="p-3 rounded-2xl bg-gradient-to-r from-amber-50 via-pink-50 to-emerald-50 border-2 border-amber-200">
          <div class="flex items-center justify-between text-xs font-black text-slate-700 mb-1.5">
            <span>🏁 خط البداية</span>
            <span class="text-pink-700">سباق الشحن العلمي (${progressPct}%) 🏎️💨</span>
            <span>🏆 خط النهاية</span>
          </div>
          <div class="relative h-5 bg-white rounded-full border border-amber-300 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-pink-400 via-amber-400 to-emerald-400 transition-all duration-500" style="width:${progressPct}%"></div>
          </div>
        </div>

        <!-- الخانات المرتبة -->
        <div class="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-black text-emerald-900">الترتيب الذي اخترتِه (${pickedIds.length} من ${game.steps.length}):</span>
            ${
              pickedIds.length > 0 && pickedIds.length < game.steps.length
                ? `<button type="button" onclick="App.resetOrderStep()" class="text-xs font-extrabold text-rose-600 hover:underline">🔄 إعادة الترتيب</button>`
                : ""
            }
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${game.steps
              .map((_, i) => {
                const pid = pickedIds[i];
                const stepObj = pid ? game.steps.find((s) => s.id === pid) : null;
                return `
                  <div class="p-3 rounded-xl border-2 ${
                    stepObj
                      ? "bg-white border-emerald-400 text-slate-800 shadow-sm"
                      : "bg-white/50 border-dashed border-emerald-300 text-slate-400"
                  } flex items-center gap-2.5">
                    <span class="w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-black flex items-center justify-center shrink-0">${i + 1}</span>
                    ${
                      stepObj
                        ? `<span class="text-xl">${stepObj.icon}</span><span class="text-xs font-extrabold">${stepObj.text}</span>`
                        : `<span class="text-xs font-bold">اضغطي على الخطوة رقم (${i + 1}) بالأسفل</span>`
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <!-- البطاقات المصورة المتاحة للاختيار -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          ${shuffledSteps
            .map((st) => {
              const alreadyPicked = pickedIds.includes(st.id);
              return `
                <button
                  type="button"
                  ${alreadyPicked ? "disabled" : ""}
                  onclick="App.pickOrderCard('${st.id}')"
                  class="p-2.5 rounded-2xl border-2 text-center transition flex flex-col items-center gap-2 ${
                    alreadyPicked
                      ? "bg-slate-100 border-slate-200 opacity-35"
                      : "bg-white hover:bg-pink-50 border-pink-200 hover:border-pink-500 shadow-sm active:scale-98"
                  }"
                >
                  ${window.renderVisualMedia(st, "h-24 sm:h-28")}
                  <span class="text-xs sm:text-sm font-black text-slate-800 leading-snug">${st.icon || ""} ${st.text}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  },

  pickOrderCard(stepId) {
    const game = this.activeIsland.games[this.activeGameIndex];
    const expectedStep = game.steps[this.orderState.pickedIds.length];
    if (!expectedStep) return;

    if (stepId === expectedStep.id) {
      window.SoundFX.correct();
      this.orderState.pickedIds.push(stepId);
      document.getElementById("active-game-interactive-area").innerHTML = this.renderOrderGameHTML(game);

      if (this.orderState.pickedIds.length === game.steps.length) {
        this.completeCurrentGame(game);
      } else {
        this.showTempFeedback(`رائعة! الخطوة (${this.orderState.pickedIds.length}) في مكانها الصحيح 🌟 ما الخطوة التالية؟`, true, true);
      }
    } else {
      window.SoundFX.hint();
      this.showTempFeedback(
        `💡 فكّري قليلاً يا عالمتنا: هل هذه هي الخطوة رقم (${this.orderState.pickedIds.length + 1})؟ انظري للصورة التوضيحية وجربي بطاقة أخرى!`,
        false
      );
    }
  },

  resetOrderStep() {
    window.SoundFX.click();
    this.orderState.pickedIds = [];
    const game = this.activeIsland.games[this.activeGameIndex];
    document.getElementById("active-game-interactive-area").innerHTML = this.renderOrderGameHTML(game);
  },

  // --- النوع ٣: تحدي التفكير بالصور والكلمات البسيطة (اصطياد نجمة الذكاء ⭐) ---
  renderThinkGameHTML(game) {
    return `
      <div class="space-y-4">
        <div class="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50 to-amber-50 border-2 border-purple-200 space-y-1.5">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-200/70 text-amber-900 text-[11px] font-black">
            ✨ اختاري الصورة الصحيحة!
          </div>
          <p class="text-sm sm:text-lg font-black text-slate-800 leading-relaxed">
            🤔 ${game.question}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${this.thinkState.shuffledOptions
            .map(
              (opt) => `
              <button
                type="button"
                ${this.thinkState.answeredCorrect ? "disabled" : ""}
                onclick="App.answerThinkOption('${opt.id}')"
                class="p-3 rounded-2xl border-2 text-center transition flex flex-col items-center gap-2 ${
                  this.thinkState.answeredCorrect && opt.correct
                    ? "bg-emerald-100 border-emerald-500 text-emerald-950 shadow-md ring-2 ring-emerald-400"
                    : "bg-white hover:bg-purple-50 border-slate-200 hover:border-purple-400 text-slate-800 shadow-sm active:scale-98"
                }"
              >
                ${window.renderVisualMedia(opt, "h-28 sm:h-32")}
                <span class="text-sm sm:text-base font-black leading-snug">${opt.icon || ""} ${opt.text}</span>
              </button>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  },

  answerThinkOption(optId) {
    const game = this.activeIsland.games[this.activeGameIndex];
    const chosen = this.thinkState.shuffledOptions.find((o) => o.id === optId);
    if (!chosen) return;

    if (chosen.correct) {
      this.thinkState.answeredCorrect = true;
      document.getElementById("active-game-interactive-area").innerHTML = this.renderThinkGameHTML(game);
      this.completeCurrentGame(game);
    } else {
      window.SoundFX.hint();
      this.showTempFeedback("💡 " + game.hint, false);
    }
  },

  // --- النوع ٤: لعبة سباق عربة المواطن بالصور السريعة ---
  renderRaceGameHTML(game) {
    const total = game.checkpoints.length;
    const idx = Math.min(this.raceState.stepIdx, total - 1);
    const cp = game.checkpoints[idx];
    const pct = this.raceState.finished ? 100 : Math.round((this.raceState.stepIdx / total) * 100);

    return `
      <div class="space-y-4">
        <div class="p-3.5 rounded-2xl bg-gradient-to-r from-amber-100 via-orange-50 to-emerald-100 border-2 border-amber-300 space-y-2">
          <div class="flex items-center justify-between text-xs font-black text-amber-950">
            <span>🏁 محطة ${Math.min(this.raceState.stepIdx + 1, total)} من ${total}</span>
            <span>🏎️💨 السباق: ${pct}%</span>
            <span>🏆 الفوز</span>
          </div>
          <div class="w-full h-4 bg-white rounded-full border border-amber-300 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-orange-400 via-amber-400 to-emerald-500 transition-all duration-500" style="width:${pct}%"></div>
          </div>
        </div>

        ${
          this.raceState.finished
            ? `<div class="p-4 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-center font-black text-emerald-900">🏆 وصلت عربتكِ إلى خط النهاية بنجاح!</div>`
            : `
              <div class="p-4 rounded-2xl bg-slate-50 border-2 border-teal-200 space-y-3">
                <p class="text-sm sm:text-lg font-black text-slate-800 leading-relaxed">🏎️ ${cp.q}</p>
                <div class="grid grid-cols-2 gap-3">
                  ${this.raceState.shuffledChoices
                    .map(
                      (ch, cIdx) => `
                      <button
                        type="button"
                        onclick="App.answerRaceCheckpoint(${cIdx})"
                        class="p-2.5 sm:p-3 rounded-2xl border-2 bg-white hover:bg-teal-50 border-slate-200 hover:border-teal-500 text-center flex flex-col items-center gap-2 shadow-sm transition active:scale-98"
                      >
                        ${window.renderVisualMedia(ch, "h-24 sm:h-32")}
                        <span class="text-xs sm:text-base font-black text-slate-800 leading-snug">${ch.text}</span>
                      </button>
                    `
                    )
                    .join("")}
                </div>
              </div>
            `
        }
      </div>
    `;
  },

  answerRaceCheckpoint(choiceIdx) {
    const game = this.activeIsland.games[this.activeGameIndex];
    const cp = game.checkpoints[this.raceState.stepIdx];
    const chosen = this.raceState.shuffledChoices[choiceIdx];
    if (!cp || !chosen) return;

    if (chosen.correct) {
      window.SoundFX.correct();
      this.raceState.stepIdx += 1;
      if (this.raceState.stepIdx >= game.checkpoints.length) {
        this.raceState.finished = true;
        document.getElementById("active-game-interactive-area").innerHTML = this.renderRaceGameHTML(game);
        this.completeCurrentGame(game);
      } else {
        this.raceState.shuffledChoices = this.shuffleArray([
          ...game.checkpoints[this.raceState.stepIdx].choices
        ]);
        document.getElementById("active-game-interactive-area").innerHTML = this.renderRaceGameHTML(game);
        this.showTempFeedback("🏎️💨 رائع! انطلقي للمحطة التالية!", true, true);
      }
    } else {
      window.SoundFX.hint();
      this.showTempFeedback("💡 " + cp.hint, false);
    }
  },

  // --- النوع ٥: لعبة اصطياد الصور الصحيحة (بدون اشتراط ترتيب!) ---
  renderStarCatchGameHTML(game) {
    const caughtCount = this.starCatchState.caughtIds.length;
    return `
      <div class="space-y-4">
        <div class="flex items-center justify-between p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs sm:text-sm font-black text-amber-900">
          <span>🌟 الصور الصحيحة المصطادة:</span>
          <span class="px-3 py-1 rounded-full bg-amber-400 text-slate-900">${caughtCount} / ${game.starsNeeded}</span>
        </div>

        <div class="grid grid-cols-2 gap-3">
          ${this.starCatchState.shuffledItems
            .map((item) => {
              const isCaught = this.starCatchState.caughtIds.includes(item.id);
              return `
                <button
                  type="button"
                  ${isCaught ? "disabled" : ""}
                  onclick="App.tryCatchStar('${item.id}')"
                  class="p-2.5 sm:p-3 rounded-2xl border-2 text-center transition flex flex-col items-center gap-2 ${
                    isCaught
                      ? "bg-gradient-to-b from-amber-100 to-emerald-100 border-emerald-500 text-emerald-950 shadow-sm"
                      : "bg-white hover:bg-sky-50 border-sky-200 hover:border-amber-400 text-slate-800 shadow-sm active:scale-98"
                  }"
                >
                  <div class="w-full relative">
                    ${window.renderVisualMedia(item, "h-24 sm:h-32")}
                    ${isCaught ? `<div class="absolute inset-0 bg-amber-400/25 rounded-xl flex items-center justify-center text-3xl">⭐</div>` : ""}
                  </div>
                  <span class="text-xs sm:text-base font-black leading-snug">${isCaught ? "⭐ " : item.icon + " "}${item.text}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  },

  tryCatchStar(itemId) {
    const game = this.activeIsland.games[this.activeGameIndex];
    const item = this.starCatchState.shuffledItems.find((x) => x.id === itemId);
    if (!item || this.starCatchState.caughtIds.includes(itemId)) return;

    if (item.correct) {
      window.SoundFX.correct();
      this.starCatchState.caughtIds.push(itemId);
      document.getElementById("active-game-interactive-area").innerHTML = this.renderStarCatchGameHTML(game);

      if (this.starCatchState.caughtIds.length >= game.starsNeeded) {
        this.completeCurrentGame(game);
      } else {
        this.showTempFeedback(
          `⭐ أحسنتِ الاصطياد! بقيت (${game.starsNeeded - this.starCatchState.caughtIds.length}) نجوم صحيحة!`,
          true,
          true
        );
      }
    } else {
      window.SoundFX.hint();
      this.showTempFeedback("💡 " + game.hint, false);
    }
  },

  showTempFeedback(msg, isPositive, keepShort = false) {
    const box = document.getElementById("game-feedback-banner");
    if (!box) return;
    box.classList.remove("hidden");
    box.className = `rounded-2xl p-4 text-center font-extrabold text-xs sm:text-sm ${
      isPositive
        ? "bg-emerald-100 text-emerald-900 border-2 border-emerald-300"
        : "bg-amber-50 text-amber-900 border-2 border-amber-300"
    }`;
    box.innerHTML = `<div>${msg}</div>`;
    if (keepShort) {
      // يختفي التلميح الجزئي تلقائياً عند الانتقال
    }
  },

  completeCurrentGame(game) {
    window.SoundFX.celebrate();
    this.launchConfetti();
    window.DataStore.recordGameCompleted(this.activeIsland.id, game.id);

    const box = document.getElementById("game-feedback-banner");
    if (!box) return;
    const isLastGame = this.activeGameIndex === this.activeIsland.games.length - 1;

    box.classList.remove("hidden");
    box.className =
      "rounded-3xl p-5 text-center bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg space-y-3";
    box.innerHTML = `
      <div class="text-3xl">🎉🌟 +١٠ نجوم إبداع!</div>
      <div class="text-sm sm:text-base font-black leading-relaxed">${game.successMsg}</div>
      <button
        type="button"
        onclick="App.goToNextGameInIsland()"
        class="px-6 py-3 rounded-2xl bg-white text-emerald-800 hover:bg-amber-100 text-sm sm:text-base font-black shadow-md transition"
      >
        ${isLastGame ? "🎓 استلمي وسامكِ وشهادة الشكر!" : "🚀 انطلقي للعبة التالية!"}
      </button>
    `;
    setTimeout(() => {
      try { box.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (_) {}
    }, 80);
  },

  goToNextGameInIsland() {
    window.SoundFX.click();
    this.activeGameIndex += 1;
    if (this.activeGameIndex < this.activeIsland.games.length) {
      this.prepareCurrentGameState();
    }
    this.renderActiveIslandGame();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  // شاشة ختام الجزيرة السريعة (اختيار مهمة نجمة الفصل المساندة للمعلمة + إصدار الشهادة فوراً)
  renderIslandFinishStep(container, isl) {
    const stu = window.DataStore.getCurrentStudent();
    container.innerHTML = `
      <div class="max-w-2xl mx-auto pb-16">
        <div class="bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl border-4 border-amber-300 text-center space-y-5">
          <div class="text-6xl animate-bounce">${isl.badgeEmoji}</div>
          <div class="inline-block px-4 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">
            أتممتِ جميع تحديات ${isl.title} بنجاح!
          </div>
          <h2 class="text-2xl sm:text-3xl font-black text-slate-800">
            مبارك يا ${this.escapeHtml(stu.displayName)}! حصلتِ على وسام «${isl.badgeTitle}» 🌟
          </h2>

          <!-- اختيار دور "مساعدة المعلمة / تدريس الأقران" لتوثيق استمارة الوزارة -->
          <div class="text-right bg-pink-50/80 rounded-2xl p-4 border-2 border-pink-200 space-y-2.5">
            <div class="text-xs sm:text-sm font-black text-pink-900">
              🌸 خطوة أخيرة ممتعة: اختاري دوركِ المميز مع معلمتكِ ${window.SCHOOL_CONFIG.teacherName} في الحصة القادمة:
            </div>
            <div class="space-y-2">
              ${isl.peerRoles
                .map((role, idx) => {
                  const checked = this.selectedPeerRole === role || (!this.selectedPeerRole && idx === 0);
                  return `
                    <label class="flex items-center gap-2.5 p-3 rounded-xl bg-white border-2 ${
                      checked ? "border-pink-500" : "border-slate-200"
                    } cursor-pointer">
                      <input
                        type="radio"
                        name="peerRoleChoice"
                        value="${this.escapeHtml(role)}"
                        ${checked ? "checked" : ""}
                        onchange="App.selectedPeerRole = this.value"
                        class="accent-pink-600 w-4 h-4"
                      />
                      <span class="text-xs sm:text-sm font-bold text-slate-800">${role}</span>
                    </label>
                  `;
                })
                .join("")}
            </div>
          </div>

          <button
            type="button"
            onclick="App.finalizeIslandAndShowCert()"
            class="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 text-white text-base sm:text-lg font-black shadow-lg hover:opacity-95 transition"
          >
            🎓 أصدري شهادة الشكر وأضيئي اسمي في لوحة الشرف!
          </button>
        </div>
      </div>
    `;
  },

  finalizeIslandAndShowCert() {
    if (!this.activeIsland) return;
    window.SoundFX.celebrate();
    this.launchConfetti();
    window.DataStore.recordIslandCompleted(this.activeIsland, this.selectedPeerRole);
    this.openCertificateView(this.activeIsland.id);
  },

  // ================= عرض وتحميل ومشاركة شهادة الشكر الرسمية (متوافقة ١٠٠٪ مع الجوال والواتساب) =================
  async openCertificateView(islandIdOrMaster, explicitStudent = null) {
    const stu = explicitStudent || window.DataStore.getCurrentStudent();
    if (!stu) return;

    const target =
      islandIdOrMaster === "MASTER"
        ? "MASTER"
        : window.ENRICHMENT_ISLANDS.find((x) => x.id === islandIdOrMaster) || window.ENRICHMENT_ISLANDS[0];

    this.showView("cert");
    const container = document.getElementById("view-cert");
    const titleLabel = target === "MASTER" ? "التاج_الذهبي" : target.title;

    container.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-4 pb-16">
        <div class="bg-white rounded-3xl p-3.5 sm:p-6 shadow-xl border-4 border-amber-300 space-y-4 text-center">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button onclick="App.showView('${explicitStudent ? "teacher" : "home"}')" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-extrabold text-slate-700 transition">
              ← العودة ${explicitStudent ? "لتقارير المعلمة" : "للوحة الشرف والجزر"}
            </button>
            <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] sm:text-xs font-black">
              ✅ أُضيف اسم البطلة في لوحة «نجمات مختبر الإبداع»!
            </span>
          </div>

          <h2 class="text-lg sm:text-2xl font-black text-pink-700">
            🎉 مبارك التميز يا ${this.escapeHtml(stu.displayName)}! هذه شهادة الشكر الخاصة بكِ:
          </h2>

          <div class="rounded-2xl overflow-hidden border-2 border-amber-300 shadow-md bg-amber-50/40">
            <canvas id="student-certificate-canvas" class="hidden"></canvas>
            <img id="student-certificate-img" alt="شهادة شكر وتفوق" class="w-full h-auto block" />
          </div>
          <p class="text-[11px] text-slate-500 font-bold sm:hidden">
            📱 في الجوال: اضغطي الزر الوردي بالأسفل أو اضغطي مطولاً على صورة الشهادة لحفظها في الاستوديو!
          </p>

          ${
            !explicitStudent && Object.keys(stu.completedIslands || {}).length >= 5
              ? this.renderTeacherNoteBoxHTML(stu)
              : ""
          }

          <div class="grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              onclick="CertificateGenerator.shareOrDownloadPNG(document.getElementById('student-certificate-canvas'), '${this.escapeJs(stu.displayName)}', '${this.escapeJs(titleLabel)}')"
              class="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-95 text-white text-sm font-black shadow-md transition flex items-center justify-center gap-2"
            >
              <span>📲 حفظ / مشاركة الشهادة في الجوال والواتساب</span>
            </button>
            <button
              onclick="App.printCurrentCertificateCanvas()"
              class="w-full sm:w-auto px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-black shadow-md transition flex items-center justify-center gap-2"
            >
              <span>🖨️ طباعة الشهادة</span>
            </button>
            <button
              onclick="App.showView('home')"
              class="w-full sm:w-auto px-5 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-sm font-black transition"
            >
              🗺️ استكمال بقية الجزر العلمية
            </button>
          </div>
        </div>
      </div>
    `;

    const canvas = document.getElementById("student-certificate-canvas");
    const imgEl = document.getElementById("student-certificate-img");
    if (canvas) {
      const updateImg = async () => {
        await window.CertificateGenerator.renderToCanvas(canvas, stu, target);
        if (imgEl) imgEl.src = canvas.toDataURL("image/png");
      };
      await updateImg();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => updateImg());
      }
    }
  },

  previewStudentCertByKey(stuKey, islandIdOrMaster) {
    const stu = window.DataStore.records[stuKey];
    if (!stu) return;
    this.openCertificateView(islandIdOrMaster, stu);
  },

  printCurrentCertificateCanvas() {
    const canvas = document.getElementById("student-certificate-canvas");
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(`
        <!DOCTYPE html>
        <html dir="rtl"><head><title>طباعة شهادة الشكر</title>
        <style>body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#fff;}img{max-width:100%;max-height:96vh;}</style>
        </head><body><img src="${dataUrl}" onload="window.print()" /></body></html>
      `);
      win.document.close();
    }
  },

  // احتفالية النجوم المتطايرة
  launchConfetti() {
    const colors = ["#ec4899", "#f59e0b", "#10b981", "#8b5cf6", "#0ea5e9"];
    for (let i = 0; i < 28; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left = Math.random() * 100 + "vw";
      el.style.backgroundColor = colors[i % colors.length];
      el.style.animationDuration = 1.6 + Math.random() * 1.4 + "s";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3100);
    }
  },

  shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  escapeJs(str) {
    return String(str ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.App.init();
});
