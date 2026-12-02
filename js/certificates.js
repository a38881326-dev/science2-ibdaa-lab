// مولّد شهادات الشكر والتفوق الرسمية (عالية الدقة للتحميل كصورة PNG على الجوال والواتساب أو للطباعة المباشرة)
// معتمد ببيانات: الابتدائية الحادية والستون • المعلمة أ. وفاء الرضيان • مديرة المدرسة أ. حليمة زبير هوساوي

window.CertificateGenerator = {
  // رسم شهادة شكر فاخرة ومبهجة على Canvas لتحميلها كصورة فورية على جوال الطالبة أو طباعتها
  renderToCanvas(canvas, student, islandOrMaster) {
    const ctx = canvas.getContext("2d");
    const W = 1400;
    const H = 990;
    canvas.width = W;
    canvas.height = H;

    // 1. خلفية ناعمة احتفالية
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#fffdf7");
    bgGrad.addColorStop(0.5, "#fefce8");
    bgGrad.addColorStop(1, "#fdf2f8");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // زخارف دوائر باستيل لطيفة في الزوايا
    const decoCircles = [
      { x: 110, y: 110, r: 160, c: "rgba(244, 114, 182, 0.09)" },
      { x: W - 110, y: 110, r: 160, c: "rgba(16, 185, 129, 0.09)" },
      { x: 110, y: H - 110, r: 160, c: "rgba(14, 165, 233, 0.09)" },
      { x: W - 110, y: H - 110, r: 160, c: "rgba(245, 158, 11, 0.11)" }
    ];
    decoCircles.forEach((d) => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.c;
      ctx.fill();
    });

    // 2. الإطار الذهبي المزدوج الفاخر
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, W - 72, H - 72);

    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.setLineDash([]);

    // نجوم الزوايا الأربع
    ctx.font = "40px serif";
    ctx.textAlign = "center";
    ctx.fillText("🌟", 62, 74);
    ctx.fillText("🌟", W - 62, 74);
    ctx.fillText("🌟", 62, H - 52);
    ctx.fillText("🌟", W - 62, H - 52);

    // 3. الترويسة الرسمية لوزارة التعليم والمدرسة
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#065f46";
    ctx.font = "bold 24px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("المملكة العربية السعودية — وزارة التعليم", W - 95, 122);
    ctx.fillStyle = "#0f766e";
    ctx.font = "bold 26px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(window.SCHOOL_CONFIG.schoolName, W - 95, 160);
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 20px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("الخطة الإثرائية لمادة العلوم — الصف الثاني الابتدائي (ف١)", W - 95, 194);

    // شعار مختبر الإبداع في اليسار العلوي
    ctx.textAlign = "left";
    ctx.fillStyle = "#be185d";
    ctx.font = "bold 24px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("🔬 " + window.SCHOOL_CONFIG.platformTitle, 95, 130);

    const isMaster = islandOrMaster === "MASTER";
    const islandRec = !isMaster && student.completedIslands ? student.completedIslands[islandOrMaster.id] : null;
    const dateStr = new Date(islandRec?.completedAt || Date.now()).toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    ctx.fillStyle = "#64748b";
    ctx.font = "20px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("التاريخ: " + dateStr, 95, 168);

    // 4. عنوان الشهادة الرئيسي في المنتصف
    ctx.textAlign = "center";

    // شريط وسام علوي
    ctx.fillStyle = isMaster ? "#fef3c7" : "#fce7f3";
    this.roundRect(ctx, W / 2 - 250, 215, 500, 62, 31, true, false);
    ctx.strokeStyle = isMaster ? "#f59e0b" : "#ec4899";
    ctx.lineWidth = 2.5;
    this.roundRect(ctx, W / 2 - 250, 215, 500, 62, 31, false, true);

    ctx.fillStyle = isMaster ? "#b45309" : "#be185d";
    ctx.font = "bold 30px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(
      isMaster ? "👑 وسام التاج الذهبي لنجمات مختبر الإبداع 👑" : "✨ شهادة شكر وتفوق علمي إثرائي ✨",
      W / 2,
      257
    );

    // نص الشكر
    ctx.fillStyle = "#334155";
    ctx.font = "bold 28px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(
      "تسرّ إدارة " + window.SCHOOL_CONFIG.schoolName + " ومعلمة مادة العلوم أن تتقدما بوافر الشكر والفخر",
      W / 2,
      335
    );
    ctx.fillText("للعالمة الصغيرة المتفوقة:", W / 2, 380);

    // مستطيل اسم الطالبة والفصل
    ctx.fillStyle = "#ffffff";
    this.roundRect(ctx, W / 2 - 390, 405, 780, 105, 24, true, false);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3.5;
    this.roundRect(ctx, W / 2 - 390, 405, 780, 105, 24, false, true);

    ctx.fillStyle = "#be185d";
    ctx.font = "bold 46px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("🌟 " + student.displayName + " 🌟", W / 2, 468);

    ctx.fillStyle = "#059669";
    ctx.font = "bold 24px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("الصف: " + student.className, W / 2, 500);

    // تفاصيل الإنجاز العلمي والوحدة والفصل (للتوثيق الإشرافي الواضح)
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 27px 'Tajawal', 'Cairo', sans-serif";
    if (isMaster) {
      ctx.fillText(
        "لإتمامها جميع الخطط الإثرائية للفصول الخمسة بنجاح باهر وتميز علمي في مادة العلوم",
        W / 2,
        575
      );
      ctx.fillStyle = "#0369a1";
      ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
      ctx.fillText(
        "النطاق العلمي المنجز: الوحدات (١ - ٣) • الفصول (١ - ٥: من النباتات حتى اليابسة والماء • ص ١ إلى ١٣٥)",
        W / 2,
        620
      );
    } else {
      ctx.fillText(
        `لتميزها في إنجاز تحديات الخطة الإثرائية: «${islandOrMaster.title}» وحصولها على وسام (${islandOrMaster.badgeTitle})`,
        W / 2,
        575
      );
      ctx.fillStyle = "#0369a1";
      ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
      ctx.fillText(
        `${islandOrMaster.unitTitle} — ${islandOrMaster.chapterTitle} (${islandOrMaster.pageRange})`,
        W / 2,
        620
      );
    }

    // عبارة تشجيعية دافئة
    ctx.fillStyle = "#7e22ce";
    ctx.font = "bold 25px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(
      `مجموع نجوم البطلة: ⭐ ${student.stars || 0} نجمة  |  دمتِ متألقة ومبدعة في سماء العلم يا صغيرتي!`,
      W / 2,
      675
    );

    // خط فاصل أنيق فوق التوقيعات
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 725);
    ctx.lineTo(W - 160, 725);
    ctx.stroke();

    // 5. التوقيعات الرسمية المعتمدة
    // يمين: معلمة المادة
    ctx.textAlign = "center";
    ctx.fillStyle = "#475569";
    ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("معلمة مادة العلوم", W - 310, 778);
    ctx.fillStyle = "#be185d";
    ctx.font = "bold 30px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(window.SCHOOL_CONFIG.teacherName, W - 310, 825);

    // منتصف: ختم التميز الذهبي
    ctx.beginPath();
    ctx.arc(W / 2, 815, 62, 0, Math.PI * 2);
    ctx.fillStyle = "#fef3c7";
    ctx.fill();
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "#b45309";
    ctx.font = "bold 20px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("نجمات مختبر", W / 2, 808);
    ctx.fillText("الإبداع 🏆", W / 2, 835);

    // يسار: مديرة المدرسة
    ctx.fillStyle = "#475569";
    ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("مديرة المدرسة", 310, 778);
    ctx.fillStyle = "#065f46";
    ctx.font = "bold 30px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(window.SCHOOL_CONFIG.principalName, 310, 825);

    // رمز التحقق السفلي
    const certCode = isMaster ? "CROWN-1448" : (islandRec?.certificateId || "CERT-1448");
    ctx.fillStyle = "#94a3b8";
    ctx.font = "18px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(`رقم التوثيق الإثرائي: ${certCode} • ${window.SCHOOL_CONFIG.schoolName}`, W / 2, 912);
  },

  roundRect(ctx, x, y, width, height, radius, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  },

  downloadPNG(canvas, studentName, titleLabel) {
    const link = document.createElement("a");
    const clean = String(studentName || "طالبة").replace(/\s+/g, "_");
    link.download = `شهادة_شكر_${clean}_${titleLabel}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }
};
