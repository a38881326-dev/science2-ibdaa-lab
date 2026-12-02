// نظام إدارة بيانات الطالبات المتفوقات + التسامح الإملائي للأسماء العربية + المزامنة السحابية الفورية لرابط الواتساب

(function () {
  const STORAGE_KEY = "science2_enrichment_v1_records";
  const CURRENT_USER_KEY = "science2_enrichment_v1_current_student";
  const TEACHER_SETTINGS_KEY = "science2_enrichment_v1_teacher_settings";

  // تطبيع ذكي للاسم العربي لمراعاة كتابة طالبات الصف الثاني (الهمزات، التاء المربوطة والهاء، الياء والألف المقصورة، المسافات)
  function normalizeArabicText(str) {
    if (!str) return "";
    return String(str)
      .trim()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // إزالة التشكيل والتطويل
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function cleanDisplayName(str) {
    return String(str || "")
      .trim()
      .replace(/\s+/g, " ");
  }

  function makeStudentKey(className, studentName) {
    return `${normalizeArabicText(className)}::${normalizeArabicText(studentName)}`;
  }

  // قراءة رابط المزامنة السحابية من عنوان الصفحة (?s=...) أو من إعدادات المعلمة
  function getSyncUrlFromQuery() {
    try {
      const params = new URLSearchParams(window.location.search);
      const s = params.get("s");
      if (s) {
        const decoded = atob(decodeURIComponent(s));
        if (decoded.startsWith("https://")) return decoded;
      }
    } catch (_) {}
    return "";
  }

  const DataStore = {
    records: {},
    currentStudentKey: null,
    syncUrl: "",
    syncStatus: "local", // local | syncing | synced | error
    listeners: [],

    init() {
      // تحميل الإعدادات المحلية
      try {
        const savedSettings = JSON.parse(localStorage.getItem(TEACHER_SETTINGS_KEY) || "{}");
        const querySync = getSyncUrlFromQuery();
        this.syncUrl = querySync || savedSettings.syncUrl || "";
        if (querySync && querySync !== savedSettings.syncUrl) {
          savedSettings.syncUrl = querySync;
          localStorage.setItem(TEACHER_SETTINGS_KEY, JSON.stringify(savedSettings));
        }
      } catch (_) {}

      // تحميل سجلات الطالبات
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        this.records = raw ? JSON.parse(raw) : {};
      } catch (_) {
        this.records = {};
      }

      try {
        this.currentStudentKey = localStorage.getItem(CURRENT_USER_KEY) || null;
      } catch (_) {}

      // استماع للتحديثات عبر التبويبات المفتوحة في نفس الجهاز
      window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY && e.newValue) {
          try {
            this.records = JSON.parse(e.newValue);
            this.notify();
          } catch (_) {}
        }
      });

      if (this.syncUrl) {
        this.pullFromCloud();
      }
    },

    subscribe(fn) {
      this.listeners.push(fn);
    },

    notify() {
      this.listeners.forEach((fn) => {
        try { fn(); } catch (_) {}
      });
    },

    saveLocal() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.records));
      } catch (_) {}
      this.notify();
    },

    getTeacherPin() {
      try {
        const s = JSON.parse(localStorage.getItem(TEACHER_SETTINGS_KEY) || "{}");
        return s.pin || window.SCHOOL_CONFIG.defaultTeacherPin;
      } catch (_) {
        return window.SCHOOL_CONFIG.defaultTeacherPin;
      }
    },

    saveTeacherSettings({ pin, syncUrl }) {
      try {
        const current = JSON.parse(localStorage.getItem(TEACHER_SETTINGS_KEY) || "{}");
        if (pin) current.pin = String(pin).trim();
        if (syncUrl !== undefined) {
          current.syncUrl = String(syncUrl).trim();
          this.syncUrl = current.syncUrl;
        }
        localStorage.setItem(TEACHER_SETTINGS_KEY, JSON.stringify(current));
      } catch (_) {}
      if (this.syncUrl) this.pullFromCloud();
      this.notify();
    },

    getShareableStudentLink() {
      const base = window.location.origin + window.location.pathname;
      if (!this.syncUrl) return base;
      try {
        const encoded = encodeURIComponent(btoa(this.syncUrl));
        return `${base}?s=${encoded}`;
      } catch (_) {
        return base;
      }
    },

    // تسجيل أو استعادة حساب الطالبة بمرونة إملائية كاملة
    loginOrRegisterStudent(rawName, className, avatarId) {
      const displayName = cleanDisplayName(rawName);
      const key = makeStudentKey(className, displayName);
      const now = new Date().toISOString();

      if (!this.records[key]) {
        this.records[key] = {
          key,
          displayName,
          className,
          avatarId: avatarId || "noura",
          completedGames: {},     // { "g1-1": timestamp }
          completedIslands: {},   // { "island-1": { completedAt, certificateId, peerRole, badgeTitle } }
          stars: 0,
          visitsCount: 1,
          firstVisitAt: now,
          lastActiveAt: now
        };
      } else {
        const rec = this.records[key];
        rec.visitsCount = (rec.visitsCount || 1) + 1;
        rec.lastActiveAt = now;
        if (avatarId) rec.avatarId = avatarId;
      }

      this.currentStudentKey = key;
      try {
        localStorage.setItem(CURRENT_USER_KEY, key);
      } catch (_) {}

      this.saveLocal();
      this.pushStudentToCloud(this.records[key]);
      return this.records[key];
    },

    logoutStudent() {
      this.currentStudentKey = null;
      try {
        localStorage.removeItem(CURRENT_USER_KEY);
      } catch (_) {}
      this.notify();
    },

    getCurrentStudent() {
      if (!this.currentStudentKey) return null;
      return this.records[this.currentStudentKey] || null;
    },

    recordGameCompleted(islandId, gameId) {
      const stu = this.getCurrentStudent();
      if (!stu) return null;
      const now = new Date().toISOString();
      if (!stu.completedGames[gameId]) {
        stu.completedGames[gameId] = now;
        stu.stars = (stu.stars || 0) + 10;
      }
      stu.lastActiveAt = now;
      this.saveLocal();
      this.pushStudentToCloud(stu);
      return stu;
    },

    recordIslandCompleted(island, peerRoleText) {
      const stu = this.getCurrentStudent();
      if (!stu) return null;
      const now = new Date().toISOString();

      // التأكد من احتساب الألعاب الثلاث للجزيرة
      island.games.forEach((g) => {
        if (!stu.completedGames[g.id]) {
          stu.completedGames[g.id] = now;
          stu.stars = (stu.stars || 0) + 10;
        }
      });

      if (!stu.completedIslands[island.id]) {
        stu.stars = (stu.stars || 0) + 20; // مكافأة إتمام الجزيرة وإصدار الشهادة
        const certCode = "CERT-" + island.number + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
        stu.completedIslands[island.id] = {
          completedAt: now,
          certificateId: certCode,
          badgeTitle: island.badgeTitle,
          badgeEmoji: island.badgeEmoji,
          chapterTitle: island.chapterTitle,
          unitTitle: island.unitTitle,
          peerRole: peerRoleText || island.peerRoles[0]
        };
      } else if (peerRoleText) {
        stu.completedIslands[island.id].peerRole = peerRoleText;
      }

      stu.lastActiveAt = now;
      this.saveLocal();
      this.pushStudentToCloud(stu);
      return stu;
    },

    saveTeacherNote(noteText) {
      const stu = this.getCurrentStudent();
      if (!stu) return null;
      stu.teacherNote = String(noteText || "").trim();
      stu.teacherNoteAt = new Date().toISOString();
      stu.lastActiveAt = stu.teacherNoteAt;
      this.saveLocal();
      this.pushStudentToCloud(stu);
      return stu;
    },

    getAllStudentsSorted() {
      return Object.values(this.records).sort((a, b) => {
        const certsDiff = Object.keys(b.completedIslands || {}).length - Object.keys(a.completedIslands || {}).length;
        if (certsDiff !== 0) return certsDiff;
        const gamesDiff = Object.keys(b.completedGames || {}).length - Object.keys(a.completedGames || {}).length;
        if (gamesDiff !== 0) return gamesDiff;
        return (b.stars || 0) - (a.stars || 0);
      });
    },

    getHonorBoardStudents() {
      // تظهر الطالبة في لوحة الشرف «نجمات مختبر الإبداع» حصرياً بعد إتمام الفصول الخمسة كاملة (٥ من ٥)
      return this.getAllStudentsSorted().filter(
        (s) => Object.keys(s.completedIslands || {}).length >= window.ENRICHMENT_ISLANDS.length
      );
    },

    getSummaryStats(classFilter = "ALL") {
      const all = this.getAllStudentsSorted().filter(
        (s) => classFilter === "ALL" || s.className === classFilter
      );
      let totalGames = 0;
      let totalCerts = 0;
      let totalStars = 0;
      let fullCrownCount = 0;

      all.forEach((s) => {
        const gCount = Object.keys(s.completedGames || {}).length;
        const cCount = Object.keys(s.completedIslands || {}).length;
        totalGames += gCount;
        totalCerts += cCount;
        totalStars += s.stars || 0;
        if (cCount >= 5) fullCrownCount += 1;
      });

      const classBreakdown = {};
      window.SCHOOL_CONFIG.classes.forEach((cls) => {
        const clsStudents = Object.values(this.records).filter((s) => s.className === cls);
        classBreakdown[cls] = {
          students: clsStudents.length,
          stars: clsStudents.reduce((sum, s) => sum + (s.stars || 0), 0),
          certs: clsStudents.reduce((sum, s) => sum + Object.keys(s.completedIslands || {}).length, 0),
          games: clsStudents.reduce((sum, s) => sum + Object.keys(s.completedGames || {}).length, 0)
        };
      });

      return {
        studentsCount: all.length,
        totalGames,
        totalCerts,
        totalStars,
        fullCrownCount,
        classBreakdown,
        students: all
      };
    },

    // دمج ذكي للبيانات القادمة من السحابة مع البيانات المحلية (أعلى إنجاز يفوز دائماً دون ضياع أي تقدم)
    mergeRemoteRecords(remoteMap) {
      if (!remoteMap || typeof remoteMap !== "object") return;
      Object.entries(remoteMap).forEach(([k, rem]) => {
        if (!rem || !rem.displayName || !rem.className) return;
        const key = rem.key || makeStudentKey(rem.className, rem.displayName) || k;
        if (!this.records[key]) {
          this.records[key] = rem;
        } else {
          const loc = this.records[key];
          loc.completedGames = Object.assign({}, rem.completedGames || {}, loc.completedGames || {});
          loc.completedIslands = Object.assign({}, rem.completedIslands || {}, loc.completedIslands || {});
          loc.stars = Math.max(loc.stars || 0, rem.stars || 0);
          loc.visitsCount = Math.max(loc.visitsCount || 1, rem.visitsCount || 1);
          if (rem.teacherNote && !loc.teacherNote) {
            loc.teacherNote = rem.teacherNote;
            loc.teacherNoteAt = rem.teacherNoteAt;
          }
          if (rem.lastActiveAt && (!loc.lastActiveAt || rem.lastActiveAt > loc.lastActiveAt)) {
            loc.lastActiveAt = rem.lastActiveAt;
            if (rem.avatarId) loc.avatarId = rem.avatarId;
            if (rem.teacherNote) loc.teacherNote = rem.teacherNote;
          }
        }
      });
      this.saveLocal();
    },

    // مزامنة سحابية تدعم كلّاً من Firebase Realtime DB و Google Sheets Web App تلقائياً
    async pullFromCloud() {
      if (!this.syncUrl) return;
      this.syncStatus = "syncing";
      this.notify();
      try {
        const isFirebase = this.syncUrl.includes("firebaseio.com") || this.syncUrl.includes("firebasedatabase.app");
        const url = isFirebase
          ? `${this.syncUrl.replace(/\/$/, "")}/students.json`
          : `${this.syncUrl}${this.syncUrl.includes("?") ? "&" : "?"}action=list&t=${Date.now()}`;
        const res = await fetch(url, { method: "GET" });
        if (!res.ok) throw new Error("Cloud HTTP " + res.status);
        const data = await res.json();
        const map = data && data.records ? data.records : data;
        if (map && typeof map === "object") {
          this.mergeRemoteRecords(map);
        }
        this.syncStatus = "synced";
      } catch (_) {
        this.syncStatus = "error";
      }
      this.notify();
    },

    async pushStudentToCloud(studentRecord) {
      if (!this.syncUrl || !studentRecord) return;
      this.syncStatus = "syncing";
      this.notify();
      try {
        const isFirebase = this.syncUrl.includes("firebaseio.com") || this.syncUrl.includes("firebasedatabase.app");
        if (isFirebase) {
          const safeId = btoa(unescape(encodeURIComponent(studentRecord.key))).replace(/[+/=]/g, "_");
          const url = `${this.syncUrl.replace(/\/$/, "")}/students/${safeId}.json`;
          await fetch(url, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(studentRecord)
          });
        } else {
          // Google Apps Script Web App (text/plain يتجاوز تعقيدات CORS في المتصفحات والجوالات)
          await fetch(this.syncUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ action: "upsert", record: studentRecord })
          });
        }
        this.syncStatus = "synced";
      } catch (_) {
        this.syncStatus = "error";
      }
      this.notify();
    },

    deleteStudent(key) {
      if (this.records[key]) {
        delete this.records[key];
        if (this.currentStudentKey === key) this.currentStudentKey = null;
        this.saveLocal();
      }
    },

    // إضافة أو تعديل بيانات طالبة يدوياً من لوحة المعلمة
    upsertStudentByTeacher({ originalKey, displayName, className, completedIslandIds = [] }) {
      const cleanName = cleanDisplayName(displayName);
      const newKey = makeStudentKey(className, cleanName);
      const now = new Date().toISOString();

      let base = (originalKey && this.records[originalKey]) ? JSON.parse(JSON.stringify(this.records[originalKey])) : null;
      if (originalKey && originalKey !== newKey && this.records[originalKey]) {
        delete this.records[originalKey];
      }

      if (!base) {
        base = {
          key: newKey,
          displayName: cleanName,
          className,
          avatarId: "noura",
          completedGames: {},
          completedIslands: {},
          stars: 0,
          visitsCount: 1,
          firstVisitAt: now,
          lastActiveAt: now
        };
      } else {
        base.key = newKey;
        base.displayName = cleanName;
        base.className = className;
        base.lastActiveAt = now;
      }

      // تحديث الجزر المعتمدة من المعلمة
      const newCompletedIslands = {};
      const newCompletedGames = Object.assign({}, base.completedGames || {});

      window.ENRICHMENT_ISLANDS.forEach((isl) => {
        if (completedIslandIds.includes(isl.id)) {
          isl.games.forEach((g) => {
            if (!newCompletedGames[g.id]) newCompletedGames[g.id] = now;
          });
          newCompletedIslands[isl.id] = (base.completedIslands && base.completedIslands[isl.id]) || {
            completedAt: now,
            certificateId: "CERT-" + isl.number + "-" + Math.random().toString(36).substring(2, 6).toUpperCase(),
            badgeTitle: isl.badgeTitle,
            badgeEmoji: isl.badgeEmoji,
            chapterTitle: isl.chapterTitle,
            unitTitle: isl.unitTitle,
            peerRole: isl.peerRoles[0]
          };
        }
      });

      base.completedIslands = newCompletedIslands;
      base.completedGames = newCompletedGames;
      base.stars = Object.keys(newCompletedGames).length * 10 + Object.keys(newCompletedIslands).length * 20;

      this.records[newKey] = base;
      this.saveLocal();
      this.pushStudentToCloud(base);
      return base;
    },

    exportJSON() {
      return JSON.stringify(this.records, null, 2);
    },

    importJSON(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      this.mergeRemoteRecords(parsed);
    }
  };

  window.normalizeArabicText = normalizeArabicText;
  window.DataStore = DataStore;
})();
