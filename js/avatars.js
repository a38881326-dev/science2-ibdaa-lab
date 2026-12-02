// شخصيات كرتونية ثلاثية الأبعاد مبهجة وجذابة لطالبات الصف الثاني الابتدائي + مؤثرات صوتية تشجيعية

window.STUDENT_AVATARS = [
  {
    id: "noura",
    name: "نورة العالمة",
    img: "assets/avatars/noura.jpg",
    border: "#ec4899",
    svg: `<img src="assets/avatars/noura.jpg" alt="نورة العالمة" class="w-full h-full object-cover" loading="eager" />`
  },
  {
    id: "leen",
    name: "لين المستكشفة",
    img: "assets/avatars/leen.jpg",
    border: "#10b981",
    svg: `<img src="assets/avatars/leen.jpg" alt="لين المستكشفة" class="w-full h-full object-cover" loading="eager" />`
  },
  {
    id: "jouri",
    name: "جوري والفراشة",
    img: "assets/avatars/jouri.jpg",
    border: "#8b5cf6",
    svg: `<img src="assets/avatars/jouri.jpg" alt="جوري والفراشة" class="w-full h-full object-cover" loading="eager" />`
  },
  {
    id: "sara",
    name: "سارة المبتكرة",
    img: "assets/avatars/sara.jpg",
    border: "#f59e0b",
    svg: `<img src="assets/avatars/sara.jpg" alt="سارة المبتكرة" class="w-full h-full object-cover" loading="eager" />`
  },
  {
    id: "shahad",
    name: "شهد سفيرة الأرض",
    img: "assets/avatars/shahad.jpg",
    border: "#0ea5e9",
    svg: `<img src="assets/avatars/shahad.jpg" alt="شهد سفيرة الأرض" class="w-full h-full object-cover" loading="eager" />`
  },
  {
    id: "reem",
    name: "ريم نجمة المختبر",
    img: "assets/avatars/reem.jpg",
    border: "#f97316",
    svg: `<img src="assets/avatars/reem.jpg" alt="ريم نجمة المختبر" class="w-full h-full object-cover" loading="eager" />`
  }
];

// مؤثرات صوتية مبهجة ولطيفة بدون أي ملفات خارجية
window.SoundFX = {
  muted: false,
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  },
  playTone(freq, dur, type = "sine", delay = 0, vol = 0.12) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.001, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(vol, this.ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + dur + 0.02);
    } catch (_) {}
  },
  click() {
    this.playTone(587.33, 0.08, "sine", 0, 0.08);
  },
  correct() {
    this.playTone(523.25, 0.12, "triangle", 0, 0.14);
    this.playTone(659.25, 0.12, "triangle", 0.09, 0.14);
    this.playTone(783.99, 0.18, "triangle", 0.18, 0.16);
    this.playTone(1046.5, 0.28, "sine", 0.27, 0.16);
  },
  hint() {
    this.playTone(392.0, 0.14, "sine", 0, 0.1);
    this.playTone(349.23, 0.18, "sine", 0.12, 0.1);
  },
  celebrate() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => this.playTone(n, 0.18, "triangle", i * 0.1, 0.15));
  }
};
