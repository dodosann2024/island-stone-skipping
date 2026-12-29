import * as THREE from 'three';
import { Craft, halo } from '../world/craft.js';
import { conchGeometry, scallopGeometry, starfishGeometry, sandDollarGeometry, clamGeometry } from '../world/shells.js';
import { shellMaterial } from '../world/beachLife.js';
import { Journal } from '../ui/journal.js';

const ITEMS = [
  { id: 'conch', name: '粉纹大海螺', icon: 'conch', color: '#f0a0a8', at: [-4.6, 8.3], hint: '篝火旁的沙滩', desc: '贴在耳边能听见海风', conch: true },
  { id: 'star', name: '珊瑚海星', icon: 'star', color: '#e8705a', at: [4.2, 9.3], hint: '栈桥东侧的浅滩', desc: '暖暖的珊瑚红' },
  { id: 'scallop', name: '珍珠扇贝', icon: 'scallop', color: '#d8b8e0', at: [-8.6, 6.4], hint: '西边椰树下的海湾', desc: '泛着淡淡的珠光' },
  { id: 'glass', name: '海蓝玻璃珠', icon: 'glass', color: '#5ab0d0', at: [8.4, 7.6], hint: '沙滩椅东边的岸边', desc: '被海浪磨圆的蓝' },
  { id: 'jade', name: '玉白扁鹅卵石', icon: 'stone', color: '#c8d8b0', at: [0.45, 12.4], hint: '栈桥中段', desc: '特制水漂石 · 更稳', special: { tint: 0xfff6e0, trail: 0xffd27a } },
  { id: 'heart', name: '幸运心形石', icon: 'heart', color: '#e88a8a', at: [-4.6, 1.2], hint: '石阶西侧的草坡', desc: '特制水漂石 · 好运', special: { tint: 0xffc8c0, trail: 0xffb0a0 } },
  { id: 'iris', name: '虹彩海玻璃', icon: 'glass', color: '#9ad8c0', at: [2.2, -9.6], hint: '灯塔旁的高台', desc: '特制水漂石 · 虹光拖尾', special: { tint: 0xc8f0ff, trail: 0xa0e8ff, rainbow: true } },
  { id: 'dollar', name: '花纹沙钱', icon: 'dollar', color: '#e8d8b8', at: [-10.0, 3.0], hint: '西岸的小沙湾', desc: '藏着一朵五瓣花' },
  { id: 'clam', name: '月白珍珠蛤', icon: 'clam', color: '#e8dcf0', at: [10.0, 2.0], hint: '木屋后的东岸', desc: '像一小片月光' },
  { id: 'conch2', name: '琥珀小螺', icon: 'conch', color: '#e0a060', at: [2.6, 3.6], hint: '通往木屋的小路', desc: '琥珀色的螺旋', conch: true },
  { id: 'star2', name: '橘色海星', icon: 'star', color: '#f0a060', at: [-1.6, -3.2], hint: '上灯塔的石阶边', desc: '晒过太阳的颜色' },
  { id: 'scallop2', name: '蜜桃扇贝', icon: 'scallop', color: '#f4b088', at: [0.8, 4.6], hint: '草坡下的沙地', desc: '蜜桃色的细纹' },
];

const BOTTLES = [
  { id: 'b1', at: [-3.6, 8.8], title: '写给海风的信', from: '一个路过的夏天', text: ['如果你捡到这封信，就在沙滩上坐一会儿吧。', '海风会把烦恼吹得很轻，浪花一遍遍把脚印抹平。', '今天什么都不用着急，听一听潮水就好。'] },
  { id: 'b2', at: [7.0, 8.6], title: '夏日午后', from: '灯塔看守人', text: ['午后的阳光落在海面上，碎成一片一片的金子。', '我常常在这里打水漂，看石子一跳一跳跑向远方。', '愿你也有这样一个慢悠悠的下午。'] },
  { id: 'b3', at: [-9.6, 5.2], title: '石子的旅行', from: '海边的孩子', text: ['每一颗扁扁的石子，都想去海的那一边看看。', '就算只跳了一下，也已经在水面上画过圆圈啦。', '下次来的时候，记得和螃蟹打个招呼哦。'] },
];

function glintTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,250,230,.5)'); gr.addColorStop(1, 'rgba(255,250,230,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(255,255,255,.9)';
  g.beginPath(); g.moveTo(32, 2); g.lineTo(35, 29); g.lineTo(62, 32); g.lineTo(35, 35); g.lineTo(32, 62); g.lineTo(29, 35); g.lineTo(2, 32); g.lineTo(29, 29); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function stoneGeo(kind) {
  const g = new THREE.SphereGeometry(1, 28, 14);
  const p = g.attributes.position, col = [];
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (kind === 'heart') {
      const a = Math.atan2(z, x), r = Math.hypot(x, z);
      const hx = 16 * Math.pow(Math.sin(a), 3) / 17, hz = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 17;
      x = hx * r; z = hz * r;
      c.set(0xe8908a).lerp(new THREE.Color(0xffd0c0), Math.max(0, y) * 0.5);
    } else if (kind === 'iris') {
      c.setHSL(0.45 + 0.25 * Math.sin(x * 3 + z * 2), 0.55, 0.72);
    } else c.set(0xf2ecdc).lerp(new THREE.Color(0xc8d8c0), 0.5 + 0.5 * Math.sin(x * 5 + z * 3));
    p.setXYZ(i, x, y * 0.32 + 0.32, z * (kind === 'heart' ? 1 : 0.85));
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function itemMesh(it, mat) {
  const n = it.id;
  let geo, s = 0.1;
  if (n === 'conch') { geo = conchGeometry({ body: 0xfbe8dc, band: 0xe88a9a, lip: 0xff8fa0 }); s = 0.09; }
  else if (n === 'conch2') { geo = conchGeometry({ body: 0xf6dcb0, band: 0xc07a3a, lip: 0xf0b080 }); s = 0.075; }
  else if (n === 'star') { geo = starfishGeometry({ base: 0xe8604a }); s = 0.12; }
  else if (n === 'star2') { geo = starfishGeometry({ base: 0xf29a50, bump: 0xffe2b0 }); s = 0.11; }
  else if (n === 'scallop') { geo = scallopGeometry({ base: 0xf4e8f4, band: 0xc8a0d8 }); s = 0.1; }
  else if (n === 'scallop2') { geo = scallopGeometry({ base: 0xffe8d0, band: 0xf0a070 }); s = 0.1; }
  else if (n === 'dollar') { geo = sandDollarGeometry(); s = 0.08; }
  else if (n === 'clam') { geo = clamGeometry({ base: 0xfaf4f0, band: 0xd0c0e8 }); s = 0.07; }
  else if (n === 'glass') {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0x5ab8e0, roughness: 0.15, clearcoat: 1, emissive: 0x1a5070, emissiveIntensity: 0.4 }));
    m.position.y = 0.04; m.castShadow = true; return m;
  } else { geo = stoneGeo(n); s = 0.075; }
  const m = new THREE.Mesh(geo, mat);
  m.scale.setScalar(s); m.castShadow = m.receiveShadow = true;
  return m;
}

function bottleMesh() {
  const g = new THREE.Group();
  const inner = new THREE.Group(); g.add(inner);
  const prof = [[0, 0], [0.05, 0], [0.058, 0.01], [0.06, 0.15], [0.05, 0.19], [0.024, 0.23], [0.022, 0.29], [0.027, 0.3], [0.024, 0.31]].map(([x, y]) => new THREE.Vector2(x, y));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(prof, 20), new THREE.MeshPhysicalMaterial({ color: 0x9ad8d0, roughness: 0.08, transparent: true, opacity: 0.42, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }));
  glass.renderOrder = 2;
  const paper = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.13, 12), new THREE.MeshStandardMaterial({ color: 0xf3e2c0, roughness: 0.9 }));
  paper.position.y = 0.09;
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.027, 0.004, 6, 14).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xc0504a, roughness: 0.8 }));
  tie.position.y = 0.09;
  const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.019, 0.04, 12), new THREE.MeshStandardMaterial({ color: 0xb08858, roughness: 1 }));
  cork.position.y = 0.32;
  inner.add(paper, tie, cork, glass);
  inner.rotation.z = Math.PI / 2 - 0.12;
  inner.position.set(0.15, 0.055, 0);
  g.traverse((o) => { if (o.isMesh) o.castShadow = o !== glass; });
  return g;
}

