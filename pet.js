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
        f.y += 1.1 * k; f.x += Math.sin(t * 2.6 + f.s) * .35 * k;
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

    wander(t, W, H) {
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
        let max = d.speed, food = null;
        if (data.hunger < 97) food = this.pickFood(H);
        this.lookAt = food;
        if (food) {
          this.tx = food.x - (this.dir > 0 ? d.mx : 1 - d.mx) * this.w;
          this.ty = food.y - d.my * this.h;
          max *= 1.7;
        } else if (data.hunger <= 0) { this.ty = H - this.h; max *= .35; }
        else if (t > this.nextWander) this.wander(t, W, H);
        if (data.hunger < 30 && !food) max *= .6;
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

        if (food) { const m = this.mouth(); if (Math.hypot(food.x - m.x, food.y - m.y) < 14 * S.size + 8) this.eat(food); }
      }
      this.render(t, dt, W, H);
    }

    stepCleaner(t, dt, W, H) {
      const k = dt * 60, d = this.def;
      this.y = H - this.h - 1;
      let max = d.speed, food = null;
      const shy = t < this.shyUntil;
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
    if (ch.feedReq && S.feedReq > (oldFeed || 0) && !document.hidden && S.enabled) {
      const n = pets.size || 1;
      for (const c of pets.values()) dropFood(c.x + c.w / 2, c.y, n > 3 ? 1 : 2);
    }
  });
})();
