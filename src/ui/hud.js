import './style.css';

const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };

export class Hud {
  constructor({ times, onTime, onMute, onAction, onSkipToggle }) {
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
    this.charge = el('div', 'charge panel hidden', '<span></span><div class="bar"><i></i></div>');
    this.prompt = el('div', 'prompt panel hidden');
    this.prompt.onclick = () => onAction();
    bottom.append(this.charge, this.prompt);
    this.skips = el('div', 'skips hidden');
    this.toastEl = el('div', 'toast panel hidden');
    this.help = el('div', 'help panel', 'WASD / 方向键 移动 · Shift 小跑<br>拖动 环视 · 滚轮 缩放<br>空格 蓄力投掷 · E 互动');
    this.root.append(this.title, tools, bottom, this.skips, this.toastEl, this.help);
    this.fade = el('div', 'fade');
    document.body.append(this.root, this.fade);
  }
  setTime(k) { for (const [n, b] of Object.entries(this.timeBtns)) b.classList.toggle('on', n === k); }
  setBest(n) { this.best.textContent = `最高纪录 ${n} 次`; }
  setPrompt(key, text) {
    const s = text ? `<kbd>${key}</kbd>${text}` : '';
    if (s === this._p) return;
    this._p = s;
    this.prompt.innerHTML = s;
    this.prompt.classList.toggle('hidden', !text);
  }
  setCharge(p, a = 0) {
    this.charge.classList.toggle('hidden', p == null);
    if (p == null) return;
    this.charge.querySelector('span').textContent = `力度 ${Math.round(p * 100)}% · 角度 ${Math.round(a * 100)}% · A/D 瞄准 W/S 调角`;
    this.charge.querySelector('i').style.width = `${p * 100}%`;
  }
  setSkips(n) {
    this.skips.classList.toggle('hidden', n == null || n === 0);
    if (n) this.skips.innerHTML = `${n}<small>跳</small>`;
  }
  toast(msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this.toastEl.classList.add('hidden'), 2200);
  }
  setFade(on) { this.fade.style.opacity = on ? 1 : 0; }
}