function buoyMesh() {
  const g = new THREE.Group();
  const c = new Craft();
  c.cyl(0.42, 0.36, 0.5, 0xc8483a, 0, 0.05, 0, 20);
  c.cyl(0.43, 0.43, 0.16, 0xf6f0e4, 0, 0.38, 0, 20);
  c.cyl(0.3, 0.42, 0.3, 0xc8483a, 0, 0.61, 0, 20);
  c.cyl(0.2, 0.3, 0.2, 0xf6f0e4, 0, 0.86, 0, 20);
  c.cyl(0.05, 0.06, 0.7, 0x8a6444, 0, 1.3, 0, 8);
  c.ball(0.1, 0xf0c060, 0, 1.7, 0, 1, 1, 1, 12);
  c.add(new THREE.TorusGeometry(0.62, 0.1, 10, 32).rotateX(Math.PI / 2), 0xf6f0e4, 0, 0.04, 0);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    c.add(new THREE.TorusGeometry(0.62, 0.105, 10, 6, Math.PI / 4).rotateX(Math.PI / 2), 0xc8483a, 0, 0.04, 0, 0, a, 0);
  }
  c.coil(0, 0.95, 0, 0.08, 3, 0.03, 0.015, 0xd8c098);
  const flag = new THREE.Shape(); flag.moveTo(0, 0); flag.lineTo(0.4, -0.1); flag.lineTo(0, -0.22);
  const fm = new THREE.Mesh(new THREE.ShapeGeometry(flag), new THREE.MeshStandardMaterial({ color: 0xf0b040, side: THREE.DoubleSide, roughness: 0.9 }));
  fm.position.set(0.05, 1.6, 0);
  g.add(c.build('soft'), fm);
  g.userData.flag = fm;
  return g;
}

