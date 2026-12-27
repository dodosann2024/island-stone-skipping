// 触屏操作：左侧虚拟摇杆，右侧互动 / 投掷
export class TouchControls {
  constructor({ onAction, onThrowStart, onThrowEnd, onWake }) {
    this.x = 0; this.y = 0;
    const root = this.root = document.createElement('div');
    root.className = 'touch-ui';
    root.innerHTML = '<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn throw-btn">投掷</button></div>';
    document.body.append(root);
    const stick = root.querySelector('.stick'), knob = root.querySelector('.knob');
    let id = null, cx = 0, cy = 0;
    const R = 46;
    const move = (e) => {
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const l = Math.hypot(dx, dy);
      if (l > R) { dx *= R / l; dy *= R / l; }
      this.x = dx / R; this.y = -dy / R;
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const stop = (e) => { if (e.pointerId !== id) return; id = null; this.x = this.y = 0; knob.style.transform = ''; };
    stick.addEventListener('pointerdown', (e) => {
      e.preventDefault(); onWake();
      id = e.pointerId; stick.setPointerCapture(id);
      const r = stick.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      move(e);
    });
    stick.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
    stick.addEventListener('pointerup', stop);
    stick.addEventListener('pointercancel', stop);
    stick.addEventListener('lostpointercapture', stop);

    this.act = root.querySelector('.act-btn');
    this.act.addEventListener('pointerdown', (e) => { e.preventDefault(); onWake(); onAction(); });
    this.thr = root.querySelector('.throw-btn');
    let tid = null;
    this.thr.addEventListener('pointerdown', (e) => {
      e.preventDefault(); onWake();
      tid = e.pointerId; this.thr.setPointerCapture(tid);
      this.thr.classList.add('down');
      onThrowStart();
    });
    const up = (e) => { if (e.pointerId !== tid) return; tid = null; this.thr.classList.remove('down'); onThrowEnd(); };
    this.thr.addEventListener('pointerup', up);
    this.thr.addEventListener('pointercancel', up);
    this.thr.addEventListener('lostpointercapture', up);
    root.addEventListener('contextmenu', (e) => e.preventDefault());

    const sync = () => {
      const on = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0 || innerWidth <= 768;
      document.body.classList.toggle('touch', on);
      if (!on) { this.x = this.y = 0; }
    };
    addEventListener('resize', sync);
    sync();
  }
  get active() { return document.body.classList.contains('touch'); }
  update(canAct, canThrow, label) {
    if (!this.active) return;
    this.act.classList.toggle('off', !canAct);
    this.thr.classList.toggle('off', !canThrow);
    const t = label && label.length <= 2 ? label : '互动';
    if (this.act.textContent !== t) this.act.textContent = t;
  }
}
