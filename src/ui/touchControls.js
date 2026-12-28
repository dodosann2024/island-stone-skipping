// 触屏操作：左侧虚拟摇杆，右侧互动 / 跳跃 / 投掷
export class TouchControls {
  constructor({ onAction, onThrowStart, onThrowEnd, onThrowAim, onJump, onWake }) {
    this.x = 0; this.y = 0;
    const root = this.root = document.createElement('div');
    root.className = 'touch-ui';
    root.innerHTML = '<div class="stick"><div class="knob"></div></div><div class="pad"><button class="tbtn act-btn">互动</button><button class="tbtn jump-btn">跳跃</button><button class="tbtn throw-btn">投掷</button></div>';
    document.body.append(root);
    const stick = root.querySelector('.stick'), knob = root.querySelector('.knob');
    let id = null, cx = 0, cy = 0;
    const R = 46;
    const move = (e) => {
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const l = Math.hypot(dx, dy);
      this.sprint = l > R * 1.7;
      stick.classList.toggle('sprint', this.sprint);
      if (l > R) { dx *= R / l; dy *= R / l; }
      this.x = dx / R; this.y = -dy / R;
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const stop = (e) => { if (e.pointerId !== id) return; id = null; this.x = this.y = 0; this.sprint = false; stick.classList.remove('sprint'); knob.style.transform = ''; };
    stick.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); onWake();
      if (id !== null) return;
      id = e.pointerId; stick.setPointerCapture(id);
      const r = stick.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      move(e);
    });
    stick.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
    stick.addEventListener('pointerup', stop);
    stick.addEventListener('pointercancel', stop);
    stick.addEventListener('lostpointercapture', stop);

    this.act = root.querySelector('.act-btn');
    this.act.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); onWake(); onAction(); });
    this.jmp = root.querySelector('.jump-btn');
    this.jmp.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); onWake(); onJump?.(); });
    this.thr = root.querySelector('.throw-btn');
    // 按住蓄力，按住拖动可瞄准，松手投出
    let tid = null, tx = 0, ty = 0, aiming = false;
    this.thr.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); onWake();
      if (tid !== null) return;
      tid = e.pointerId; tx = e.clientX; ty = e.clientY; aiming = false;
      this.thr.setPointerCapture(tid);
      this.thr.classList.add('down');
      onThrowStart();
    });
    this.thr.addEventListener('pointermove', (e) => {
      if (e.pointerId !== tid) return;
      const dx = e.clientX - tx, dy = e.clientY - ty;
      if (!aiming && Math.hypot(dx, dy) < 12) return;
      aiming = true;
      onThrowAim?.(dx, dy);
      tx = e.clientX; ty = e.clientY;
    });
    const up = (e) => { if (e.pointerId !== tid) return; tid = null; this.thr.classList.remove('down'); onThrowEnd(); };
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    this.thr.addEventListener('lostpointercapture', up);
    this.reset = () => {
      id = null; this.x = this.y = 0; this.sprint = false; stick.classList.remove('sprint'); knob.style.transform = '';
      if (tid !== null) { tid = null; this.thr.classList.remove('down'); onThrowEnd(); }
    };
    addEventListener('blur', this.reset);
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.reset(); });
    root.addEventListener('contextmenu', (e) => e.preventDefault());

    const sync = () => {
      const on = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0 || innerWidth <= 768;
      document.body.classList.toggle('touch', on);
      if (!on) this.reset();
    };
    addEventListener('resize', sync);
    sync();
  }
  get active() { return document.body.classList.contains('touch'); }
  update(canAct, canThrow, label, canJump = true) {
    if (!this.active) return;
    this.act.classList.toggle('off', !canAct);
    this.thr.classList.toggle('off', !canThrow);
    this.jmp.classList.toggle('off', !canJump);
    const t = label && label.length <= 2 ? label : '互动';
    if (this.act.textContent !== t) this.act.textContent = t;
  }
}
