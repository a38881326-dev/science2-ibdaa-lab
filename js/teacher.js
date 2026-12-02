// لوحة تحكم المعلمة المتكاملة (أ. وفاء الرضيان) + التقارير الشاملة + طباعة استمارة الوزارة + تصدير Excel + إعداد رابط الواتساب السحابي

window.TeacherDashboard = {
  unlocked: false,
  selectedClass: "ALL",
  searchQuery: "",

  GOOGLE_APPS_SCRIPT_CODE: `// انسخي هذا الكود الصغير في Google Sheets (الامتدادات > Apps Script) ثم اضغطي (نشر > تطبيق ويب > أي شخص)
function doGet(e) {
  const sheet = getOrCreateSheet_();
  const rows = sheet.getDataRange().getValues();
  const records = {};
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] && rows[i][5]) {
      try { records[rows[i][0]] = JSON.parse(rows[i][5]); } catch (_) {}
    }
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true, records }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents || "{}");
  if (payload.action === "upsert" && payload.record) {
    const r = payload.record;
    const sheet = getOrCreateSheet_();
    const rows = sheet.getDataRange().getValues();
    const gamesCount = Object.keys(r.completedGames || {}).length;
    const certsCount = Object.keys(r.completedIslands || {}).length;
    const rowData = [r.key, r.displayName, r.className, gamesCount, certsCount, JSON.stringify(r), new Date().toLocaleString("ar-SA")];
    let found = -1;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === r.key) { found = i + 1; break; }
    }
    if (found > 0) sheet.getRange(found, 1, 1, rowData.length).setValues([rowData]);
    else sheet.appendRow(rowData);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName("نجمات_مختبر_الإبداع");
  if (!sh) {
    sh = ss.insertSheet("نجمات_مختبر_الإبداع");
    sh.appendRow(["المعرف", "اسم الطالبة", "الفصل", "عدد الألعاب", "عدد الشهادات", "البيانات الكاملة", "آخر تحديث"]);
  }
  return sh;
}`,

  openAuthModal() {
    if (this.unlocked) {
      window.App.showView("teacher");
      return;
    }
    const modal = document.getElementById("teacher-pin-modal");
    if (modal) {
      modal.classList.remove("hidden");
      const inp = document.getElementById("teacher-pin-input");
      const err = document.getElementById("teacher-pin-error");
      if (err) err.classList.add("hidden");
      if (inp) {
        inp.value = "";
        setTimeout(() => inp.focus(), 80);
      }
    }
  },

  closeAuthModal() {
    const modal = document.getElementById("teacher-pin-modal");
    if (modal) modal.classList.add("hidden");
  },

  verifyPin() {
    const inp = document.getElementById("teacher-pin-input");
    const err = document.getElementById("teacher-pin-error");
    const val = (inp ? inp.value : "").trim();
    if (val === window.DataStore.getTeacherPin()) {
      this.unlocked = true;
      this.closeAuthModal();
      window.SoundFX.correct();
      if (window.DataStore.syncUrl) window.DataStore.pullFromCloud();
      window.App.showView("teacher");
    } else {
      window.SoundFX.hint();
      if (err) err.classList.remove("hidden");
    }
  },

  setFilter(cls) {
    this.selectedClass = cls;
    this.render();
  },

  setSearch(q) {
    this.searchQuery = q;
    this.renderTableOnly();
  },

  render() {
    const container = document.getElementById("view-teacher");
    if (!container) return;

    const stats = window.DataStore.getSummaryStats(this.selectedClass);
    const allStats = window.DataStore.getSummaryStats("ALL");
    const syncBadge = this.getSyncStatusBadge();

    container.innerHTML = `
      <div class="max-w-6xl mx-auto space-y-6 pb-14">
        <!-- شريط الترويسة الرسمي للمعلمة -->
        <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-md border-2 border-pink-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">${window.SCHOOL_CONFIG.schoolName}</span>
              <span class="px-3 py-1 rounded-full text-xs font-extrabold bg-pink-100 text-pink-800">بوابة التقارير والمتابعة الإشرافية</span>
              ${syncBadge}
            </div>
            <h2 class="text-xl sm:text-2xl font-black text-slate-800 pt-1">
              مرحباً بكِ معلمتنا القديرة ${window.SCHOOL_CONFIG.teacherName} 🌸
            </h2>
            <p class="text-xs sm:text-sm text-slate-600 font-medium">
              مديرة المدرسة: <strong class="text-slate-800">${window.SCHOOL_CONFIG.principalName}</strong> • النطاق العلمي: كتاب العلوم ثاني ابتدائي ف١ (الفصول ١ إلى ٥ — ص ١ إلى ١٣٥)
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="TeacherDashboard.openAddStudentModal()" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition flex items-center gap-1.5">
              <span>➕</span><span>إضافة طالبة</span>
            </button>
            <button onclick="TeacherDashboard.openCloudModal()" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-sky-600 hover:bg-sky-700 text-white shadow-sm transition flex items-center gap-1.5">
              <span>📲</span><span>رابط الواتساب والمزامنة</span>
            </button>
            <button onclick="DataStore.pullFromCloud()" class="px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
              🔄 تحديث
            </button>
            <button onclick="App.showView('home')" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 transition">
              🏠 واجهة الطالبات
            </button>
          </div>
        </div>

        <!-- بطاقات الإحصائيات الشاملة -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div class="bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-3xl p-4 sm:p-5 shadow-md">
            <div class="text-2xl sm:text-3xl mb-1">👩‍🔬</div>
            <div class="text-2xl sm:text-3xl font-black">${stats.studentsCount}</div>
            <div class="text-xs sm:text-sm font-bold opacity-95">عدد الطالبات المشاركات</div>
          </div>
          <div class="bg-gradient-to-br from-purple-500 to-indigo-500 text-white rounded-3xl p-4 sm:p-5 shadow-md">
            <div class="text-2xl sm:text-3xl mb-1">🎮</div>
            <div class="text-2xl sm:text-3xl font-black">${stats.totalGames}</div>
            <div class="text-xs sm:text-sm font-bold opacity-95">إجمالي الألعاب الإثرائية المنجزة</div>
          </div>
          <div class="bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-3xl p-4 sm:p-5 shadow-md">
            <div class="text-2xl sm:text-3xl mb-1">🎓</div>
            <div class="text-2xl sm:text-3xl font-black">${stats.totalCerts}</div>
            <div class="text-xs sm:text-sm font-bold opacity-95">عدد شهادات الشكر الصادرة</div>
          </div>
          <div class="bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-3xl p-4 sm:p-5 shadow-md">
            <div class="text-2xl sm:text-3xl mb-1">👑</div>
            <div class="text-2xl sm:text-3xl font-black">${stats.fullCrownCount}</div>
            <div class="text-xs sm:text-sm font-bold opacity-95">أتممن الجزر الـ ٥ كاملة</div>
          </div>
        </div>

        <!-- مقارنة الفصول الثلاثة -->
        <div class="bg-white rounded-3xl p-5 shadow-sm border border-slate-200">
          <h3 class="text-base font-black text-slate-800 mb-3 flex items-center gap-2">
            <span>🏆</span><span>ملخص إنجاز الفصول الثلاثة (ثاني ١ • ثاني ٢ • ثاني ٣)</span>
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${window.SCHOOL_CONFIG.classes
              .map((cls) => {
                const c = allStats.classBreakdown[cls] || { students: 0, games: 0, certs: 0, stars: 0 };
                return `
                  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <div class="text-base font-black text-slate-800">${cls}</div>
                      <div class="text-xs text-slate-600 font-semibold mt-0.5">
                        ${c.students} طالبة • ${c.games} لعبة • ${c.certs} شهادة
                      </div>
                    </div>
                    <div class="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 font-black text-sm">
                      ⭐ ${c.stars}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <!-- لوحة التحليل الإحصائي والبياني المتكامل -->
        ${this.renderStatisticalAnalyticsSection(stats, allStats)}

        <!-- رسائل الشكر والمحبة من الطالبات المتوجات لمعلمتهن أ. وفاء الرضيان -->
        ${this.renderStudentNotesWall(allStats.students)}

        <!-- أزرار الطباعة والتصدير الرسمية (التقرير المتكامل + استمارة الوزارة + Excel) -->
        <div class="bg-gradient-to-r from-emerald-50 via-teal-50 to-sky-50 rounded-3xl p-5 border-2 border-emerald-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 class="text-base font-black text-emerald-900">📄 التقارير الختامية وتوثيق الاستمارة الوزارية</h3>
            <p class="text-xs text-emerald-800 font-medium mt-0.5">
              جاهزة للطباعة المباشرة أو الحفظ بصيغة PDF و Excel لملف الإنجاز والمراجعة الإشرافية
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="TeacherDashboard.printFullReport()" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition">
              🖨️ طباعة التقرير المتكامل للطالبات
            </button>
            <button onclick="TeacherDashboard.printMinistryForm()" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition">
              📋 طباعة استمارة الخطة الإثرائية الوزارية
            </button>
            <button onclick="TeacherDashboard.exportCSV()" class="px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-sm transition">
              📊 تصدير Excel (CSV)
            </button>
          </div>
        </div>

        <!-- فلاتر البحث والفصول وجدول الطالبات التفصيلي -->
        <div class="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div class="flex flex-wrap items-center gap-1.5">
              ${["ALL", ...window.SCHOOL_CONFIG.classes]
                .map((cls) => {
                  const active = this.selectedClass === cls;
                  const label = cls === "ALL" ? "جميع الفصول" : cls;
                  return `<button onclick="TeacherDashboard.setFilter('${cls}')" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                    active
                      ? "bg-pink-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }">${label}</button>`;
                })
                .join("")}
            </div>
            <div class="relative w-full sm:w-64">
              <input
                type="text"
                value="${this.escapeHtml(this.searchQuery)}"
                oninput="TeacherDashboard.setSearch(this.value)"
                placeholder="🔍 ابحثي باسم الطالبة..."
                class="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-pink-500"
              />
            </div>
          </div>

          <div id="teacher-students-table-wrap"></div>
        </div>

        <!-- دليل التوثيق الإشرافي للوحدات والفصول -->
        <div class="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 space-y-3">
          <h3 class="text-base font-black text-slate-800">📚 بيان الوحدات والفصول والدروس ومستويات الخطط الإثرائية (للاطلاع الإشرافي)</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-right text-xs sm:text-sm border-collapse">
              <thead>
                <tr class="bg-slate-100 text-slate-700">
                  <th class="p-3 rounded-tr-xl">المحطة الإثرائية</th>
                  <th class="p-3">الوحدة والفصل</th>
                  <th class="p-3">الدروس والصفحات</th>
                  <th class="p-3 rounded-tl-xl">مستوى المهارة الإثرائية المستهدف</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${window.ENRICHMENT_ISLANDS.map(
                  (isl) => `
                  <tr>
                    <td class="p-3 font-extrabold text-slate-800">${isl.emoji} ${isl.title}</td>
                    <td class="p-3 font-semibold text-slate-700">${isl.unitTitle}<br><span class="text-pink-600">${isl.chapterTitle}</span></td>
                    <td class="p-3 text-slate-600">${isl.lessonsTitle} <span class="font-bold text-emerald-700">(${isl.pageRange})</span></td>
                    <td class="p-3 text-slate-600">${isl.enrichmentLevel}</td>
                  </tr>
                `
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    this.renderTableOnly();
  },

  renderTableOnly() {
    const wrap = document.getElementById("teacher-students-table-wrap");
    if (!wrap) return;

    const stats = window.DataStore.getSummaryStats(this.selectedClass);
    const qNorm = window.normalizeArabicText(this.searchQuery);
    const list = stats.students.filter(
      (s) => !qNorm || window.normalizeArabicText(s.displayName).includes(qNorm)
    );

    if (list.length === 0) {
      wrap.innerHTML = `
        <div class="text-center py-12 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300 space-y-2">
          <div class="text-4xl">🌷</div>
          <div class="text-base font-bold text-slate-700">لا توجد سجلات طالبات مطابقة حالياً</div>
          <p class="text-xs text-slate-500">بمجرد دخول الطالبات عبر الرابط وكتابة أسمائهن ستظهر تقاريرهن وشهاداتهن هنا تلقائياً.</p>
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      <div class="overflow-x-auto">
        <table class="w-full text-right text-xs sm:text-sm border-collapse">
          <thead>
            <tr class="bg-pink-50 text-pink-950 font-extrabold">
              <th class="p-3 rounded-tr-xl">#</th>
              <th class="p-3">اسم الطالبة</th>
              <th class="p-3">الفصل</th>
              <th class="p-3">الألعاب المنجزة (من ١٥)</th>
              <th class="p-3">الشهادات الصادرة</th>
              <th class="p-3">الفصول المنجزة والأوسمة</th>
              <th class="p-3">الدور المساند في الفصل</th>
              <th class="p-3 rounded-tl-xl">إجراءات الشهادة</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${list
              .map((stu, idx) => {
                const gamesCount = Object.keys(stu.completedGames || {}).length;
                const certsCount = Object.keys(stu.completedIslands || {}).length;
                const pct = Math.min(100, Math.round((gamesCount / 15) * 100));
                const avatar =
                  window.STUDENT_AVATARS.find((a) => a.id === stu.avatarId) || window.STUDENT_AVATARS[0];
                const completedList = window.ENRICHMENT_ISLANDS.filter(
                  (isl) => stu.completedIslands && stu.completedIslands[isl.id]
                );
                const roles = completedList
                  .map((isl) => stu.completedIslands[isl.id]?.peerRole)
                  .filter(Boolean);
                const latestIsland = completedList[completedList.length - 1];

                return `
                  <tr class="hover:bg-slate-50/80 transition">
                    <td class="p-3 font-bold text-slate-500">${idx + 1}</td>
                    <td class="p-3">
                      <div class="flex items-center gap-2.5">
                        <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-pink-300">${avatar.svg}</div>
                        <div>
                          <div class="font-extrabold text-slate-800">${this.escapeHtml(stu.displayName)}</div>
                          <div class="text-[11px] text-amber-600 font-bold">⭐ ${stu.stars || 0} نجمة</div>
                        </div>
                      </div>
                    </td>
                    <td class="p-3">
                      <span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-purple-100 text-purple-800">${this.escapeHtml(stu.className)}</span>
                    </td>
                    <td class="p-3">
                      <div class="font-extrabold text-slate-800">${gamesCount} / ١٥ لعبة (${pct}%)</div>
                      <div class="w-28 h-2 bg-slate-200 rounded-full overflow-hidden mt-1">
                        <div class="h-full bg-gradient-to-r from-pink-500 to-emerald-500 rounded-full" style="width:${pct}%"></div>
                      </div>
                    </td>
                    <td class="p-3">
                      ${
                        certsCount > 0
                          ? `<span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">🎓 ${certsCount} شهادة صادرة</span>`
                          : `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700">قيد الإنجاز</span>`
                      }
                    </td>
                    <td class="p-3">
                      <div class="flex flex-wrap gap-1">
                        ${
                          completedList.length > 0
                            ? completedList
                                .map(
                                  (isl) =>
                                    `<span title="${isl.chapterTitle}" class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-200">${isl.badgeEmoji} ف${isl.number}</span>`
                                )
                                .join("")
                            : `<span class="text-xs text-slate-400">لم تكتمل جزيرة بعد</span>`
                        }
                      </div>
                    </td>
                    <td class="p-3 text-xs text-slate-600 max-w-[200px]">
                      ${roles.length > 0 ? this.escapeHtml(roles[roles.length - 1]) : "—"}
                    </td>
                    <td class="p-3">
                      <div class="flex items-center gap-1.5">
                        ${
                          latestIsland
                            ? `<button onclick="App.previewStudentCertByKey('${this.escapeJs(stu.key)}', '${certsCount >= 5 ? "MASTER" : latestIsland.id}')" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 transition">🎓 الشهادة</button>`
                            : ""
                        }
                        <button onclick="TeacherDashboard.openEditStudentModal('${this.escapeJs(stu.key)}')" title="تعديل بيانات الطالبة" class="px-2 py-1.5 rounded-xl text-xs text-sky-700 hover:bg-sky-50 transition">✏️</button>
                        <button onclick="TeacherDashboard.confirmDelete('${this.escapeJs(stu.key)}', '${this.escapeJs(stu.displayName)}')" title="حذف الطالبة" class="px-2 py-1.5 rounded-xl text-xs text-rose-600 hover:bg-rose-50 transition">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  confirmDelete(key, name) {
    if (confirm(`هل أنتِ متأكدة من حذف سجل الطالبة (${name})؟`)) {
      window.DataStore.deleteStudent(key);
      this.render();
    }
  },

  // إضافة أو تعديل طالبة يدوياً من لوحة المعلمة
  openAddStudentModal() {
    this.populateStudentModal(null);
  },

  openEditStudentModal(key) {
    const stu = window.DataStore.records[key];
    if (!stu) return;
    this.populateStudentModal(stu);
  },

  populateStudentModal(stu) {
    const modal = document.getElementById("teacher-add-student-modal");
    if (!modal) return;
    modal.classList.remove("hidden");

    document.getElementById("add-modal-title").textContent = stu
      ? `✏️ تعديل بيانات الطالبة: ${stu.displayName}`
      : "➕ إضافة طالبة جديدة لقائمة الخطط الإثرائية";
    document.getElementById("edit-student-original-key").value = stu ? stu.key : "";
    document.getElementById("modal-student-name").value = stu ? stu.displayName : "";
    document.getElementById("modal-student-class").value = stu ? stu.className : "ثاني ١";

    const islandsBox = document.getElementById("modal-student-islands");
    islandsBox.innerHTML = window.ENRICHMENT_ISLANDS.map((isl) => {
      const checked = Boolean(stu && stu.completedIslands && stu.completedIslands[isl.id]);
      return `
        <label class="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200 cursor-pointer">
          <input type="checkbox" name="modalIslandCheck" value="${isl.id}" ${checked ? "checked" : ""} class="accent-emerald-600 w-4 h-4" />
          <span>${isl.emoji} الفصل ${isl.number}: ${isl.title}</span>
        </label>
      `;
    }).join("");
  },

  closeStudentModal() {
    const modal = document.getElementById("teacher-add-student-modal");
    if (modal) modal.classList.add("hidden");
  },

  saveStudentFromModal() {
    const originalKey = document.getElementById("edit-student-original-key").value || null;
    const displayName = (document.getElementById("modal-student-name").value || "").trim();
    const className = document.getElementById("modal-student-class").value || "ثاني ١";
    if (displayName.length < 2) {
      alert("لطفاً اكتبي اسم الطالبة أولاً 🌸");
      return;
    }
    const checkedIslands = Array.from(document.querySelectorAll("input[name='modalIslandCheck']:checked")).map(
      (el) => el.value
    );
    window.DataStore.upsertStudentByTeacher({
      originalKey,
      displayName,
      className,
      completedIslandIds: checkedIslands
    });
    window.SoundFX.correct();
    this.closeStudentModal();
    this.render();
  },

  // حساب وبناء قسم التحليل الإحصائي والرسوم البيانية التفاعلية
  computeAnalytics(stats) {
    const n = stats.studentsCount;
    const avgGamesPct = n > 0 ? Math.round((stats.totalGames / (n * 15)) * 100) : 0;
    const avgCertsPerStudent = n > 0 ? (stats.totalCerts / n).toFixed(1) : "0.0";
    const certifiedStudentsCount = stats.students.filter(
      (s) => Object.keys(s.completedIslands || {}).length > 0
    ).length;
    const certifiedPct = n > 0 ? Math.round((certifiedStudentsCount / n) * 100) : 0;

    // إتقان كل فصل علمي (١ إلى ٥)
    const chapterStats = window.ENRICHMENT_ISLANDS.map((isl) => {
      const completedCount = stats.students.filter(
        (s) => s.completedIslands && s.completedIslands[isl.id]
      ).length;
      const pct = n > 0 ? Math.round((completedCount / n) * 100) : 0;
      return { island: isl, completedCount, pct };
    });

    // توزيع مستويات التميز
    const tiers = {
      crown: stats.students.filter((s) => Object.keys(s.completedIslands || {}).length >= 5).length,
      advanced: stats.students.filter((s) => {
        const c = Object.keys(s.completedIslands || {}).length;
        return c >= 3 && c <= 4;
      }).length,
      achiever: stats.students.filter((s) => {
        const c = Object.keys(s.completedIslands || {}).length;
        return c >= 1 && c <= 2;
      }).length,
      starter: stats.students.filter((s) => Object.keys(s.completedIslands || {}).length === 0).length
    };

    return { n, avgGamesPct, avgCertsPerStudent, certifiedStudentsCount, certifiedPct, chapterStats, tiers };
  },

  renderStatisticalAnalyticsSection(stats, allStats) {
    const an = this.computeAnalytics(stats);
    const maxClsStars = Math.max(
      10,
      ...window.SCHOOL_CONFIG.classes.map((c) => allStats.classBreakdown[c]?.stars || 0)
    );

    return `
      <div class="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border-2 border-purple-200 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 class="text-base sm:text-lg font-black text-slate-800 flex items-center gap-2">
              <span>📊</span><span>التحليل الإحصائي والبياني لمؤشرات الإنجاز الإثرائي</span>
            </h3>
            <p class="text-xs text-slate-500 font-semibold">تحليل تلقائي لمستوى إتقان الفصول الخمسة وتوزيع التميز بين الفصول الدراسية</p>
          </div>
          <div class="flex items-center gap-2 text-xs font-extrabold">
            <span class="px-3 py-1 rounded-full bg-purple-100 text-purple-800">متوسط إتمام الألعاب: ${an.avgGamesPct}%</span>
            <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">نسبة الحاصلات على شهادات: ${an.certifiedPct}%</span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- ١. الرسم البياني لإتقان الفصول العلمية الخمسة -->
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="text-xs sm:text-sm font-black text-slate-800">📈 نسبة إنجاز الطالبات حسب الفصول العلمية الخمسة:</div>
            <div class="space-y-2.5">
              ${an.chapterStats
                .map(
                  (cs) => `
                  <div>
                    <div class="flex items-center justify-between text-xs font-bold mb-1">
                      <span class="text-slate-700">${cs.island.emoji} ف${cs.island.number}: ${cs.island.title}</span>
                      <span class="text-slate-900 font-black">${cs.completedCount} طالبة (${cs.pct}%)</span>
                    </div>
                    <div class="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                      <div class="h-full bg-gradient-to-r ${cs.island.theme.gradient} rounded-full transition-all duration-500" style="width:${cs.pct}%"></div>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <!-- ٢. توزيع مستويات التميز + مقارنة الفصول البيانية -->
          <div class="space-y-4">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div class="text-xs sm:text-sm font-black text-slate-800">🏅 توزيع مستويات الإنجاز للطالبات:</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div class="p-2.5 rounded-xl bg-amber-100/80 border border-amber-300">
                  <div class="text-lg font-black text-amber-900">${an.tiers.crown}</div>
                  <div class="text-[11px] font-extrabold text-amber-800">👑 التاج الذهبي (٥ فصول)</div>
                </div>
                <div class="p-2.5 rounded-xl bg-purple-100/80 border border-purple-300">
                  <div class="text-lg font-black text-purple-900">${an.tiers.advanced}</div>
                  <div class="text-[11px] font-extrabold text-purple-800">🌟 متقدمة (٣-٤ فصول)</div>
                </div>
                <div class="p-2.5 rounded-xl bg-emerald-100/80 border border-emerald-300">
                  <div class="text-lg font-black text-emerald-900">${an.tiers.achiever}</div>
                  <div class="text-[11px] font-extrabold text-emerald-800">🌸 منجزة (١-٢ فصل)</div>
                </div>
                <div class="p-2.5 rounded-xl bg-sky-100/80 border border-sky-300">
                  <div class="text-lg font-black text-sky-900">${an.tiers.starter}</div>
                  <div class="text-[11px] font-extrabold text-sky-800">🌱 قيد الانطلاق</div>
                </div>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div class="text-xs sm:text-sm font-black text-slate-800">🏫 مؤشر التفاعل المقارن بين الفصول الدراسية:</div>
              <div class="space-y-2">
                ${window.SCHOOL_CONFIG.classes
                  .map((cls, idx) => {
                    const cb = allStats.classBreakdown[cls] || { students: 0, stars: 0, certs: 0, games: 0 };
                    const wPct = Math.round((cb.stars / maxClsStars) * 100);
                    const barColors = ["bg-pink-500", "bg-purple-500", "bg-emerald-500"];
                    const avgG = cb.students > 0 ? (cb.games / cb.students).toFixed(1) : "0";
                    return `
                      <div>
                        <div class="flex items-center justify-between text-xs font-bold mb-1">
                          <span>${cls} (${cb.students} طالبة • متوسط ${avgG} لعبة/طالبة)</span>
                          <span class="font-black text-amber-700">⭐ ${cb.stars} • 🎓 ${cb.certs}</span>
                        </div>
                        <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                          <div class="h-full ${barColors[idx]} rounded-full" style="width:${wPct}%"></div>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderStudentNotesWall(students) {
    const withNotes = (students || []).filter((s) => s.teacherNote);
    if (withNotes.length === 0) return "";
    return `
      <div class="bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 rounded-3xl p-5 sm:p-6 border-2 border-pink-200 shadow-sm space-y-3">
        <h3 class="text-base sm:text-lg font-black text-pink-900 flex items-center gap-2">
          <span>💌</span><span>كلمات الشكر والمحبة من طالباتكِ المتوجات بالخمسة فصول (${withNotes.length})</span>
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${withNotes
            .map(
              (s) => `
              <div class="p-3.5 rounded-2xl bg-white border border-pink-200 shadow-sm space-y-1">
                <div class="flex items-center justify-between text-xs font-extrabold">
                  <span class="text-slate-800">👑 ${this.escapeHtml(s.displayName)}</span>
                  <span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">${this.escapeHtml(s.className)}</span>
                </div>
                <p class="text-xs sm:text-sm font-bold text-pink-800 leading-relaxed pt-1">«${this.escapeHtml(s.teacherNote)}»</p>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  },

  getSyncStatusBadge() {
    if (!window.DataStore.syncUrl) {
      return `<span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">💾 وضع الحفظ المحلي (اضغطي زر المزامنة لتفعيل رابط الواتساب الجماعي)</span>`;
    }
    if (window.DataStore.syncStatus === "synced") {
      return `<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800">☁️ المزامنة السحابية متصلة ومفعّلة</span>`;
    }
    if (window.DataStore.syncStatus === "syncing") {
      return `<span class="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800">⏳ جاري المزامنة...</span>`;
    }
    return `<span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">⚠️ تعذر الاتصال بالرابط السحابي</span>`;
  },

  openCloudModal() {
    const modal = document.getElementById("cloud-sync-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    const syncInp = document.getElementById("cloud-sync-url-input");
    const pinInp = document.getElementById("cloud-teacher-pin-input");
    const shareInp = document.getElementById("whatsapp-share-link-box");
    if (syncInp) syncInp.value = window.DataStore.syncUrl || "";
    if (pinInp) pinInp.value = window.DataStore.getTeacherPin();
    if (shareInp) shareInp.value = window.DataStore.getShareableStudentLink();
    const codeBox = document.getElementById("apps-script-code-box");
    if (codeBox) codeBox.value = this.GOOGLE_APPS_SCRIPT_CODE;
  },

  closeCloudModal() {
    const modal = document.getElementById("cloud-sync-modal");
    if (modal) modal.classList.add("hidden");
  },

  saveCloudSettings() {
    const syncInp = document.getElementById("cloud-sync-url-input");
    const pinInp = document.getElementById("cloud-teacher-pin-input");
    window.DataStore.saveTeacherSettings({
      syncUrl: syncInp ? syncInp.value : "",
      pin: pinInp ? pinInp.value : "2030"
    });
    const shareInp = document.getElementById("whatsapp-share-link-box");
    if (shareInp) shareInp.value = window.DataStore.getShareableStudentLink();
    window.SoundFX.correct();
    this.render();
    alert("تم حفظ الإعدادات وتحديث رابط دعوة الطالبات بنجاح! 🌸");
  },

  copyAppsScript() {
    navigator.clipboard.writeText(this.GOOGLE_APPS_SCRIPT_CODE).then(() => {
      alert("تم نسخ كود Google Sheets بنجاح! الصقيه في ملف جدول بيانات قوقل الخاص بكِ.");
    });
  },

  copyWhatsAppInvitation() {
    const link = window.DataStore.getShareableStudentLink();
    const msg =
      `🌟 *دعوة لعالماتنا الصغيرات المتفوقات في الصف الثاني الابتدائي* 🌟\n` +
      `🏫 *${window.SCHOOL_CONFIG.schoolName}*\n\n` +
      `صغيرتي المبدعة، تدعوكِ معلمتكِ *${window.SCHOOL_CONFIG.teacherName}* للدخول إلى منصة *«${window.SCHOOL_CONFIG.platformTitle}»* لمادة العلوم 🔬🦋🌍\n\n` +
      `✨ اكتبي اسمكِ واختاري فصلكِ (ثاني ١ / ثاني ٢ / ثاني ٣)، والعبي في الجزر العلمية الخمس لتحصلي فوراً على *شهادة شكر وتفوق* باسمكِ ويضيء اسمكِ في لوحة الشرف!\n\n` +
      `🔗 *رابط الدخول للمنصة:*\n${link}`;
    navigator.clipboard.writeText(msg).then(() => {
      window.SoundFX.correct();
      alert("تم نسخ رسالة الدعوة الجاهزة للواتساب! يمكنكِ لصقها وإرسالها لطالباتكِ الآن 💬🌸");
    });
  },

  // تصدير ملف Excel CSV يدعم العربية ١٠٠٪ (UTF-8 BOM)
  exportCSV() {
    const stats = window.DataStore.getSummaryStats(this.selectedClass);
    const headers = [
      "م",
      "اسم الطالبة",
      "الفصل",
      "عدد الألعاب المنجزة (من 15)",
      "عدد الشهادات الصادرة",
      "مجموع النجوم",
      "الفصول المنجزة",
      "الإجراء الإثرائي والدور المساند",
      "التحفيز والتكريم",
      "تاريخ آخر نشاط"
    ];

    const rows = stats.students.map((s, i) => {
      const gCount = Object.keys(s.completedGames || {}).length;
      const cCount = Object.keys(s.completedIslands || {}).length;
      const chapters = window.ENRICHMENT_ISLANDS.filter((isl) => s.completedIslands?.[isl.id])
        .map((isl) => `ف${isl.number}: ${isl.title}`)
        .join(" | ");
      const roles = Object.values(s.completedIslands || {})
        .map((x) => x.peerRole)
        .filter(Boolean)
        .join(" | ");
      const reward =
        cCount > 0
          ? `شهادة شكر (${cCount}) + لوحة شرف نجمات مختبر الإبداع + تشجيع معنوي`
          : "تشجيع معنوي + لوحة المتابعة";
      const lastDate = s.lastActiveAt ? new Date(s.lastActiveAt).toLocaleDateString("ar-SA") : "";
      return [
        i + 1,
        s.displayName,
        s.className,
        gCount,
        cCount,
        s.stars || 0,
        chapters || "قيد الإنجاز",
        roles || "أوراق عمل وألعاب إثرائية تفاعلية",
        reward,
        lastDate
      ];
    });

    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `تقرير_الخطط_الإثرائية_علوم_ثاني_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  },

  // 1. طباعة التقرير المتكامل الشامل
  printFullReport() {
    const stats = window.DataStore.getSummaryStats(this.selectedClass);
    const filterTitle = this.selectedClass === "ALL" ? "جميع الفصول (ثاني ١، ثاني ٢، ثاني ٣)" : this.selectedClass;
    const today = new Date().toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>التقرير المتكامل للخطط الإثرائية - ${window.SCHOOL_CONFIG.schoolName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Tajawal', Arial, sans-serif; margin: 24px; color: #1e293b; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0f766e; padding-bottom: 14px; margin-bottom: 18px; }
    .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 18px; }
    .box { border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 10px; text-align: center; background: #f8fafc; }
    .box .num { font-size: 22px; font-weight: 800; color: #be185d; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px; }
    th, td { border: 1px solid #94a3b8; padding: 8px 10px; text-align: right; }
    th { background: #e0f2fe; color: #0c4a6e; font-weight: 800; }
    tr:nth-child(even) { background: #f8fafc; }
    .sigs { display: flex; justify-content: space-around; margin-top: 36px; text-align: center; font-weight: 700; }
    @media print { button { display: none; } body { margin: 10px; } }
  </style>
</head>
<body>
  <div style="text-align:left; margin-bottom:10px;">
    <button onclick="window.print()" style="padding:8px 18px; font-family:inherit; font-weight:bold; background:#0f766e; color:#fff; border:none; border-radius:8px; cursor:pointer;">🖨️ طباعة / حفظ PDF</button>
  </div>
  <div class="header">
    <div>
      <div style="font-weight:800; color:#065f46;">المملكة العربية السعودية — وزارة التعليم</div>
      <div style="font-size:18px; font-weight:800; margin-top:4px;">${window.SCHOOL_CONFIG.schoolName}</div>
      <div style="font-size:13px; color:#475569;">المادة: العلوم — الصف الثاني الابتدائي (الفصل الدراسي الأول ١٤٤٨هـ)</div>
    </div>
    <div style="text-align:center;">
      <div style="font-size:20px; font-weight:800; color:#be185d;">التقرير المتكامل لمنصة «${window.SCHOOL_CONFIG.platformTitle}»</div>
      <div style="font-size:13px; font-weight:700; color:#0369a1;">الخطط الإثرائية للطالبات المتفوقات (ص ١ إلى ص ١٣٥ — الفصول ١ إلى ٥)</div>
      <div style="font-size:12px; color:#64748b;">النطاق: ${filterTitle} • تاريخ التقرير: ${today}</div>
    </div>
  </div>

  <div class="summary">
    <div class="box"><div class="num">${stats.studentsCount}</div><div>إجمالي الطالبات المشاركات</div></div>
    <div class="box"><div class="num">${stats.totalGames}</div><div>إجمالي الألعاب الإثرائية المنجزة</div></div>
    <div class="box"><div class="num">${stats.totalCerts}</div><div>إجمالي شهادات الشكر الصادرة</div></div>
    <div class="box"><div class="num">${stats.fullCrownCount}</div><div>مكتملات الفصول الخمسة</div></div>
  </div>

  <table>
    <thead>
      <tr>
        <th>م</th>
        <th>اسم الطالبة</th>
        <th>الفصل</th>
        <th>عدد الألعاب المنجزة</th>
        <th>عدد الشهادات الصادرة</th>
        <th>الفصول والوحدات المنجزة</th>
        <th>مجموع النجوم</th>
      </tr>
    </thead>
    <tbody>
      ${stats.students
        .map((s, idx) => {
          const gCount = Object.keys(s.completedGames || {}).length;
          const cCount = Object.keys(s.completedIslands || {}).length;
          const chs = window.ENRICHMENT_ISLANDS.filter((isl) => s.completedIslands?.[isl.id])
            .map((isl) => `الفصل ${isl.number} (${isl.title})`)
            .join(" ، ");
          return `<tr>
            <td>${idx + 1}</td>
            <td><strong>${this.escapeHtml(s.displayName)}</strong></td>
            <td>${this.escapeHtml(s.className)}</td>
            <td>${gCount} من ١٥</td>
            <td>${cCount > 0 ? cCount + " شهادة شكر" : "قيد الإنجاز"}</td>
            <td>${chs || "بدأت التدريب الإثرائي"}</td>
            <td>⭐ ${s.stars || 0}</td>
          </tr>`;
        })
        .join("")}
    </tbody>
  </table>

  <div class="sigs">
    <div>معلمة مادة العلوم<br><br><span style="font-size:16px; color:#be185d;">${window.SCHOOL_CONFIG.teacherName}</span></div>
    <div>مديرة المدرسة<br><br><span style="font-size:16px; color:#065f46;">${window.SCHOOL_CONFIG.principalName}</span></div>
  </div>
</body>
</html>`;

    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  },

  // 2. طباعة سجل استمارة الخطة الإثرائية الوزارية (مطابقة لبنود صورة وزارة التعليم المرفقة)
  printMinistryForm() {
    const stats = window.DataStore.getSummaryStats(this.selectedClass);
    const today = new Date().toLocaleDateString("ar-SA", { year: "numeric", month: "long", day: "numeric" });

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>استمارة الخطط الإثرائية الوزارية - ${window.SCHOOL_CONFIG.schoolName}</title>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Tajawal', Arial, sans-serif; margin: 20px; color: #111827; }
    .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #15803d; padding-bottom: 12px; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    th, td { border: 1.8px solid #1e293b; padding: 8px 10px; vertical-align: top; }
    .th-amber { background: #fef3c7; font-weight: 800; text-align: center; }
    .th-green { background: #dcfce7; font-weight: 800; text-align: center; }
    .th-blue { background: #e0f2fe; font-weight: 800; text-align: center; }
    ul { margin: 0; padding-right: 18px; }
    .sigs { display: flex; justify-content: space-around; margin-top: 30px; text-align: center; font-weight: 800; }
    @media print { button { display: none; } }
  </style>
</head>
<body>
  <div style="text-align:left; margin-bottom:10px;">
    <button onclick="window.print()" style="padding:8px 18px; font-family:inherit; font-weight:bold; background:#15803d; color:#fff; border:none; border-radius:8px; cursor:pointer;">🖨️ طباعة الاستمارة الوزارية</button>
  </div>
  <div class="top">
    <div>
      <div style="font-weight:800; color:#15803d;">وزارة التعليم — المملكة العربية السعودية</div>
      <div style="font-size:17px; font-weight:800;">${window.SCHOOL_CONFIG.schoolName}</div>
    </div>
    <div style="text-align:center;">
      <div style="font-size:19px; font-weight:800;">سجل متابعة الخطط الإثرائية للطالبات المتفوقات</div>
      <div style="font-size:13px; font-weight:700;">المادة: العلوم • الصف الثاني الابتدائي (ف١ — الوحدات ١ إلى ٣ / الفصول ١ إلى ٥)</div>
    </div>
    <div style="font-size:12.5px; font-weight:700;">التاريخ: ${today}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th class="th-amber">م</th>
        <th class="th-amber">اسم الطالبة المتفوقة والفصل</th>
        <th class="th-amber">نطاق الخطة الإثرائية المنجزة (الوحدة / الفصل / المهارة)</th>
        <th class="th-green">الإجراءات التحفيزية والتشجيعية</th>
        <th class="th-blue">إجراءات متابعة التحسن وأساليب التحفيز</th>
      </tr>
    </thead>
    <tbody>
      ${stats.students
        .map((s, idx) => {
          const cCount = Object.keys(s.completedIslands || {}).length;
          const gCount = Object.keys(s.completedGames || {}).length;
          const completedIsls = window.ENRICHMENT_ISLANDS.filter((isl) => s.completedIslands?.[isl.id]);
          const scopeText =
            completedIsls.length > 0
              ? completedIsls.map((isl) => `• ${isl.unitTitle} - ${isl.chapterTitle} (${isl.pageRange})`).join("<br>")
              : "• أنشطة استقصائية وتدريبات إثرائية في الفصول (١ - ٥)";
          const peerRole =
            completedIsls.length > 0
              ? s.completedIslands[completedIsls[completedIsls.length - 1].id]?.peerRole
              : "إشراك في المسابقات العلمية التفاعلية";

          return `<tr>
            <td style="text-align:center; font-weight:800;">${idx + 1}</td>
            <td><strong>${this.escapeHtml(s.displayName)}</strong><br><span style="color:#0369a1; font-weight:700;">${this.escapeHtml(s.className)}</span></td>
            <td>${scopeText}<br><span style="color:#6d28d9; font-weight:700;">أنجزت (${gCount}) نشاطاً إثرائياً لمهارات التفكير العليا</span></td>
            <td>
              <ul>
                <li>${cCount > 0 ? "☑" : "☐"} التكريم بشهادة شكر وتفوق (${cCount} شهادة صادرة).</li>
                <li>☑ التشجيع المعنوي الفوري والأوسمة الرقمية (⭐ ${s.stars || 0}).</li>
                <li>☑ عرض الاسم في لوحة الشرف «${window.SCHOOL_CONFIG.platformTitle}».</li>
                <li>☑ التكريم في الفصل ومجلس التعليم.</li>
              </ul>
            </td>
            <td>
              <ul>
                <li>☑ أوراق عمل وأنشطة إثرائية إضافية عبر المنصة التفاعلية.</li>
                <li>☑ تدريس أقران وإسناد دور إعانة المعلم: (${this.escapeHtml(peerRole)}).</li>
                <li>☑ إشراكها في المسابقات العلمية التنافسية بين الفصول الثلاثة.</li>
              </ul>
            </td>
          </tr>`;
        })
        .join("")}
    </tbody>
  </table>

  <div class="sigs">
    <div>إعداد معلمة المادة: ${window.SCHOOL_CONFIG.teacherName}</div>
    <div>اعتماد مديرة المدرسة: ${window.SCHOOL_CONFIG.principalName}</div>
  </div>
</body>
</html>`;

    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
    }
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
