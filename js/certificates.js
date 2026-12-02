// مولّد شهادات الشكر والتفوق الرسمية (مضبوط الهوامش والالتفاف التلقائي للنصوص ١٠٠٪ داخل الإطار)
// معتمد ببيانات: الابتدائية الحادية والستون • المعلمة أ. وفاء الرضيان • مديرة المدرسة أ. حليمة زبير هوساوي

window.CertificateGenerator = {
  // دالة مساعدة لتقسيم السطر الطويل تلقائياً إلى سطور متناسقة لا تتجاوز العرض الآمن أبداً
  drawWrappedCenteredText(ctx, text, x, startY, maxWidth, lineHeight) {
    const words = String(text || "").trim().split(/\s+/);
    const lines = [];
    let currentLine = "";

    for (let i = 0; i < words.length; i++) {
      const testLine = currentLine ? currentLine + " " + words[i] : words[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);

    lines.forEach((line, index) => {
      ctx.fillText(line, x, startY + index * lineHeight);
    });

    return startY + lines.length * lineHeight;
  },

  // تحميل صورة الشخصية الرمزية للطالبة (إن كانت صورة PNG/JPG) لرسمها بأناقة داخل الشهادة
  loadAvatarImage(avatarObj) {
    return new Promise((resolve) => {
      if (!avatarObj || !avatarObj.img) {
        resolve(null);
        return;
      }
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = avatarObj.img;
    });
  },

  async renderToCanvas(canvas, student, islandOrMaster) {
    if (!canvas || !student) return;
    const ctx = canvas.getContext("2d");
    const W = 1400;
    const H = 1020;
    const SAFE_MAX_W = 1080; // هامش أمان داخلي لا يقل عن ١٦٠ بكسل من كل جانب (داخل الإطار المتقطع البالغ ١٢٧٦ بكسل)

    canvas.width = W;
    canvas.height = H;

    const avatarObj =
      (window.STUDENT_AVATARS || []).find((a) => a.id === student.avatarId) ||
      (window.STUDENT_AVATARS || [])[0];
    const avatarImg = await this.loadAvatarImage(avatarObj);

    // 1. الخلفية الاحتفالية الناعمة
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#fffdf9");
    bgGrad.addColorStop(0.5, "#fefce8");
    bgGrad.addColorStop(1, "#fdf2f8");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // زخارف دوائر باستيل هادئة داخل الإطار
    const decoCircles = [
      { x: 150, y: 150, r: 135, c: "rgba(244, 114, 182, 0.08)" },
      { x: W - 150, y: 150, r: 135, c: "rgba(16, 185, 129, 0.08)" },
      { x: 150, y: H - 150, r: 135, c: "rgba(14, 165, 233, 0.08)" },
      { x: W - 150, y: H - 150, r: 135, c: "rgba(245, 158, 11, 0.09)" }
    ];
    decoCircles.forEach((d) => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.c;
      ctx.fill();
    });

    // 2. الإطار الخارجي الذهبي المزدوج + الإطار الداخلي المتقطع
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 10;
    this.roundRect(ctx, 36, 36, W - 72, H - 72, 22, false, true);

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.5;
    this.roundRect(ctx, 50, 50, W - 100, H - 100, 18, false, true);

    ctx.strokeStyle = "#ec4899";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    this.roundRect(ctx, 66, 66, W - 132, H - 132, 14, false, true);
    ctx.setLineDash([]);

    // حليات ذهبية أنيقة في الزوايا الأربع (داخل الإطار المتقطع دون تداخل)
    const corners = [
      [96, 98],
      [W - 96, 98],
      [96, H - 88],
      [W - 96, H - 88]
    ];
    ctx.font = "28px 'Tajawal', sans-serif";
    ctx.textAlign = "center";
    corners.forEach(([cx, cy]) => {
      ctx.fillText("✦", cx, cy);
    });

    // 3. الترويسة الرسمية لوزارة التعليم والمدرسة (يمين)
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#065f46";
    ctx.font = "bold 22px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("المملكة العربية السعودية — وزارة التعليم", W - 115, 126);

    ctx.fillStyle = "#0f766e";
    ctx.font = "bold 25px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(window.SCHOOL_CONFIG.schoolName, W - 115, 162);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 19px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("الخطة الإثرائية لمادة العلوم — الصف الثاني الابتدائي (ف١)", W - 115, 194);

    // شعار مختبر الإبداع والتاريخ (يسار)
    const isMaster = islandOrMaster === "MASTER";
    const islandRec = !isMaster && student.completedIslands ? student.completedIslands[islandOrMaster.id] : null;
    const dateStr = new Date(islandRec?.completedAt || Date.now()).toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    ctx.textAlign = "left";
    ctx.fillStyle = "#be185d";
    ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("🔬 " + window.SCHOOL_CONFIG.platformTitle, 115, 132);

    ctx.fillStyle = "#64748b";
    ctx.font = "bold 18px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("التاريخ: " + dateStr, 115, 168);

    // 4. كبسولة عنوان الشهادة (بعرض ديناميكي يتسع للنص دائماً دون خروج أي حرف أو أيقونة)
    ctx.textAlign = "center";
    const headerTitle = isMaster
      ? "👑 وسام التاج الذهبي لنجمات مختبر الإبداع 👑"
      : "✨ شهادة شكر وتفوق علمي إثرائي ✨";
    ctx.font = "bold 28px 'Tajawal', 'Cairo', sans-serif";
    const measuredTitleW = ctx.measureText(headerTitle).width;
    const pillW = Math.min(SAFE_MAX_W, Math.max(520, measuredTitleW + 96));
    const pillX = (W - pillW) / 2;

    ctx.fillStyle = isMaster ? "#fef3c7" : "#fce7f3";
    this.roundRect(ctx, pillX, 218, pillW, 60, 30, true, false);
    ctx.strokeStyle = isMaster ? "#f59e0b" : "#ec4899";
    ctx.lineWidth = 2.5;
    this.roundRect(ctx, pillX, 218, pillW, 60, 30, false, true);

    ctx.fillStyle = isMaster ? "#b45309" : "#be185d";
    ctx.fillText(headerTitle, W / 2, 258);

    // 5. مقدمة الشكر
    ctx.fillStyle = "#334155";
    ctx.font = "bold 25px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(
      `تسرّ إدارة ${window.SCHOOL_CONFIG.schoolName} ومعلمة مادة العلوم أن تتقدما بوافر الشكر والفخر`,
      W / 2,
      324
    );
    ctx.fillText("للعالمة الصغيرة المتفوقة:", W / 2, 362);

    // 6. بطاقة اسم الطالبة والفصل + صورتها الكرتونية اللطيفة
    ctx.font = "bold 42px 'Tajawal', 'Cairo', sans-serif";
    const nameText = `🌟 ${student.displayName} 🌟`;
    const measuredNameW = ctx.measureText(nameText).width;
    const extraAvatarSpace = avatarImg ? 110 : 0;
    const nameBoxW = Math.min(SAFE_MAX_W, Math.max(700, measuredNameW + 130 + extraAvatarSpace));
    const nameBoxX = (W - nameBoxW) / 2;
    const nameBoxY = 384;
    const nameBoxH = 112;

    ctx.fillStyle = "#ffffff";
    this.roundRect(ctx, nameBoxX, nameBoxY, nameBoxW, nameBoxH, 26, true, false);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3.5;
    this.roundRect(ctx, nameBoxX, nameBoxY, nameBoxW, nameBoxH, 26, false, true);

    const textCenterOffset = avatarImg ? -42 : 0;

    // رسم صورة الشخصية الكرتونية داخل دائرة ذهبية يمين بطاقة الاسم
    if (avatarImg) {
      const avR = 42;
      const avCx = nameBoxX + nameBoxW - 68;
      const avCy = nameBoxY + nameBoxH / 2;
      ctx.save();
      ctx.beginPath();
      ctx.arc(avCx, avCy, avR, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(avatarImg, avCx - avR, avCy - avR, avR * 2, avR * 2);
      ctx.restore();

      ctx.beginPath();
      ctx.arc(avCx, avCy, avR, 0, Math.PI * 2);
      ctx.strokeStyle = "#ec4899";
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // ضبط حجم الاسم إذا كان طويلاً جداً
    let nameFontSize = 42;
    const availNameW = nameBoxW - extraAvatarSpace - 60;
    while (nameFontSize > 26) {
      ctx.font = `bold ${nameFontSize}px 'Tajawal', 'Cairo', sans-serif`;
      if (ctx.measureText(nameText).width <= availNameW) break;
      nameFontSize -= 2;
    }
    ctx.fillStyle = "#be185d";
    ctx.fillText(nameText, W / 2 + textCenterOffset, nameBoxY + 56);

    ctx.fillStyle = "#059669";
    ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(`الصف: ${student.className}`, W / 2 + textCenterOffset, nameBoxY + 93);

    // 7. تفاصيل الإنجاز الإثرائي مع التفاف تلقائي أنيق داخل SAFE_MAX_W (لا خروج عن الإطار أبداً!)
    let cursorY = 548;
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 25px 'Tajawal', 'Cairo', sans-serif";

    if (isMaster) {
      cursorY = this.drawWrappedCenteredText(
        ctx,
        "لإتمامها جميع الخطط الإثرائية للفصول الخمسة بنجاح باهر وتميز علمي في مادة العلوم",
        W / 2,
        cursorY,
        SAFE_MAX_W,
        38
      );
      cursorY += 8;
      ctx.fillStyle = "#0369a1";
      ctx.font = "bold 21px 'Tajawal', 'Cairo', sans-serif";
      cursorY = this.drawWrappedCenteredText(
        ctx,
        "النطاق العلمي المنجز: الوحدات (١ - ٣) • الفصول (١ - ٥: من النباتات حتى اليابسة والماء • ص ١ إلى ١٣٥)",
        W / 2,
        cursorY,
        SAFE_MAX_W,
        34
      );
    } else {
      cursorY = this.drawWrappedCenteredText(
        ctx,
        `لتميزها في إنجاز تحديات الخطة الإثرائية: «${islandOrMaster.title}» وحصولها على وسام (${islandOrMaster.badgeTitle})`,
        W / 2,
        cursorY,
        SAFE_MAX_W,
        38
      );
      cursorY += 8;
      ctx.fillStyle = "#0369a1";
      ctx.font = "bold 22px 'Tajawal', 'Cairo', sans-serif";
      cursorY = this.drawWrappedCenteredText(
        ctx,
        `${islandOrMaster.unitTitle} — ${islandOrMaster.chapterTitle} (${islandOrMaster.pageRange})`,
        W / 2,
        cursorY,
        SAFE_MAX_W,
        34
      );
    }

    // 8. سطر النجوم والعبارة التشجيعية
    cursorY += 12;
    ctx.fillStyle = "#7e22ce";
    ctx.font = "bold 23px 'Tajawal', 'Cairo', sans-serif";
    this.drawWrappedCenteredText(
      ctx,
      `مجموع نجوم البطلة: ⭐ ${student.stars || 0} نجمة  |  دمتِ متألقة ومبدعة في سماء العلم يا صغيرتي!`,
      W / 2,
      cursorY,
      SAFE_MAX_W,
      34
    );

    // 9. خط فاصل + التوقيعات الرسمية والختم المتناسق في الأسفل
    const sigLineY = 748;
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, sigLineY);
    ctx.lineTo(W - 150, sigLineY);
    ctx.stroke();

    // يمين: معلمة المادة
    ctx.textAlign = "center";
    ctx.fillStyle = "#475569";
    ctx.font = "bold 22px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("معلمة مادة العلوم", W - 310, 800);
    ctx.fillStyle = "#be185d";
    ctx.font = "bold 29px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(window.SCHOOL_CONFIG.teacherName, W - 310, 845);

    // منتصف: ختم التميز الذهبي المتسع والمتناسق
    const sealR = 74;
    const sealY = 832;
    ctx.beginPath();
    ctx.arc(W / 2, sealY, sealR, 0, Math.PI * 2);
    ctx.fillStyle = "#fef3c7";
    ctx.fill();
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(W / 2, sealY, sealR - 7, 0, Math.PI * 2);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#b45309";
    ctx.font = "bold 19px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("ختم التميز", W / 2, sealY - 22);
    ctx.fillStyle = "#9d174d";
    ctx.font = "bold 18px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("نجمات مختبر", W / 2, sealY + 4);
    ctx.fillText("الإبداع 🏆", W / 2, sealY + 30);

    // يسار: مديرة المدرسة
    ctx.fillStyle = "#475569";
    ctx.font = "bold 22px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText("مديرة المدرسة", 310, 800);
    ctx.fillStyle = "#065f46";
    ctx.font = "bold 29px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(window.SCHOOL_CONFIG.principalName, 310, 845);

    // 10. رقم التوثيق السفلي داخل الإطار بأمان تام
    const certCode = isMaster ? "CROWN-1448" : (islandRec?.certificateId || "CERT-1448");
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 17px 'Tajawal', 'Cairo', sans-serif";
    ctx.fillText(`رقم التوثيق الإثرائي: ${certCode} • ${window.SCHOOL_CONFIG.schoolName}`, W / 2, 934);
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
  },

  async shareOrDownloadPNG(canvas, studentName, titleLabel) {
    if (!canvas) return;
    const clean = String(studentName || "طالبة").replace(/\s+/g, "_");
    const fileName = `شهادة_شكر_${clean}_${titleLabel}.png`;
    try {
      if (navigator.canShare && canvas.toBlob) {
        const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
        if (blob) {
          const file = new File([blob], fileName, { type: "image/png" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: `شهادة شكر وتفوق - ${studentName}`,
              text: `شهادة شكر وتفوق للعالمة الصغيرة ${studentName} من منصة نجمات مختبر الإبداع 🌟`
            });
            return;
          }
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    this.downloadPNG(canvas, studentName, titleLabel);
  }
};
