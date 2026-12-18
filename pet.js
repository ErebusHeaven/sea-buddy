// ตู้ปลาบนหน้าเว็บ: สัตว์เลี้ยงหลายตัว + ลุงเสฉวนคอยเก็บเศษอาหาร
(() => {
  if (window.top !== window || window.__seaBuddy) return;
  window.__seaBuddy = true;

  const SP = window.SEA_SPECIES, CLEANER = window.SEA_CLEANER;
  let S = { ...window.SEA_DEFAULTS, pets: [] };

  const PET_CSS = `
:host{all:initial}
.layer{position:fixed;inset:0;pointer-events:none;overflow:hidden;font-family:"Leelawadee UI","Noto Sans Thai",Tahoma,system-ui,sans-serif}
.pet{position:absolute;left:0;top:0;pointer-events:auto;cursor:grab;will-change:transform;touch-action:none;user-select:none;-webkit-user-select:none}
.pet:hover{z-index:5}
.pet.cleaner{cursor:pointer;z-index:1}
.pet.drag{cursor:grabbing;z-index:6}
.flip,.tilt,.bob{width:100%;height:100%}
.flip{transition:transform .35s ease}
.bob{animation:bob 2.8s ease-in-out infinite}
.pet:nth-child(2n) .bob{animation-duration:3.3s;animation-delay:-1s}
.pet:nth-child(3n) .bob{animation-duration:2.5s;animation-delay:-2s}
.cleaner .bob{animation:none}
.bob svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 3px 4px rgba(0,30,60,.25))}
.hungry .bob svg{filter:saturate(.5) drop-shadow(0 3px 4px rgba(0,30,60,.25))}
.glowing .bob svg{filter:drop-shadow(0 0 8px #ff9ad5) drop-shadow(0 0 3px #fff)}
@keyframes bob{0%,100%{transform:translateY(-3px)}50%{transform:translateY(3px)}}
.say{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translate(-50%,6px);background:#fff;color:#16324f;font-size:13px;line-height:1.4;padding:6px 11px;border-radius:12px;box-shadow:0 4px 14px rgba(0,40,80,.2);white-space:nowrap;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}
.say::after{content:"";position:absolute;top:100%;left:50%;margin-left:-6px;border:6px solid transparent;border-top-color:#fff}
.say.show{opacity:1;transform:translate(-50%,0)}
.tools{position:absolute;top:100%;left:50%;transform:translateX(-50%);display:flex;gap:6px;align-items:center;padding:3px 4px 3px 10px;background:rgba(255,255,255,.96);border-radius:999px;box-shadow:0 3px 10px rgba(0,40,80,.2);opacity:0;pointer-events:none;transition:opacity .15s;white-space:nowrap;font-size:12px;color:#16324f}
.cleaner .tools{padding:3px 10px}
.low .tools{top:auto;bottom:100%}
.pet:hover .tools{opacity:1;pointer-events:auto}
.pet.drag .tools{opacity:0}
.feed{all:unset;cursor:pointer;font-size:14px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#e3f2ff}
.feed:hover{background:#c8e6ff}
.hide .p-crab{transform:translateX(-12px) scale(.25)}
.bub{position:absolute;width:8px;height:8px;margin:-4px;border-radius:50%;border:1.5px solid rgba(110,190,255,.9);background:rgba(255,255,255,.35);pointer-events:none;animation:rise 2.8s ease-out forwards}
@keyframes rise{to{translate:var(--dx) -110px;opacity:0;scale:1.7}}
.fx{position:absolute;font-size:18px;margin:-10px;pointer-events:none;animation:up 1.2s ease-out forwards}
.fx.small{font-size:12px}
@keyframes up{to{translate:var(--dx) -60px;opacity:0;scale:1.3}}
.ink{position:absolute;width:12px;height:12px;margin:-6px;border-radius:50%;background:rgba(45,25,70,.55);pointer-events:none;animation:ink 1.5s ease-out forwards}
@keyframes ink{to{translate:var(--dx) var(--dy);scale:3.5;opacity:0}}
.food{position:absolute;left:0;top:0;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffb36b,#c4621d);box-shadow:0 1px 2px rgba(0,0,0,.3);pointer-events:none}
.scared .bob{animation:shiver .09s linear infinite alternate}
@keyframes shiver{from{transform:translateX(-1.5px)}to{transform:translateX(1.5px)}}
.ent{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}
.eflip{width:100%;height:100%;transition:transform .3s ease}
.ent svg{width:100%;height:100%;display:block;overflow:visible}
.shark{z-index:8}.shark svg{filter:drop-shadow(0 5px 8px rgba(0,30,60,.3))}
.sk-tail,.wh-tail,.wf-tail{transform-box:fill-box;transform-origin:100% 50%}
.sk-tail{animation:wag .32s ease-in-out infinite alternate}
.wh-tail{animation:wag 2.4s ease-in-out infinite alternate}
.wf-tail{animation:wag .22s ease-in-out infinite alternate}
.wild:nth-child(2n) .wf-tail{animation-delay:-.1s}
@keyframes wag{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
.sk-open{display:none}.shark.chomp .sk-open{display:inline}.shark.chomp .sk-closed{display:none}
.whale{opacity:.5}
.ent.bottle{pointer-events:auto;cursor:pointer;z-index:7}
.ent.bottle:hover svg{filter:drop-shadow(0 0 6px #fff6b0)}
.fx.bite{font-size:20px;font-weight:800;color:#d62839;text-shadow:0 1px 0 #fff}
.bigbub{position:absolute;left:0;top:0;border-radius:50%;pointer-events:auto;cursor:pointer;z-index:7;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.95) 0 8%,rgba(255,255,255,.25) 9% 45%,rgba(140,210,255,.18) 46% 100%);border:1.5px solid rgba(120,200,255,.85);box-shadow:inset -3px -4px 8px rgba(90,170,230,.25)}
.popfx{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s) / -2);border-radius:50%;border:2px solid rgba(120,200,255,.9);pointer-events:none;animation:popr .35s ease-out forwards}
@keyframes popr{to{scale:1.8;opacity:0}}
.streak{position:absolute;width:var(--w);height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(110,180,240,.75),transparent);pointer-events:none;animation:streak 1.1s linear forwards}
@keyframes streak{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateX(var(--to));opacity:0}}
.toast{position:absolute;top:14px;left:50%;z-index:20;transform:translate(-50%,-24px);background:rgba(255,255,255,.97);color:#16324f;padding:8px 18px;border-radius:999px;font-size:14px;font-weight:600;box-shadow:0 6px 18px rgba(0,40,80,.22);opacity:0;transition:opacity .3s,transform .3s;white-space:nowrap;pointer-events:none}
.toast.show{opacity:1;transform:translate(-50%,0)}
.card{position:absolute;z-index:15;width:240px;background:#fffaf0;color:#3b2a12;border:2px solid #e8d3a8;border-radius:14px;padding:12px 16px 14px;box-shadow:0 10px 28px rgba(0,30,60,.3);font-size:14px;line-height:1.55;pointer-events:auto;animation:cardin .35s cubic-bezier(.3,1.4,.6,1)}
@keyframes cardin{from{transform:scale(.6);opacity:0}}
.card .ct{font-size:12px;font-weight:700;color:#9a7536;margin-bottom:4px}
.card .x{all:unset;position:absolute;top:6px;right:8px;cursor:pointer;font-size:12px;color:#9a7536;width:22px;height:22px;display:grid;place-items:center;border-radius:50%}
.card .x:hover{background:#f3e6c8}
${window.SEA_BASE_CSS}`;

  // ---------- DOM ----------
  const host = document.createElement('div');
  host.style.cssText = 'all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483646;';
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `<style>${PET_CSS}</style><div class="layer"></div>`;
  const layer = root.querySelector('.layer');

  // ---------- helpers ----------
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const now = () => performance.now() / 1000;
  const T = (el, v) => { if (el) el.style.transform = v; };
  const alive = () => { try { return !!chrome.runtime?.id; } catch { return false; } };
  const persist = () => { if (alive()) chrome.storage.local.set({ pets: S.pets }); };
  let persistTimer = 0;
  const persistSoon = () => { clearTimeout(persistTimer); persistTimer = setTimeout(persist, 800); };

  // สิ่งที่เหตุการณ์ใต้ทะเลบอกให้สัตว์เลี้ยงรู้: ฉลามอยู่ไหน กระแสน้ำแรงแค่ไหน มีอะไรน่ามอง ฟองอากาศที่ไล่ได้
  const world = { shark: null, current: 0, attention: null, bubbles: [] };

  let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
  addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });

  function spawn(cls, px, py, text = '', vars = {}) {
    const el = document.createElement('div');
    el.className = cls;
    el.textContent = text;
    el.style.left = px + 'px'; el.style.top = py + 'px';
    el.style.setProperty('--dx', rand(-18, 18).toFixed(0) + 'px');
    for (const k in vars) el.style.setProperty(k, vars[k]);
    el.addEventListener('animationend', () => el.remove());
    layer.appendChild(el);
  }

  // ---------- food ----------
  let foods = [];
  function dropFood(cx, cy, n) {
    const top = Math.max(10, cy - 70);
    for (let i = 0; i < n && foods.length < 24; i++) {
      const el = document.createElement('div');
      el.className = 'food';
      layer.appendChild(el);
      foods.push({ el, x: clamp(cx + rand(-90, 90), 10, innerWidth - 10), y: top - i * 22, s: rand(0, 6), landed: false, landedAt: 0 });
    }
    for (const c of pets.values()) c.nextWander = 0;
  }
  function removeFood(f) { f.el.remove(); foods = foods.filter(o => o !== f); }
  function updateFoods(t, k, H) {
    for (const f of foods) {
      if (!f.landed) {
        f.y += 1.1 * k; f.x += Math.sin(t * 2.6 + f.s) * .35 * k + world.current * .8 * k;
        f.x = clamp(f.x, 6, innerWidth - 6);
        if (f.y >= H - 7) { f.landed = true; f.landedAt = t; }
      }
      if (f.landed) f.y = H - 7;
      f.el.style.transform = `translate(${f.x}px,${f.y}px)`;
    }
    // ถ้าไม่มีลุงเสฉวน เศษอาหารจะละลายหายไปเองใน 1 นาที
    if (!cleaner) for (const f of foods.slice()) if (f.landed && t - f.landedAt > 60) removeFood(f);
  }

  // ---------- phrases ----------
  const SPECIES_LINES = {
    fish: ['ว่ายเร็วที่สุดในทะเล! 💨', 'ซ่อนในดอกไม้ทะเลดีกว่า~'],
    turtle: ['ช้า ๆ ได้พร้าเล่มงามนะ 🐢', 'อายุยืนเพราะใจเย็น~'],
    puffer: ['อย่าทำให้ตกใจนะ เดี๋ยวพอง! 🎈', 'กลมดิ๊กเลยใช่ไหม'],
    octo: ['มีแปดแขน กอดได้แปดที 🐙', 'พ่นหมึกเป็นนะ!'],
    jelly: ['ลอยไปเรื่อย ๆ ~', 'วิ้ง ๆ ✨'],
    crab: ['เดินข้างก็ถึงนะ 🦀', 'ก้ามสวยไหม?'],
  };
  function phrase(c) {
    const hr = new Date().getHours(), d = c.data;
    if (d.hunger < 30) return pick(['หิวจัง… ให้อาหารหน่อย 🥺', 'ท้องร้องแล้ว 🍤?', 'ชี้ที่ตัวเรา แล้วกด 🍤 ได้นะ']);
    if (hr >= 23 || hr < 5) return pick(['ดึกแล้วนะ ไปนอนกันเถอะ 😴', 'หาวววว~ 🥱']);
    if (hr >= 5 && hr < 10 && Math.random() < .3) return 'อรุณสวัสดิ์! ☀️';
    const lines = ['บลุบ บลุบ~ 🫧', `${d.name}อยู่ตรงนี้นะ`, 'ดื่มน้ำบ้างนะ 💧', 'พักสายตาสักแป๊บไหม 👀', 'สู้ ๆ นะ! 💪', 'ยิ้มหน่อยสิ 😊', ...SPECIES_LINES[c.def.anim]];
    if (pets.size > 1) lines.push('เพื่อนเยอะสนุกจัง 🫧', 'ไปเล่นกับเพื่อนดีกว่า~');
    return pick(lines);
  }

  // ---------- creature ----------
  const pets = new Map();
  let cleaner = null;

  class Critter {
    constructor(def, data, isCleaner = false) {
      this.isCleaner = isCleaner;
      this.data = data;
      const el = this.el = document.createElement('div');
      el.className = 'pet' + (isCleaner ? ' cleaner' : '');
      el.innerHTML = `<div class="say"></div><div class="tools"><span class="nm"></span>${isCleaner ? '' : '<button class="feed" title="โปรยอาหาร">🍤</button>'}</div><div class="flip"><div class="tilt"><div class="bob"></div></div></div>`;
      const g = s => el.querySelector(s);
      this.sayEl = g('.say'); this.nm = g('.nm'); this.flip = g('.flip'); this.tilt = g('.tilt'); this.bob = g('.bob');
      Object.assign(this, {
        x: 0, y: 0, vx: 0, vy: 0, dir: 1, tx: 0, ty: 0, nextWander: 0, burstUntil: 0,
        ph: rand(0, 6), q: rand(0, 6), thrust: 1, legAmp: 0, blinkAt: now() + rand(1, 4), blinkUntil: 0,
        pokeUntil: 0, shyUntil: 0, px: 0, py: 0, sayTimer: 0, lookAt: null, friend: null, hidden: false, zzAt: 0,
      });
      this.setDef(def);
      this.nm.textContent = isCleaner ? def.label : data.name;
      layer.appendChild(el);
      this.bind();
    }

    setDef(def) {
      this.def = def;
      this.w = def.w * S.size; this.h = def.h * S.size;
      this.el.style.width = this.w + 'px'; this.el.style.height = this.h + 'px';
      this.bob.innerHTML = def.svg;
      const svg = this.bob.firstElementChild;
      const q = s => [...svg.querySelectorAll(s)];
      this.P = {
        tail: q('.p-tail')[0], dorsal: q('.p-dorsal')[0], fins: q('.p-fin'), fl: q('.p-fl'), head: q('.p-head')[0],
        body: q('.p-body')[0], bell: q('.p-bell')[0], tents: q('.p-tent'), legs: q('.p-leg'), claws: q('.p-claw'),
        stalks: q('.p-stalk'), shell: q('.p-shell')[0], eyes: q('.sb-eye'), pupils: q('.sb-pupil'),
      };
      if (!def.flips) this.dir = 1;
      this.eyeS = 1;
    }

    place(W, H) {
      this.x = rand(40, Math.max(41, W - this.w - 40));
      this.y = this.def.mode === 'crawl' ? H - this.h - 2 : rand(60, Math.max(61, H - this.h - 60));
      this.tx = this.x; this.ty = this.y;
    }

    bind() {
      const el = this.el;
      el.addEventListener('click', e => e.stopPropagation());
      if (this.isCleaner) {
        el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); this.poke(); });
        return;
      }
      el.querySelector('.feed').addEventListener('click', e => { e.stopPropagation(); dropFood(this.x + this.w / 2, this.y, 3); });
      let down = null;
      el.addEventListener('pointerdown', e => {
        if (e.target.closest && e.target.closest('.tools')) return;
        e.preventDefault(); e.stopPropagation();
        down = { x: e.clientX, y: e.clientY, ox: this.x, oy: this.y };
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', e => {
        if (!down) return;
        const dx = e.clientX - down.x, dy = e.clientY - down.y;
        if (!this.dragging && Math.hypot(dx, dy) > 5) {
          this.dragging = true; el.classList.add('drag');
          if (this.def.anim === 'octo') this.ink();
          this.say(this.def.anim === 'octo' ? 'ปู๊ด! พ่นหมึกใส่ 💦' : 'ว้าาา~ 🌀', 1500);
        }
        if (this.dragging) { this.x = down.ox + dx; this.y = down.oy + dy; this.vx = this.vy = 0; }
      });
      const end = () => {
        if (!down) return;
        if (!this.dragging) this.poke();
        this.dragging = false; down = null; el.classList.remove('drag');
        this.tx = this.x; this.ty = this.y; this.nextWander = now() + 2.5;
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    }

    say(text, ms = 3500) {
      this.sayEl.textContent = text;
      this.sayEl.classList.add('show');
      clearTimeout(this.sayTimer);
      this.sayTimer = setTimeout(() => this.sayEl.classList.remove('show'), ms);
    }

    mouth() {
      const fx = this.dir > 0 ? this.def.mx : 1 - this.def.mx;
      return { x: this.x + fx * this.w, y: this.y + this.def.my * this.h };
    }

    applyMood() {
      if (!this.data) return;
      this.el.classList.toggle('hungry', this.data.hunger < 30);
      this.el.classList.toggle('starving', this.data.hunger <= 0);
    }

    flash(cls, ms) { this.el.classList.add(cls); clearTimeout(this['_' + cls]); this['_' + cls] = setTimeout(() => this.el.classList.remove(cls), ms); }

    hearts() {
      for (let i = 0; i < 3; i++)
        setTimeout(() => spawn('fx', this.x + this.w / 2 + rand(-20, 20), this.y + rand(0, 10), pick(['💖', '💕', '✨'])), i * 120);
    }

    ink() {
      for (let i = 0; i < 5; i++)
        spawn('ink', this.x + this.w / 2 + rand(-10, 10), this.y + this.h * .75, '', { '--dx': rand(-40, 40) + 'px', '--dy': rand(10, 50) + 'px' });
    }

    poke() {
      const t = now();
      this.pokeUntil = t + 1.3;
      if (this.isCleaner) {
        this.shyUntil = t + 1.8;
        this.setHidden(true);
        this.say(pick(['อุ๊ย! 🙈', 'ตกใจหมดเลย!', 'อย่าแกล้งลุงสิ~']), 1800);
        return;
      }
      this.data.happy = Math.min(100, this.data.happy + 6);
      persist();
      this.hearts(); this.flash('love', 1500);
      const a = this.def.anim;
      if (a === 'fish') this.tilt.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 650, easing: 'ease-in-out' });
      else if (a === 'puffer') this.tilt.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.38)', offset: .25 }, { transform: 'scale(1.38)', offset: .8 }, { transform: 'scale(1)' }], { duration: 1500, easing: 'ease-out' });
      else if (a === 'jelly') this.flash('glowing', 1400);
      else this.tilt.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-12px)' }, { transform: 'translateY(0)' }], { duration: 420, easing: 'ease-out' });
      const lines = { fish: 'หมุนติ้ว~ 🌀', turtle: 'อุ๊ย หดหัวก่อน 🐢', puffer: 'พองแล้ว! 🎈', octo: 'จั๊กจี้แปดแขนเลย 🐙', jelly: 'วิ้งงง ✨', crab: 'ไฮ้! 👋' };
      this.say(this.data.hunger < 30 ? 'ลูบหัวดีจัง แต่หิวอ่ะ 🥺' : pick([lines[a], 'ชอบจัง~ 💖', 'ฮิฮิ จั๊กจี้!', 'รักนะ! 💕']));
    }

    setHidden(v) { if (v !== this.hidden) { this.hidden = v; this.el.classList.toggle('hide', v); } }

    eat(f) {
      removeFood(f);
      this.flash('chomp', 230);
      this.bob.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12,.9)' }, { transform: 'scale(1)' }], { duration: 250 });
      if (this.isCleaner) {
        if (Math.random() < .25) this.say(pick(['เก็บกวาดเรียบร้อย ✨', 'ทะเลต้องสะอาด! 🧹', 'เศษอาหารอร่อยสุด~']), 2200);
        return;
      }
      const was = this.data.hunger;
      this.data.hunger = Math.min(100, this.data.hunger + 12);
      this.data.happy = Math.min(100, this.data.happy + 3);
      persist(); this.applyMood();
      if (this.data.hunger >= 97) this.say(was < 30 ? 'อิ่มแล้ว ขอบคุณมาก ๆ 💕' : 'อิ่มแปล้เลย 😋');
      else if (Math.random() < .3) this.say('งั่ม!', 900);
    }

    // เศษอาหารที่ตัวนี้ไปถึงได้ (ปากต้องลงไปถึงตำแหน่งอาหาร)
    pickFood(H) {
      const m = this.mouth(), lowest = H - this.h + this.def.my * this.h + 3;
      let best = null, bd = Infinity;
      for (const f of foods) {
        if (this.def.mode !== 'crawl' && f.y > lowest) continue;
        const d = Math.hypot(f.x - m.x, f.y - m.y);
        if (d < bd) { bd = d; best = f; }
      }
      return best;
    }

    // ตกใจตอนฉลามเข้าใกล้: แต่ละชนิดป้องกันตัวไม่เหมือนกัน
    react(t) {
      const a = this.def.anim;
      this.say(pick(['ฉลาม!! 😱', 'ช่วยด้วยยย', 'หนีเร็ว!', 'อย่ากินเรานะ 😭']), 2000);
      if (a === 'puffer') this.tilt.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)', offset: .12 }, { transform: 'scale(1.4)', offset: .88 }, { transform: 'scale(1)' }], { duration: 3500 });
      else if (a === 'octo') this.ink();
      else if (a === 'jelly') this.flash('glowing', 3000);
      else if (a === 'turtle' || a === 'crab') this.pokeUntil = t + 3;
      else if (a === 'fish') this.burstUntil = t + .8;
    }

    wander(t, W, H) {
      if (world.bubbles.length && Math.random() < .6) {
        const b = pick(world.bubbles);
        this.tx = b.x - this.w / 2; this.ty = b.y - this.h / 2; this.nextWander = t + rand(1.5, 3);
        return;
      }
      if (world.attention && Math.random() < .5) {
        this.tx = clamp(world.attention.x - this.w / 2 + rand(-120, 120), 0, W - this.w);
        this.ty = clamp(world.attention.y + rand(40, 140), 0, H - this.h);
        this.nextWander = t + rand(2, 5);
        return;
      }
      const r = Math.random(), others = [...pets.values()].filter(o => o !== this);
      if (r < .12) { this.tx = mouseX - this.w / 2 + rand(-60, 60); this.ty = mouseY - this.h / 2 + rand(-60, 60); }
      else if (r < .27 && others.length) { const o = pick(others); this.friend = o; this.tx = o.x + rand(-70, 70); this.ty = o.y + rand(-40, 40); }
      else {
        this.tx = rand(0, W - this.w);
        this.ty = this.def.anim === 'jelly' ? clamp(this.y + rand(-260, 160), 0, H - this.h) : rand(0, H - this.h);
      }
      if (this.def.anim === 'fish' && Math.random() < .3) this.burstUntil = t + .55;
      this.nextWander = t + rand(3, 9);
    }

    step(t, dt, W, H) {
      const k = dt * 60, d = this.def, data = this.data;
      if (!this.dragging) {
        let max = d.speed, food = null, flee = null;
        const threat = world.shark;
        if (threat) {
          const dx = this.x + this.w / 2 - threat.cx, dy = this.y + this.h / 2 - threat.cy, dist = Math.hypot(dx, dy) || 1;
          if (dist < 420) flee = { dx: dx / dist, dy: dy / dist };
        }
        if (!flee && data.hunger < 97) food = this.pickFood(H);
        this.lookAt = flee ? { x: threat.cx, y: threat.cy } : food;
        if (flee) {
          this.tx = clamp(this.x + flee.dx * 320, 0, W - this.w);
          this.ty = clamp(this.y + flee.dy * 240 + 60, 0, H - this.h);
          max *= 2.3;
          if (!this.scared) { this.scared = true; this.el.classList.add('scared'); this.react(t); }
        } else {
          if (this.scared && !threat) { this.scared = false; this.el.classList.remove('scared'); this.nextWander = 0; }
          if (food) {
            this.tx = food.x - (this.dir > 0 ? d.mx : 1 - d.mx) * this.w;
            this.ty = food.y - d.my * this.h;
            max *= 1.7;
          } else if (data.hunger <= 0) { this.ty = H - this.h; max *= .35; }
          else if (t > this.nextWander) this.wander(t, W, H);
        }
        if (data.hunger < 30 && !food && !flee) max *= .6;
        if (t < this.burstUntil) max *= 2.4;
        if (d.mode === 'crawl') this.ty = H - this.h - 2;

        // ไม่ว่ายทับกัน
        let sx = 0, sy = 0;
        for (const o of pets.values()) {
          if (o === this) continue;
          const dx = (this.x + this.w / 2) - (o.x + o.w / 2), dy = (this.y + this.h / 2) - (o.y + o.h / 2);
          const dist = Math.hypot(dx, dy) || 1, min = (this.w + o.w) * .38;
          if (dist < min) { const f = (min - dist) / min * .7; sx += dx / dist * f; sy += dy / dist * f; }
        }
        if (this.friend && Math.hypot(this.friend.x - this.x, this.friend.y - this.y) < (this.w + this.friend.w) * .7) {
          spawn('fx small', (this.x + this.friend.x + this.w) / 2, Math.min(this.y, this.friend.y), '💗');
          this.friend = null;
        }

        const dx = this.tx - this.x, dy = this.ty - this.y, dd = Math.hypot(dx, dy);
        let dvx = 0, dvy = 0;
        if (dd > 4) { const s = Math.min(max, dd * .04 + .2); dvx = dx / dd * s; dvy = dy / dd * s; }
        if (d.mode === 'pulse') { dvx *= this.thrust; dvy *= this.thrust; if (d.anim === 'jelly' && !food) dvy += .1; }
        dvx += sx; if (d.mode !== 'crawl') dvy += sy;
        const inr = Math.min(1, d.inertia * k);
        this.vx += (dvx - this.vx) * inr; this.vy += (dvy - this.vy) * inr;
        this.x += this.vx * k; this.y += this.vy * k;
        this.x += world.current * k * (d.mode === 'crawl' ? .25 : 1);

        if (food) { const m = this.mouth(); if (Math.hypot(food.x - m.x, food.y - m.y) < 14 * S.size + 8) this.eat(food); }
      }
      this.render(t, dt, W, H);
    }

    stepCleaner(t, dt, W, H) {
      const k = dt * 60, d = this.def;
      this.y = H - this.h - 1;
      let max = d.speed, food = null;
      const shy = t < this.shyUntil || !!world.shark;
      if (world.shark) this.setHidden(true);
      if (!shy) {
        const m = this.mouth();
        let bd = Infinity;
        for (const f of foods) if (f.landed && t - f.landedAt > .6) { const dd = Math.abs(f.x - m.x); if (dd < bd) { bd = dd; food = f; } }
        if (food) {
          this.setHidden(false); this.resting = false;
          this.tx = food.x - (this.dir > 0 ? d.mx : 1 - d.mx) * this.w; max *= 1.6;
        } else if (t > this.nextWander) {
          this.resting = Math.random() < .45;
          if (this.resting) { this.tx = this.x; this.setHidden(Math.random() < .5); }
          else { this.setHidden(false); this.tx = rand(0, W - this.w); }
          this.nextWander = t + rand(5, 14);
        }
        if (this.hidden && this.resting && t > this.zzAt) { spawn('fx small', this.x + this.w * .4, this.y, 'z'); this.zzAt = t + 2.5; }
      } else this.tx = this.x;
      this.lookAt = food;
      const dx = this.tx - this.x;
      const dvx = this.hidden || Math.abs(dx) < 3 ? 0 : Math.sign(dx) * Math.min(max, Math.abs(dx) * .04 + .15);
      this.vx += (dvx - this.vx) * Math.min(1, d.inertia * k); this.vy = 0;
      this.x += this.vx * k;
      if (food) { const m = this.mouth(); if (Math.abs(food.x - m.x) < 12 * S.size + 6) this.eat(food); }
      this.render(t, dt, W, H);
    }

    render(t, dt, W, H) {
      this.x = clamp(this.x, 0, Math.max(0, W - this.w));
      this.y = clamp(this.y, 0, Math.max(0, H - this.h));
      if (this.def.flips && Math.abs(this.vx) > .2) this.dir = Math.sign(this.vx);
      const ang = this.def.mode === 'swim' ? clamp(Math.atan2(this.vy, Math.abs(this.vx) + .01) * 28, -22, 22) : 0;
      this.el.style.transform = `translate(${this.x}px,${this.y}px)`;
      this.flip.style.transform = `scaleX(${this.dir})`;
      this.tilt.style.transform = `rotate(${ang}deg)`;
      this.el.classList.toggle('moving', Math.hypot(this.vx, this.vy) > .3);
      this.el.classList.toggle('low', this.y + this.h > H - 40);
      this.animate(t, dt);
    }

    // ขยับชิ้นส่วนแต่ละชิ้นตามความเร็วจริง ทำให้ว่ายเร็ว = กระพือเร็ว
    animate(t, dt) {
      const P = this.P, d = this.def;
      const v = clamp(Math.hypot(this.vx, this.vy) / d.speed, 0, 2.5), moving = v > .15, poked = t < this.pokeUntil;
      switch (d.anim) {
        case 'fish': {
          this.ph += dt * (6 + v * 10);
          T(P.tail, `rotate(${Math.sin(this.ph) * (9 + v * 14)}deg)`);
          T(P.dorsal, `skewX(${Math.sin(this.ph - 1) * (4 + v * 3)}deg)`);
          for (const f of P.fins) T(f, `rotate(${Math.sin(this.ph * 1.6) * 24 + 8}deg)`);
          break;
        }
        case 'turtle': {
          this.ph += dt * (1.5 + v * 2.6);
          const a = Math.sin(this.ph), b = Math.sin(this.ph + 1.3), amp = moving ? 1 : .45;
          const [bt, ft, bb, fb] = P.fl;
          T(ft, `rotate(${-a * 24 * amp}deg)`); T(fb, `rotate(${a * 24 * amp}deg)`);
          T(bt, `rotate(${-b * 10 * amp}deg)`); T(bb, `rotate(${b * 10 * amp}deg)`);
          T(P.head, poked ? 'translateX(-9px) scale(.92)' : `translate(${Math.sin(t * 1.3) * 1.2}px,${Math.sin(t * .9) * .8}px)`);
          break;
        }
        case 'puffer': {
          this.ph += dt * (11 + v * 8);
          for (const f of P.fins) T(f, `rotate(${Math.sin(this.ph) * 30}deg)`);
          T(P.tail, `rotate(${Math.sin(this.ph * .32) * (10 + v * 10)}deg)`);
          T(P.body, `scale(${1 + Math.sin(t * 2.2) * .018})`);
          break;
        }
        case 'octo': {
          this.q += dt * (moving ? 4.4 : 2.2) * (poked ? 2 : 1);
          const k = Math.max(0, Math.sin(this.q));
          this.thrust = .3 + 1.35 * k;
          T(P.bell, `scale(${1 + .05 * k},${1 - .1 * k})`);
          P.tents.forEach((el, i) => T(el, `rotate(${Math.sin(this.q - 1 - i * .7) * (poked ? 16 : 8) + (i - 1.5) * k * 7}deg)`));
          break;
        }
        case 'jelly': {
          this.q += dt * (moving ? 3.2 : 2);
          const s = Math.max(0, Math.sin(this.q)), k = s * Math.sqrt(s);
          this.thrust = .2 + 1.7 * k;
          T(P.bell, `scale(${1 + .08 * k},${1 - .13 * k})`);
          P.tents.forEach((el, i) => T(el, `rotate(${Math.sin(this.q - 1.4 - i * .45) * 7}deg) scaleY(${1 - .07 * k})`));
          break;
        }
        case 'crab': case 'hermit': {
          this.legAmp += ((moving ? 1 : 0) - this.legAmp) * Math.min(1, dt * 8);
          this.ph += dt * (4 + v * 12);
          P.legs.forEach((el, i) => T(el, `rotate(${Math.sin(this.ph + i * Math.PI / 2) * 14 * this.legAmp}deg)`));
          P.stalks.forEach((el, i) => T(el, `rotate(${Math.sin(t * 1.7 + i * 1.3) * 6}deg)`));
          P.claws.forEach((el, i) => {
            let a;
            if (poked && !this.isCleaner) a = Math.sin(t * 14 + i) * 18 - 18;
            else { const c = (t * .6 + i * .5) % 4; a = c < .25 ? -Math.sin(c / .25 * Math.PI) * 14 : 0; }
            T(el, `rotate(${i ? -a : a}deg)`);
          });
          if (P.shell) T(P.shell, `rotate(${Math.sin(this.ph * .5) * 2.5 * this.legAmp}deg)`);
          break;
        }
      }

      // กะพริบตา (บางครั้งกะพริบสองที) และตาปรือตอนหิวจนหมดแรง
      if (t > this.blinkAt) { this.blinkUntil = t + .13; this.blinkAt = t + (Math.random() < .2 ? .35 : rand(2.2, 6)); }
      const es = t < this.blinkUntil ? .1 : (this.data && this.data.hunger <= 0 ? .5 : 1);
      if (es !== this.eyeS) { this.eyeS = es; for (const e of P.eyes) e.style.transform = `scaleY(${es})`; }

      // ลูกตามองตามอาหาร หรือเมาส์ที่อยู่ใกล้ ๆ
      let gx = null, gy = null;
      if (this.lookAt) { gx = this.lookAt.x; gy = this.lookAt.y; }
      else if (Math.hypot(mouseX - (this.x + this.w / 2), mouseY - (this.y + this.h / 2)) < 320) { gx = mouseX; gy = mouseY; }
      else if (world.attention) { gx = world.attention.x; gy = world.attention.y; }
      let lx = 1.2, ly = 0;
      if (gx !== null) {
        const m = this.mouth(), dx = (gx - m.x) * this.dir, dy = gy - m.y, L = Math.hypot(dx, dy) || 1, off = Math.min(1.8, L / 30);
        lx = dx / L * off; ly = dy / L * off;
      }
      this.px += (lx - this.px) * .15; this.py += (ly - this.py) * .15;
      const pt = `translate(${this.px.toFixed(2)}px,${this.py.toFixed(2)}px)`;
      for (const p of P.pupils) p.style.transform = pt;
    }

    bubble() {
      if (this.def.mode === 'crawl' || this.dragging) return;
      const m = this.mouth();
      spawn('bub', m.x, m.y - 6);
    }

    destroy() {
      for (let i = 0; i < 6; i++) spawn('bub', this.x + this.w / 2 + rand(-20, 20), this.y + this.h / 2 + rand(-15, 15));
      this.el.remove();
    }
  }

  // ---------- underwater events ----------
  const ART = window.SEA_EVENT_ART;
  const anyPet = () => (pets.size ? pick([...pets.values()]) : null);

  const toastEl = document.createElement('div');
  toastEl.className = 'toast';
  layer.appendChild(toastEl);
  let toastTimer = 0;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3500);
  }

  function entity(svg, w, h, cls, behind = false) {
    const el = document.createElement('div');
    el.className = 'ent ' + cls;
    el.style.width = w + 'px'; el.style.height = h + 'px';
    el.innerHTML = `<div class="eflip">${svg}</div>`;
    if (behind) layer.prepend(el); else layer.appendChild(el);
    return {
      el, inner: el.firstElementChild, w, h, x: 0, y: 0, vx: 0, vy: 0, dir: 1,
      draw(rot = 0) {
        el.style.transform = `translate(${this.x}px,${this.y}px)`;
        this.inner.style.transform = `scaleX(${this.dir}) rotate(${rot}deg)`;
      },
      remove() { el.remove(); },
    };
  }

  // ฝูงปลาป่า: ว่ายตามหัวฝูง ส่ายตัวเบา ๆ และแตกฝูงหนีเมื่อฉลามเข้าใกล้
  function makeSchool(dir, cy, n, speed) {
    const W = innerWidth, colors = ['#4cc9f0', '#ffd166', '#90e0ef', '#a0e7a0', '#ffadad'];
    const base = pick(colors);
    const lead = { x: dir > 0 ? -40 : W + 40, y: cy };
    const fish = [];
    for (let i = 0; i < n; i++) {
      const e = entity(ART.wildFish(Math.random() < .8 ? base : pick(colors)), 34, 20, 'wild');
      Object.assign(e, { ox: -dir * rand(0, 170), oy: rand(-60, 60), ph: rand(0, 6), dead: false });
      e.x = lead.x + e.ox; e.y = lead.y + e.oy; e.dir = dir;
      fish.push(e);
    }
    return {
      fish, lead,
      update(t, k, threat) {
        lead.x += speed * dir * k;
        for (const f of fish) {
          if (f.dead) continue;
          const tx = lead.x + f.ox, ty = lead.y + f.oy + Math.sin(t * 2 + f.ph) * 8;
          let dvx = clamp((tx - f.x) * .05, -5, 5) + speed * dir * .6, dvy = clamp((ty - f.y) * .05, -4, 4);
          if (threat) {
            const dx = f.x - threat.cx, dy = f.y - threat.cy, d = Math.hypot(dx, dy) || 1;
            if (d < 170) { dvx += dx / d * 5; dvy += dy / d * 5; }
          }
          f.vx += (dvx - f.vx) * Math.min(1, .12 * k); f.vy += (dvy - f.vy) * Math.min(1, .12 * k);
          f.x += f.vx * k; f.y += f.vy * k;
          if (Math.abs(f.vx) > .3) f.dir = Math.sign(f.vx);
          f.draw(clamp(f.vy * 6, -25, 25));
        }
      },
      gone(W) { return fish.every(f => f.dead || (dir > 0 ? f.x > W + 60 : f.x < -100)); },
      remove() { for (const f of fish) f.remove(); },
    };
  }

  // 🦈 ฉลามไล่งับฝูงปลาป่า สัตว์เลี้ยงของเราตกใจหนี แต่ไม่โดนกิน
  const SHARK = { w: 230, h: 115, mx: .95, my: .6 };
  function startShark() {
    const W = innerWidth, H = innerHeight, dir = Math.random() < .5 ? 1 : -1;
    toast('🦈 ระวัง! ฉลามว่ายเข้ามาแล้ว');
    const school = makeSchool(dir, H * rand(.3, .55), 10, 2.2);
    const sh = entity(ART.shark, SHARK.w, SHARK.h, 'shark');
    sh.x = dir > 0 ? -SHARK.w - 160 : W + 160; sh.y = school.lead.y - SHARK.h / 2; sh.dir = dir;
    const t0 = now();
    let eaten = 0, leaving = false, entered = false, chompUntil = 0;
    setTimeout(() => anyPet()?.say('มีอะไรมาแน่ะ… 😨', 2500), 900);
    const mouthOf = () => ({ x: sh.x + (sh.dir > 0 ? SHARK.mx : 1 - SHARK.mx) * SHARK.w, y: sh.y + SHARK.my * SHARK.h });
    return {
      update(t, dt, W, H) {
        const k = dt * 60;
        world.shark = { cx: sh.x + SHARK.w / 2, cy: sh.y + SHARK.h / 2 };
        school.update(t, k, world.shark);
        let target = null, bd = Infinity;
        if (!leaving) {
          const m = mouthOf();
          for (const f of school.fish) {
            if (f.dead || f.x < -40 || f.x > W + 40) continue;
            const d = Math.hypot(f.x + 17 - m.x, f.y + 10 - m.y);
            if (d < bd) { bd = d; target = f; }
          }
          if (eaten >= 3 || t - t0 > 18 || (!target && entered)) { leaving = true; target = null; }
        }
        let tx, ty, sp = 3.3;
        if (!target) { tx = sh.dir > 0 ? W + 500 : -SHARK.w - 500; ty = sh.y; sp = leaving ? 4.2 : 3; }
        else { tx = target.x + 17 - (sh.dir > 0 ? SHARK.mx : 1 - SHARK.mx) * SHARK.w; ty = target.y + 10 - SHARK.my * SHARK.h; }
        const dx = tx - sh.x, dy = ty - sh.y, d = Math.hypot(dx, dy) || 1, ik = Math.min(1, .035 * k);
        sh.vx += (dx / d * sp - sh.vx) * ik; sh.vy += (dy / d * sp * .6 - sh.vy) * ik;
        sh.x += sh.vx * k; sh.y = clamp(sh.y + sh.vy * k, -20, H - SHARK.h + 20);
        if (Math.abs(sh.vx) > .5) sh.dir = Math.sign(sh.vx);
        if (target && bd < 30) {
          const m = mouthOf();
          target.dead = true; target.remove(); eaten++; chompUntil = t + .35;
          spawn('fx bite', m.x, m.y - 14, 'งับ!');
          for (let i = 0; i < 4; i++) spawn('bub', m.x + rand(-10, 10), m.y + rand(-10, 10));
        }
        sh.el.classList.toggle('chomp', t < chompUntil || (!!target && bd < 95));
        sh.draw(clamp(sh.vy * 4, -12, 12));
        if (sh.x > 0 && sh.x < W - SHARK.w) entered = true;
        if (leaving && entered && (sh.x > W + 200 || sh.x < -SHARK.w - 200)) return false;
        return t - t0 < 40;
      },
      end() {
        sh.remove(); school.remove(); world.shark = null;
        setTimeout(() => anyPet()?.say(pick(['รอดแล้ว 😮‍💨', 'น่ากลัวจัง… แต่ไม่เป็นไรแล้ว', 'ฉลามไปแล้ว เย้!'])), 600);
      },
    };
  }

  // 🐋 วาฬยักษ์ว่ายผ่านไกล ๆ ทุกตัวหันไปมอง
  function startWhale() {
    const W = innerWidth, H = innerHeight, dir = Math.random() < .5 ? 1 : -1;
    const ww = Math.min(560, W * .55), wh = ww * .4;
    toast('🐋 วาฬยักษ์ว่ายผ่านมาไกล ๆ');
    const e = entity(ART.whale, ww, wh, 'whale', true);
    e.x = dir > 0 ? -ww - 40 : W + 40; e.y = H * rand(.08, .25); e.dir = dir;
    const t0 = now();
    let spoutAt = 0, said = false;
    return {
      update(t, dt, W) {
        const k = dt * 60;
        e.x += dir * .9 * k; e.y += Math.sin(t * .5) * .15 * k;
        e.draw(Math.sin(t * .6) * 2);
        world.attention = { x: e.x + ww / 2, y: e.y + wh / 2 };
        if (t > spoutAt && e.x > 0 && e.x < W - ww) {
          spoutAt = t + 1.6;
          const hx = e.x + (dir > 0 ? ww * .8 : ww * .2);
          for (let i = 0; i < 3; i++) spawn('bub', hx + rand(-8, 8), e.y + wh * .12);
        }
        if (!said && t - t0 > 4) { said = true; anyPet()?.say(pick(['ว้าว วาฬ! ตัวใหญ่จัง 🐋', 'สวัสดีคุณวาฬ~ 👋', 'วาฬร้องเพลงเพราะจัง 🎵'])); }
        return dir > 0 ? e.x < W + 60 : e.x > -ww - 60;
      },
      end() { e.remove(); world.attention = null; },
    };
  }

  // 🐟 ฝูงปลาเพื่อนบ้านว่ายผ่าน (ไม่มีฉลาม)
  function startSchool() {
    const H = innerHeight, dir = Math.random() < .5 ? 1 : -1;
    toast('🐟 ฝูงปลาเพื่อนบ้านว่ายผ่านมา');
    const s = makeSchool(dir, H * rand(.25, .7), 14, 1.8);
    const t0 = now();
    let said = false;
    return {
      update(t, dt, W) {
        s.update(t, dt * 60, null);
        world.attention = { x: s.lead.x, y: s.lead.y };
        if (!said && t - t0 > 2.5) { said = true; anyPet()?.say(pick(['เพื่อนใหม่! 🐟', 'ว่ายไปไหนกันจ๊ะ~', 'ขอไปด้วยคน!'])); }
        return !s.gone(W) && t - t0 < 40;
      },
      end() { s.remove(); world.attention = null; },
    };
  }

  // 🫧 ฟองอากาศลอยขึ้นเต็มจอ คลิกให้แตกได้ สัตว์เลี้ยงก็ไล่งับฟอง
  function startBubbles() {
    toast('🫧 ฟองอากาศลอยเต็มเลย! คลิกให้แตกดูสิ');
    const t0 = now(), TOTAL = 26;
    let spawned = 0, popped = 0;
    const drop = b => { b.done = true; b.el.remove(); world.bubbles = world.bubbles.filter(o => o !== b); };
    const pop = (b, byUser) => {
      if (b.done) return;
      drop(b);
      spawn('popfx', b.x, b.y, '', { '--s': b.r + 'px' });
      popped++;
      if (byUser) { for (const p of S.pets) p.happy = Math.min(100, p.happy + 1); persistSoon(); }
    };
    const add = () => {
      const r = rand(16, 42), el = document.createElement('div');
      el.className = 'bigbub';
      el.style.width = el.style.height = r + 'px';
      layer.appendChild(el);
      const b = { el, r, x: rand(20, innerWidth - 20), y: innerHeight + r, vy: rand(.8, 1.8), ph: rand(0, 6), done: false };
      el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); pop(b, true); });
      world.bubbles.push(b);
      spawned++;
    };
    return {
      update(t, dt) {
        const k = dt * 60;
        while (spawned < TOTAL && (t - t0) * 5 > spawned) add();
        for (const b of world.bubbles.slice()) {
          b.y -= b.vy * k; b.x += Math.sin(t * 1.5 + b.ph) * .5 * k;
          b.el.style.transform = `translate(${b.x - b.r / 2}px,${b.y - b.r / 2}px)`;
          if (b.y < -b.r) { drop(b); continue; }
          for (const c of pets.values()) {
            const m = c.mouth();
            if (Math.hypot(m.x - b.x, m.y - b.y) < b.r / 2 + 8) { pop(b, false); if (Math.random() < .3) c.say('ปุ๊! 🫧', 900); break; }
          }
        }
        return spawned < TOTAL || world.bubbles.length > 0;
      },
      end() {
        for (const b of world.bubbles) b.el.remove();
        world.bubbles = [];
        if (popped >= 10) anyPet()?.say(`แตกไป ${popped} ลูก สนุกจัง! 🫧`);
      },
    };
  }

  // 🌊 กระแสน้ำพัดทุกอย่างไปทางเดียว ค่อย ๆ แรงขึ้นแล้วสงบลง
  function startCurrent() {
    const dir = Math.random() < .5 ? 1 : -1, D = 7, t0 = now();
    toast(dir > 0 ? '🌊 กระแสน้ำแรงพัดไปทางขวา!' : '🌊 กระแสน้ำแรงพัดไปทางซ้าย!');
    let streakAt = 0, said = false;
    return {
      update(t, dt, W, H) {
        const p = (t - t0) / D;
        if (p >= 1) return false;
        world.current = dir * 2.4 * Math.sin(Math.PI * p);
        if (t > streakAt) {
          streakAt = t + .07;
          const len = rand(60, 160);
          spawn('streak', dir > 0 ? -len : W, rand(10, H - 10), '', { '--w': len + 'px', '--to': (dir > 0 ? W + len * 2 : -W - len * 2) + 'px' });
        }
        if (!said && p > .2) { said = true; anyPet()?.say(pick(['ว้ายยย ปลิวว~ 🌀', 'จับไว้ให้แน่น!', 'โอ๊ะ น้ำแรงมาก!'])); }
        return true;
      },
      end() { world.current = 0; },
    };
  }

  // 🍾 ขวดข้อความจมลงมา คลิกเปิดอ่านได้ ทุกตัวมีความสุขขึ้น
  function startBottle() {
    toast('🍾 มีขวดลอยมา… ข้างในมีอะไรนะ?');
    const e = entity(ART.bottle, 34, 52, 'bottle');
    e.el.title = 'คลิกเพื่อเปิดขวด';
    e.x = rand(80, innerWidth - 120); e.y = -60;
    let landedAt = 0, opened = false, closed = false, closeAt = 0, sparkAt = 0, card = null;
    const open = () => {
      opened = true;
      e.el.style.opacity = '.5';
      for (const p of S.pets) p.happy = Math.min(100, p.happy + 5);
      persist();
      for (const c of pets.values()) c.hearts();
      card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = '<button class="x" title="ปิด">✕</button><div class="ct">📜 ข้อความในขวด</div><div class="cm"></div>';
      card.querySelector('.cm').textContent = pick(window.SEA_BOTTLE_MESSAGES);
      card.style.left = clamp(e.x - 100, 10, innerWidth - 260) + 'px';
      card.style.top = Math.max(10, innerHeight - 230) + 'px';
      card.addEventListener('pointerdown', ev => ev.stopPropagation());
      card.querySelector('.x').addEventListener('click', ev => { ev.stopPropagation(); closed = true; });
      layer.appendChild(card);
      closeAt = now() + 25;
    };
    e.el.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); if (!opened) open(); });
    e.el.addEventListener('click', ev => ev.stopPropagation());
    return {
      update(t, dt, W, H) {
        const floor = H - 56;
        if (e.y < floor) { e.y = Math.min(floor, e.y + .9 * dt * 60); if (e.y >= floor) landedAt = t; }
        e.draw(e.y < floor ? Math.sin(t * 2) * 18 : 72 + Math.sin(t * 1.2) * 2);
        if (!opened && t > sparkAt) { sparkAt = t + 1.2; spawn('fx small', e.x + 17 + rand(-14, 14), e.y + rand(0, 20), '✨'); }
        if (opened) return !closed && t < closeAt;
        return !(landedAt && t - landedAt > 90);
      },
      end() { e.remove(); card?.remove(); },
    };
  }

  const EVENTS = { shark: startShark, whale: startWhale, school: startSchool, bubbles: startBubbles, current: startCurrent, bottle: startBottle };
  const WEIGHTS = [['shark', 22], ['whale', 16], ['school', 18], ['bubbles', 16], ['current', 14], ['bottle', 14]];
  let ev = null, nextEventAt = now() + rand(90, 240);

  function runEvent(type) {
    if (!EVENTS[type]) return;
    if (ev) { ev.end(); ev = null; }
    ev = EVENTS[type]();
    for (const c of pets.values()) c.nextWander = 0;
  }
  function randomEvent() {
    let r = Math.random() * 100;
    for (const [id, w] of WEIGHTS) if ((r -= w) < 0) return id;
    return 'school';
  }

  // สุ่มเหตุการณ์ทุก 4–9 นาที เฉพาะแท็บที่กำลังใช้งาน
  setInterval(() => {
    if (ev || S.events === false || !S.enabled || document.hidden || !document.hasFocus()) return;
    if (now() > nextEventAt) runEvent(randomEvent());
  }, 5000);

  // ---------- sync with storage ----------
  function syncPets(greet) {
    const W = innerWidth, H = innerHeight, ids = new Set();
    for (const p of S.pets) {
      ids.add(p.id);
      const def = SP[p.species] || SP.clownfish;
      let c = pets.get(p.id);
      if (!c) {
        c = new Critter(def, p);
        c.place(W, H);
        pets.set(p.id, c);
        if (greet) setTimeout(() => c.say(`สวัสดี! เราชื่อ${p.name} 🫧`), 400);
      } else {
        c.data = p;
        if (c.def !== def) c.setDef(def);
        c.nm.textContent = p.name;
      }
      c.applyMood();
    }
    for (const [id, c] of pets) if (!ids.has(id)) { c.destroy(); pets.delete(id); }
  }

  function syncCleaner() {
    const want = S.cleaner !== false;
    if (want && !cleaner) {
      cleaner = new Critter(CLEANER, null, true);
      cleaner.place(innerWidth, innerHeight);
    } else if (!want && cleaner) { cleaner.destroy(); cleaner = null; }
  }

  function resizeAll() {
    for (const c of pets.values()) c.setDef(c.def);
    if (cleaner) cleaner.setDef(cleaner.def);
  }

  // ---------- loop ----------
  let last = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    const hidden = !S.enabled || document.fullscreenElement;
    host.style.display = hidden ? 'none' : '';
    const t = ms / 1000, dt = Math.min(.05, last ? (ms - last) / 1000 : .016);
    last = ms;
    if (hidden) return;
    const W = innerWidth, H = innerHeight;
    updateFoods(t, dt * 60, H);
    if (ev && !ev.update(t, dt, W, H)) { ev.end(); ev = null; nextEventAt = now() + rand(240, 540); }
    for (const c of pets.values()) c.step(t, dt, W, H);
    if (cleaner) cleaner.stepCleaner(t, dt, W, H);
  }

  // ---------- timers ----------
  setInterval(() => {
    if (!S.enabled || document.hidden) return;
    for (const c of pets.values()) if (Math.random() < .35) c.bubble();
  }, 2500);

  setInterval(() => {
    if (!S.enabled || document.hidden || !pets.size || Math.random() < .4) return;
    const c = pick([...pets.values()]);
    c.say(phrase(c));
  }, 40000);

  // ความหิวลดลงเฉพาะตอนแท็บนี้ถูกใช้งานอยู่ (กันนับซ้ำหลายแท็บ)
  let focusMinutes = 0;
  setInterval(() => {
    if (!alive() || document.hidden || !document.hasFocus()) return;
    focusMinutes++;
    for (const p of S.pets) {
      p.hunger = Math.max(0, p.hunger - 1);
      p.happy = Math.max(0, p.happy - (p.hunger < 30 ? 1.5 : .4));
    }
    persist();
    for (const c of pets.values()) c.applyMood();
    if (S.enabled && focusMinutes % 50 === 0 && pets.size)
      pick([...pets.values()]).say('ใช้คอมมา 50 นาทีแล้ว ลุกยืดเส้นหน่อยไหม? 🙆', 6000);
  }, 60000);

  // ---------- start ----------
  chrome.storage.local.get(null, v => {
    S = { ...window.SEA_DEFAULTS, ...v };
    S.pets = window.SEA_normalizePets(v);
    if (!Array.isArray(v.pets)) persist();
    document.documentElement.appendChild(host);
    syncPets(false);
    syncCleaner();
    requestAnimationFrame(frame);
    setTimeout(() => {
      const first = pets.values().next().value;
      if (S.enabled && first) first.say(first.data.hunger < 30 ? 'หิวจัง… 🥺' : pets.size > 1 ? 'หวัดดี! พวกเรามาแล้ว 🫧' : `หวัดดี! ${first.data.name}มาแล้ว 🫧`);
    }, 1200);
  });

  chrome.storage.onChanged.addListener((ch, area) => {
    if (area !== 'local') return;
    const oldFeed = S.feedReq;
    for (const k in ch) S[k] = ch[k].newValue;
    if (ch.pets) { S.pets = Array.isArray(S.pets) ? S.pets : []; syncPets(true); }
    if (ch.size) resizeAll();
    if (ch.cleaner) syncCleaner();
    if (ch.eventReq && S.eventReq && !document.hidden && S.enabled) runEvent(S.eventReq.type);
    if (ch.feedReq && S.feedReq > (oldFeed || 0) && !document.hidden && S.enabled) {
      const n = pets.size || 1;
      for (const c of pets.values()) dropFood(c.x + c.w / 2, c.y, n > 3 ? 1 : 2);
    }
  });
})();
