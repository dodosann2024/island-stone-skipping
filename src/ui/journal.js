// 海岛手账与漂流瓶明信片
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };

const ICONS = {
  conch: '<path d="M20 6c10 2 16 12 13 22-2 6-8 8-13 6-6-2-9-8-8-14 1-6 4-11 8-14z" fill="currentColor" opacity=".85"/><path d="M20 8c-2 8 4 12 10 12M16 16c2 6 8 8 14 7M14 24c3 5 9 6 14 4" stroke="#fff8ee" stroke-width="1.6" fill="none"/>',
  scallop: '<path d="M20 34L6 16c4-9 24-9 28 0z" fill="currentColor" opacity=".85"/><path d="M20 33L11 13M20 33V10M20 33l9-20M20 33l-5-22M20 33l5-22" stroke="#fff8ee" stroke-width="1.4"/>',
  star: '<path d="M20 5l4.5 10 10.5 1.2-7.8 7.2 2.2 10.6L20 28.6 10.6 34l2.2-10.6L5 16.2 15.5 15z" fill="currentColor" opacity=".9" stroke-linejoin="round"/>',
  glass: '<circle cx="20" cy="20" r="11" fill="currentColor" opacity=".8"/><circle cx="16" cy="16" r="3.5" fill="#fff" opacity=".8"/>',
  stone: '<ellipse cx="20" cy="22" rx="14" ry="8" fill="currentColor" opacity=".9"/><ellipse cx="16" cy="19" rx="6" ry="2" fill="#fff" opacity=".6"/>',
  heart: '<path d="M20 33C8 25 5 18 8 13c3-5 9-4 12 1 3-5 9-6 12-1 3 5 0 12-12 20z" fill="currentColor" opacity=".9"/>',
  dollar: '<circle cx="20" cy="20" r="13" fill="currentColor" opacity=".85"/><path d="M20 20l0-9M20 20l8-3M20 20l5 8M20 20l-5 8M20 20l-8-3" stroke="#a08060" stroke-width="2" stroke-linecap="round"/>',
  clam: '<path d="M5 22c0-10 30-10 30 0s-30 10-30 0z" fill="currentColor" opacity=".9"/><path d="M9 22c4-5 18-5 22 0" stroke="#fff" stroke-width="1.5" fill="none"/>',
  bottle: '<path d="M17 5h6v8c5 3 6 6 6 10v11a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V23c0-4 1-7 6-10z" fill="currentColor" opacity=".55"/><rect x="16" y="21" width="8" height="11" rx="2" fill="#f3e2c0"/><rect x="17" y="3" width="6" height="4" fill="#a8784a"/>',
};
export const icon = (k, color) => `<svg viewBox="0 0 40 40" style="color:${color}">${ICONS[k] || ICONS.stone}</svg>`;

const SKETCH = `<svg class="pc-sketch" viewBox="0 0 320 70" fill="none" stroke-linecap="round">
  <circle cx="250" cy="22" r="11" fill="#f6c98a" opacity=".8"/>
  <path d="M10 46c20-8 30 8 50 0s30 8 50 0 30 8 50 0 30 8 50 0 30 8 50 0 30 8 50 0" stroke="#7fb8c4" stroke-width="2"/>
  <path d="M30 58c20-6 30 6 50 0s30 6 50 0 30 6 50 0 30 6 50 0" stroke="#a8d0d6" stroke-width="1.6"/>
  <path d="M60 20q5-5 10 0q5-5 10 0M92 12q4-4 8 0q4-4 8 0" stroke="#8a7a6a" stroke-width="1.6"/>
  <path d="M120 40q12-14 24 0q8-9 16 0q5-5 10 0" stroke="#c8a070" stroke-width="1.4" stroke-dasharray="3 4"/>
</svg>`;

export class Journal {
  constructor(hud, onClose) {
    this.hud = hud;
    this.onClose = onClose;
    this.pill = el('button', 'collect panel');
    this.pill.onclick = () => { this.pill.blur(); this.openJournal?.(); };
    hud.root.append(this.pill);
    this.layer = el('div', 'modal hidden');
    this.layer.addEventListener('click', (e) => { if (e.target === this.layer) this.close(); });
    document.body.append(this.layer);
    this.banner = el('div', 'banner hidden');
    hud.root.append(this.banner);
  }
  get open() { return !this.layer.classList.contains('hidden'); }
  setCount(n, total) { this.pill.innerHTML = `${icon('scallop', '#e08a4f')}<span>收集 ${n}/${total}</span>`; }
  show(node) { this.layer.replaceChildren(node); this.layer.classList.remove('hidden'); this.hud.setPrompt(null); }
  close() { if (!this.open) return; this.layer.classList.add('hidden'); this.layer.replaceChildren(); this.onClose?.(); }
  closeBtn() { const b = el('button', 'modal-x', '×'); b.setAttribute('aria-label', '关闭'); b.onclick = () => this.close(); return b; }

  postcard(b, i, total) {
    const card = el('div', 'postcard', `
      <div class="pc-head"><span class="pc-tag">漂流瓶 · ${i + 1}/${total}</span><span class="pc-stamp">${icon('bottle', '#6aa8b8')}</span></div>
      <h2>${b.title}</h2>
      ${SKETCH}
      <div class="pc-body">${b.text.map((t) => `<p>${t}</p>`).join('')}</div>
      <div class="pc-sign">—— ${b.from}</div>
      <div class="pc-hint">按 E 或 Esc 收起</div>`);
    card.append(this.closeBtn());
    this.show(card);
  }

  journal(items, bottles, special, onPick) {
    const card = el('div', 'journal panel');
    const found = items.filter((i) => i.found).length;
    card.innerHTML = `<h2>海岛手账</h2><p class="j-sub">已收集 ${found}/${items.length} 件宝物 · 漂流瓶 ${bottles.filter((b) => b.found).length}/${bottles.length}</p>`;
    const grid = el('div', 'j-grid');
    for (const it of items) {
      const cell = el(it.found && it.special ? 'button' : 'div', 'j-cell' + (it.found ? '' : ' locked') + (special === it ? ' on' : ''));
      cell.innerHTML = `${icon(it.icon, it.found ? it.color : '#b8b0a4')}<b>${it.found ? it.name : '？？？'}</b><small>${it.found ? it.desc : it.hint}</small>`;
      if (it.found && it.special) cell.onclick = () => { onPick(special === it ? null : it); this.journal(items, bottles, special === it ? null : it, onPick); };
      grid.append(cell);
    }
    card.append(grid);
    const row = el('div', 'j-bottles');
    bottles.forEach((b, i) => {
      const c = el(b.found ? 'button' : 'div', 'j-bottle' + (b.found ? '' : ' locked'), `${icon('bottle', b.found ? '#6aa8b8' : '#b8b0a4')}<span>${b.found ? b.title : '未找到的漂流瓶'}</span>`);
      if (b.found) c.onclick = () => this.postcard(b, i, bottles.length);
      row.append(c);
    });
    card.append(row);
    if (items.some((i) => i.found && i.special)) card.append(el('p', 'j-sub', '点选特制水漂石即可换上使用'));
    card.append(this.closeBtn());
    this.show(card);
  }

  cheer(msg) {
    this.banner.textContent = msg;
    this.banner.classList.remove('hidden');
    this.banner.animate([{ opacity: 0, transform: 'translate(-50%, 10px) scale(.9)' }, { opacity: 1, transform: 'translate(-50%, 0) scale(1)' }], { duration: 300, easing: 'ease-out' });
    clearTimeout(this._bt);
    this._bt = setTimeout(() => this.banner.classList.add('hidden'), 2000);
  }
}
