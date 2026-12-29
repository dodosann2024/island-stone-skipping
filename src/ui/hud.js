import './style.css';

const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };

export class Hud {
  constructor({ times, onTime, onMute, onAction, onSkipToggle, onThrowStart, onThrowEnd, onTune }) {
    this.root = el('div', 'hud');
    this.title = el('div', 'title panel', '<h1>海岛打水漂</h1><p class="best"></p>');
    this.best = this.title.querySelector('.best');
    const tools = el('div', 'tools panel');
    this.timeBtns = {};
    for (const [k, t] of Object.entries(times)) {
      const b = el('button', '', t.label);
      b.onclick = () => { onTime(k); this.setTime(k); b.blur(); };
      this.timeBtns[k] = b; tools.append(b);
    }
    this.skipBtn = el('button', '', '打水漂');
    this.skipBtn.onclick = () => { this.skipBtn.classList.toggle('on', onSkipToggle()); this.skipBtn.blur(); };
    this.muteBtn = el('button', '', '声音');
    let muted = false;
    this.muteBtn.onclick = () => { muted = !muted; onMute(muted); this.muteBtn.textContent = muted ? '静音' : '声音'; this.muteBtn.blur(); };
    tools.append(this.skipBtn, this.muteBtn);
    const bottom = el('div', 'bottom');
    this.charge = el('div', 'charge panel hidden', '<div class="charge-top"><span></span><b></b></div><div class="bar"><em class="sweet"></em><i></i></div><div class="charge-hint"></div>');
    // 力度与角度的精细预设
    const row = (k, name, lo, hi, band) => `<div class="tune-row"><label>${name}<b data-v="${k}"></b></label><div class="tune-ctl"><button data-k="${k}" data-d="-0.01" aria-label="减小${name}">−</button><div class="tune-track"><input type="range" style="--a:${band[0] * 100}%;--b:${band[1] * 100}%" data-k="${k}" min="${lo}" max="${hi}" step="0.01" aria-label="${name}"></div><button data-k="${k}" data-d="0.01" aria-label="增大${name}">+</button></div></div>`;
    this.tune = el('div', 'tune panel hidden', row('power', '力度', 0.1, 1, [0.75 / 0.9, 1]) + row('angle', '角度', 0, 1, [0.25, 0.45]) + '<div class="tune-hint"></div>');
    this.tuneIn = {};
    for (const i of this.tune.querySelectorAll('input')) {
      this.tuneIn[i.dataset.k] = i;
      i.addEventListener('input', () => onTune?.(i.dataset.k, Number(i.value)));
      i.addEventListener('change', () => i.blur());
      i.addEventListener('keydown', (e) => { if (e.code.startsWith('Arrow')) e.preventDefault(); });
    }
    for (const b of this.tune.querySelectorAll('button')) {
      b.onclick = () => { const k = b.dataset.k; const i = this.tuneIn[k]; i.value = Number(i.value) + Number(b.dataset.d); onTune?.(k, Number(i.value)); b.blur(); };
    }
    this.tune.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.prompt = el('div', 'prompt panel hidden');
    this.prompt.onclick = () => onAction();
    bottom.append(this.prompt);
    this.skips = el('div', 'skips hidden');
    this.pops = el('div', 'pops');
    this.toastEl = el('div', 'toast panel hidden');
    this.help = el('div', 'help panel', 'WASD 慢跑 · Shift 冲刺 · C 慢走 · 空格 跳跃 · E 互动 · 长按F/投掷 打水漂<br><span class="help-sub">拖动 环视 · 滚轮 缩放 · 水边按住鼠标左键也可蓄力</span>');
    this.throwBtn = el('button', 'desk-throw hidden', '投掷');
    let held = null;
    this.throwBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); held = e.pointerId; this.throwBtn.setPointerCapture(e.pointerId); onThrowStart?.();
    });
    const up = (e) => { if (held === null || e.pointerId !== held) return; held = null; onThrowEnd?.(); };
    this.throwBtn.addEventListener('pointerup', up);
    this.throwBtn.addEventListener('pointercancel', up);
    this.throwBtn.addEventListener('lostpointercapture', up);
    this.root.append(this.title, tools, this.charge, this.tune, bottom, this.skips, this.pops, this.toastEl, this.help, this.throwBtn);
    this.fade = el('div', 'fade');
    document.body.append(this.root, this.fade);
  }
  setTime(k) { for (const [n, b] of Object.entries(this.timeBtns)) b.classList.toggle('on', n === k); }
  setThrow(on, down) { this.throwBtn.classList.toggle('hidden', !on); this.throwBtn.classList.toggle('down', !!down); if (!on) this.tune.classList.add('hidden'); }
  setBest(n, dist = 0) { this.best.textContent = dist ? `最高纪录 ${n} 次 · 最远 ${dist} 米` : `最高纪录 ${n} 次`; }
  setTune(on, power, angle, lp) {
    this.tune.classList.toggle('hidden', !on);
    if (!on) return;
    const key = power.toFixed(2) + angle.toFixed(2);
    if (key === this._tune) return;
    this._tune = key;
    this.tuneIn.power.value = power; this.tuneIn.angle.value = angle;
    this.tune.querySelector('[data-v=power]').textContent = `${Math.round(power * 100)}% · ${lp.speed.toFixed(1)} m/s`;
    this.tune.querySelector('[data-v=angle]').textContent = `入水 ${lp.entryDeg.toFixed(0)}° · 石片 ${lp.tiltDeg.toFixed(0)}°`;
    const touch = document.body.classList.contains('touch');
    this.tune.querySelector('.tune-hint').textContent = angle > 0.62 ? '太陡，石子容易直接沉下去' : touch ? '调好后按投掷键出手' : '[ ] 调力度 · - = 调角度 · 按 F 投出';
  }
  setPrompt(key, text) {
    const s = text ? `<kbd>${key}</kbd>${text}` : '';
    if (s === this._p) return;
    this._p = s;
    this.prompt.innerHTML = s;
    this.prompt.classList.toggle('hidden', !text);
  }
  setCharge(p, a = 0, sweet = false, lp = null) {
    this.charge.classList.toggle('hidden', p == null);
    if (p == null) return;
    this.charge.querySelector('span').textContent = lp ? `力度 ${Math.round(p * 100)}% · 入水 ${lp.entryDeg.toFixed(0)}°` : `力度 ${Math.round(p * 100)}% · 角度 ${Math.round(a * 100)}%`;
    this.charge.querySelector('b').textContent = sweet ? '最佳！' : '';
    this.charge.classList.toggle('in-sweet', sweet);
    this.charge.querySelector('i').style.width = `${p * 100}%`;
    this.charge.querySelector('.charge-hint').textContent = document.body.classList.contains('touch') ? '拖动投掷键或摇杆瞄准 · 松手投出' : 'A/D 瞄准 · W/S 调角 · 松开投掷';
  }
  setDist(d) { const e = this.skips.querySelector('.dist'); const s = `${Math.round(d)} 米`; if (e && e.textContent !== s) e.textContent = s; }
  setSkips(n, label, cheer = false, dist = null) {
    this.skips.classList.toggle('hidden', n == null || n === 0);
    if (!n) return;
    const rest = (label || '').replace(/^\d+ 跳/, '');
    this.skips.innerHTML = `${n}<small>跳${rest}</small><div class="dist">${Math.round(dist || 0)} 米</div>`;
    this.skips.classList.toggle('great', n >= 15);
    this.skips.classList.toggle('superb', n >= 25);
    this.skips.classList.toggle('cheer', cheer);
    const frames = cheer
      ? [{ transform: 'translate(-50%, 18px) scale(.7)', opacity: 0.4 }, { transform: 'translate(-50%, -8px) scale(1.3)', opacity: 1, offset: 0.3 }, { transform: 'translate(-50%, 0) scale(1)', opacity: 1 }]
      : [{ transform: 'translateX(-50%) scale(1.25)' }, { transform: 'translateX(-50%) scale(1)' }];
    this.skips.animate(frames, { duration: cheer ? 700 : 260, easing: 'ease-out' });
  }
  pop(msg, big = false) {
    if (!big) this.pops.querySelectorAll('.pop:not(.big)').forEach((o) => o.remove());
    const e = el('div', 'pop' + (big ? ' big' : ''), msg);
    this.pops.append(e);
    setTimeout(() => e.remove(), 1600);
  }
  toast(msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl.classList.add('hidden'), 2200);
  }
  setFade(on) { this.fade.style.opacity = on ? 1 : 0; }
}