export class Exploration {
  constructor(game) {
    this.game = game;
    const { island, hud, scene } = game;
    this.island = island;
    this.group = new THREE.Group(); this.group.name = 'exploration';
    island.group.add(this.group);
    const mat = shellMaterial(0.55);
    const gt = glintTexture();
    const glint = (parent, y, color = 0xfff2c8) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
      s.position.y = y; s.renderOrder = 8; parent.add(s); return s;
    };
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem('island.explore') || '{}'); } catch {}
    const found = new Set(saved.found || []);
    this.persist = !new URLSearchParams(location.search).has('qa');
    if (!this.persist) found.clear();

    this.items = ITEMS.map((d, i) => {
      const pos = this.snap(d.at[0], d.at[1]);
      const g = new THREE.Group(); g.position.copy(pos); g.rotation.y = i * 1.7;
      const m = itemMesh(d, mat); g.add(m);
      const gl = glint(g, 0.16, d.special ? 0xffe0a0 : 0xfff4d8);
      this.group.add(g);
      return { ...d, pos, g, m, gl, found: found.has(d.id), i };
    });
    this.bottles = BOTTLES.map((d, i) => {
      const pos = this.snap(d.at[0], d.at[1], true);
      const g = new THREE.Group(); g.position.copy(pos); g.rotation.y = 0.8 + i * 2.1;
      const m = bottleMesh(); g.add(m);
      const gl = glint(g, 0.14, 0xd8f4ff);
      this.group.add(g);
      return { ...d, pos, g, m, gl, found: found.has(d.id), i };
    });
    for (const it of this.items) it.g.visible = !it.found;

    // 海面浮标
    this.buoy = buoyMesh();
    this.buoy.position.set(-4.2, 0, 22.5);
    scene.add(this.buoy);
    this.buoyGlow = halo(0xffd080, 1.2, 0.25);
    this.buoyGlow.position.y = 1.7; this.buoy.add(this.buoyGlow);
    this.buoyRing = 0;
    game.skip.buoy = this.buoy.position;
    game.skip.onBuoy = () => this.hitBuoy();
    game.skip.onFinish = (n, record) => { if (n >= 10 || (record && n > 0)) game.boy.face.flash('celebrate', 2.4); };

    // 灯塔铜钟
    const G = island.gallery;
    this.bellPos = G.at(1.2, 2.0);
    const bell = new THREE.Group();
    bell.position.copy(G.at(1.62, 2.4));
    bell.rotation.y = G.doorYaw + 2.4;
    const bc = new Craft();
    bc.cyl(0.025, 0.03, 1.45, 0x5a3e2a, 0, 0.72, 0, 8);
    bc.box(0.04, 0.04, 0.36, 0x5a3e2a, 0, 1.42, -0.15);
    bell.add(bc.build('wood'));
    const swing = new THREE.Group(); swing.position.set(0, 1.4, -0.24); bell.add(swing);
    const bp = [[0, 0], [0.04, -0.01], [0.06, -0.06], [0.07, -0.14], [0.1, -0.19], [0.1, -0.2]].map(([x, y]) => new THREE.Vector2(x, y));
    const brass = new THREE.MeshStandardMaterial({ color: 0xc89a48, roughness: 0.45, metalness: 0.4, side: THREE.DoubleSide });
    const bm = new THREE.Mesh(new THREE.LatheGeometry(bp, 18), brass); bm.position.y = -0.04; bm.castShadow = true;
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), brass); clapper.position.y = -0.24;
    const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 6), brass); hook.position.y = -0.02;
    swing.add(bm, clapper, hook);
    this.group.add(bell);
    this.bellSwing = swing; this.bellT = 9;

    this.ui = new Journal(hud, () => {});
    this.ui.openJournal = () => this.ui.journal(this.items, this.bottles, this.special, (s) => this.equip(s));
    this.special = null;
    const sp = this.items.find((i) => i.id === saved.special && i.found);
    if (sp) this.equip(sp, true);
    this.refresh();
    this.lookT = 0;
  }

  // 找最近的可走落点
  snap(x, z, edge = false) {
    const I = this.island;
    const good = (a, b) => I.nav.at(a, b) && !I.solid(a, b) && (I.onPier(a, b) || !I.layerAt(a, b));
    let best = null;
    for (let r = 0; r < 4 && !best; r += 0.1) {
      for (let k = 0; k < 24; k++) {
        const a = k / 24 * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        if (good(px, pz)) { best = [px, pz]; break; }
        if (r === 0) break;
      }
    }
    if (!best) best = [x, z];
    let [px, pz] = best;
    if (edge) {
      // 漂流瓶搁在潮线边，伸手可及
      const d = new THREE.Vector2(px, pz).normalize();
      for (let s = 0; s < 0.6; s += 0.05) {
        const nx = px + d.x * 0.05, nz = pz + d.y * 0.05;
        if (I.terrain.at(nx, nz) < 0.06 || I.solid(nx, nz)) break;
        px = nx; pz = nz;
      }
    }
    return new THREE.Vector3(px, I.getTerrainHeight(px, pz), pz);
  }

  save() {
    if (!this.persist) return;
    localStorage.setItem('island.explore', JSON.stringify({ found: [...this.items, ...this.bottles].filter((i) => i.found).map((i) => i.id), special: this.special?.id }));
  }
  refresh() { this.ui.setCount(this.items.filter((i) => i.found).length, this.items.length); }
  equip(it, silent) {
    this.special = it;
    this.game.skip.setSpecial(it ? it.special : null);
    if (!silent) this.save();
  }
  get modal() { return this.ui.open; }

  context(space) {
    const p = this.game.boy.position, I = this.island;
    if (space === 'lighthouse') {
      if (Math.hypot(p.x - this.bellPos.x, p.z - this.bellPos.z) < 0.9) return { key: 'E', text: '敲响灯塔钟', fn: () => this.ringBell() };
      return null;
    }
    if (space !== 'island') return null;
    let best = null, bd = 1.05;
    for (const it of this.items) {
      if (it.found || Math.abs(it.pos.y - p.y) > 0.8) continue;
      const d = Math.hypot(it.pos.x - p.x, it.pos.z - p.z);
      if (d < bd) { bd = d; best = { key: 'E', text: '拾取 · ' + it.name, fn: () => this.pick(it), d }; }
    }
    for (const b of this.bottles) {
      const d = Math.hypot(b.pos.x - p.x, b.pos.z - p.z);
      if (d < Math.max(bd, 1.3) && (!best || d < bd) && Math.abs(b.pos.y - p.y) < 0.8) { bd = d; best = { key: 'E', text: b.found ? '再读漂流瓶' : '打开漂流瓶', fn: () => this.read(b), d }; }
    }
    if (best) return best;
    const f = I.campfire;
    if (Math.hypot(p.x - f.x, p.z - f.z) < 1.75 && I.fire.boost < 0.5) return { key: 'E', text: '添柴烤火', fn: () => this.stoke() };
    if (I.onPier(p.x, p.z) && p.z > I.pierRect.z0 + 1.5 && p.z < I.pierRect.z0 + 3.2 && this.items.some((i) => i.conch && i.found)) return { key: 'E', text: '吹响海螺', fn: () => this.blowConch() };
    return null;
  }

  pick(it) {
    const { boy, audio, hud } = this.game;
    if (it.found) return;
    it.found = true;
    boy.act('pickup', 0.8, it.pos);
    boy.face.flash('happy', 2.2);
    audio.pickup();
    it.taking = 0;
    if (it.special) { this.equip(it, true); hud.toast(`拾到 ${it.name} · 打水漂更稳啦`); }
    else hud.toast(`拾到 ${it.name}`);
    this.refresh(); this.save();
    if (this.items.every((i) => i.found)) { boy.face.flash('celebrate', 3); this.ui.cheer('海岛宝物全部集齐！'); }
  }

  read(b) {
    const { boy, audio } = this.game;
    b.found = true; this.save();
    boy.yaw = Math.atan2(b.pos.x - boy.position.x, b.pos.z - boy.position.z);
    boy.face.flash('happy', 1.6);
    audio.paper();
    this.ui.postcard(b, b.i, this.bottles.length);
  }

  stoke() {
    const { boy, audio, hud } = this.game;
    const f = this.island.campfire;
    this.island.fire.stoke();
    audio.crackle();
    boy.act('warm', 3.2, f);
    boy.face.flash('cozy', 4);
    hud.toast('添了一把柴，火光暖洋洋的');
  }

  ringBell() {
    const { boy, audio, atmo, hud } = this.game;
    this.bellT = 0;
    audio.towerBell();
    atmo.callGulls(this.bellPos);
    boy.act('reach', 1.2, this.island.gallery.at(1.62, 2.4));
    boy.face.flash('cozy', 3);
    hud.toast('钟声传向远方，海鸥飞近了');
  }

  blowConch() {
    const { boy, audio, atmo, hud } = this.game;
    audio.conch();
    atmo.callGulls(boy.position);
    boy.act('reach', 1.8);
    boy.face.flash('happy', 2.4);
    hud.toast('海螺声悠悠响起，海鸥盘旋而来');
  }

  hitBuoy() {
    const { audio, skip, boy } = this.game;
    audio.buoy();
    this.buoyRing = 1;
    const gold = new THREE.Color(1.0, 0.82, 0.4);
    for (let i = 0; i < 4; i++) skip.fx.ring(this.buoy.position, 1.6 + i * 0.7, i * 0.14, 1.8, 1, gold);
    this.ui.cheer('+完美掠过浮标!');
    boy.face.flash('celebrate', 2.6);
  }

  update(dt, t) {
    const { boy, skip, furniture, space } = this.game;
    for (const it of [...this.items, ...this.bottles]) {
      const ph = t * 1.6 + it.i * 1.3 + (it.title ? 0.7 : 0);
      const tw = Math.pow(Math.max(0, Math.sin(ph)), 6);
      const dim = it.title && it.found ? 0.35 : 1;
      it.gl.material.opacity = (0.25 + 0.75 * tw) * dim;
      it.gl.scale.setScalar(0.1 + 0.16 * tw);
      it.gl.material.rotation = t * 0.8 + it.i;
      if (it.taking != null) {
        it.taking += dt;
        const u = THREE.MathUtils.clamp((it.taking - 0.25) / 0.45, 0, 1);
        it.g.position.y = it.pos.y + u * 0.35;
        it.g.scale.setScalar(Math.max(0.001, 1 - u));
        if (u >= 1) { it.g.visible = false; it.taking = null; it.g.scale.setScalar(1); it.g.position.y = it.pos.y; }
      }
    }
    // 浮标随浪起伏
    this.buoyRing = Math.max(0, this.buoyRing - dt * 0.8);
    const b = this.buoy;
    b.position.y = Math.sin(t * 1.3) * 0.05 - 0.05;
    b.rotation.set(Math.sin(t * 1.1) * 0.07 + Math.sin(t * 14) * 0.15 * this.buoyRing, t * 0.05, Math.cos(t * 0.9) * 0.07);
    b.userData.flag.rotation.y = Math.sin(t * 3) * 0.3;
    this.buoyGlow.material.opacity = 0.2 + this.buoyRing * 0.6 + (this.game.ocean.time === 'dusk' ? 0.4 : 0);
    this.bellT += dt;
    this.bellSwing.rotation.z = Math.sin(this.bellT * 7) * 0.3 * Math.exp(-this.bellT * 1.2);

    // 表情
    let e = 'idle';
    if (skip.state === 'charge' || skip.state === 'throw') e = 'focus';
    else if (skip.state === 'fly') e = skip.count >= 4 ? 'celebrate' : 'focus';
    else if (furniture.active) e = furniture.active.it.kind === 'bed' ? 'idle' : 'cozy';
    else if (boy.airborne || boy.jog > 0.5) e = 'happy';
    else if (space === 'lighthouse' && boy.idleT > 1.5) e = 'cozy';
    boy.face.set(e);
    boy.face.update(dt);

    // 视线
    this.lookT -= dt;
    if (this.lookT <= 0) {
      this.lookT = 0.3;
      boy.lookTarget = space === 'island' ? this.interest(t) : null;
    }
  }

  interest(t) {
    const p = this.game.boy.position;
    let best = null, bd = 3.2;
    for (const c of this.game.life.crabs) {
      if (c.hide > 0.5) continue;
      const d = Math.hypot(c.pos.x - p.x, c.pos.z - p.z);
      if (d < bd) { bd = d; best = c.root.position; }
    }
    for (const it of [...this.items, ...this.bottles]) {
      if (it.found) continue;
      const d = Math.hypot(it.pos.x - p.x, it.pos.z - p.z);
      if (d < bd) { bd = d; best = it.pos; }
    }
    if (best) return best;
    // 站着发呆时望向海面
    if (this.game.boy.idleT > 2.5 && (t % 9) < 4.5) {
      const o = new THREE.Vector3(p.x, 0, p.z);
      if (o.lengthSq() < 1) o.set(0, 0, 1);
      o.normalize();
      return new THREE.Vector3(p.x + o.x * 12, p.y + 0.9, p.z + o.z * 12);
    }
    return null;
  }

  reset() {
    for (const it of this.items) { it.found = false; it.taking = null; it.g.visible = true; it.g.scale.setScalar(1); it.g.position.y = it.pos.y; }
    for (const b of this.bottles) b.found = false;
    this.equip(null, true);
    this.ui.close();
    this.ui.banner.classList.add('hidden');
    this.refresh();
  }
}
