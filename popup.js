// สำหรับ test.html เท่านั้น: ใช้ storage จำลองของหน้าแม่
try { if (!(window.chrome && chrome.storage) && parent !== window) window.chrome = parent.chrome; } catch {}

const SP = window.SEA_SPECIES, MAX = window.SEA_MAX_PETS;
let S = { ...window.SEA_DEFAULTS, pets: [] };
const $ = id => document.getElementById(id);

document.head.insertAdjacentHTML('beforeend', `<style>${window.SEA_BASE_CSS}${window.SEA_IDLE_CSS}</style>`);

function save(patch) {
  Object.assign(S, patch);
  chrome.storage.local.set(patch);
  render();
}
const savePets = () => save({ pets: S.pets.map(p => ({ ...p })) });

const barColor = v => v >= 60 ? '#5ee0c8' : v >= 30 ? '#ffd166' : '#ff6b6b';
function moodOf(p) {
  if (p.hunger <= 0) return 'หิวจนหมดแรง 😵';
  if (p.hunger < 30) return 'หิวแล้ว 🥺';
  if (p.happy < 30) return 'เหงา 😔';
  if (p.hunger > 75 && p.happy > 75) return 'แฮปปี้ 😊';
  return 'สบายดี 🫧';
}
function summary() {
  const hungry = S.pets.filter(p => p.hunger < 30);
  if (hungry.length) return `${hungry.map(p => p.name).join(', ')} หิวแล้ว ให้อาหารหน่อยนะ 🍤`;
  if (S.pets.every(p => p.hunger > 75 && p.happy > 75)) return 'ทุกตัวอิ่มและมีความสุข 😊';
  return 'ทุกตัวสบายดี 🫧';
}
function newName() {
  const used = new Set(S.pets.map(p => p.name));
  const free = window.SEA_NAMES.filter(n => !used.has(n));
  return free.length ? free[Math.floor(Math.random() * free.length)] : 'น้อง' + (S.pets.length + 1);
}

let shown = '';
function build() {
  $('stage').innerHTML = S.pets.map(p => `<div class="pv" data-id="${p.id}">${(SP[p.species] || SP.clownfish).svg}</div>`).join('');
  $('list').innerHTML = '';
  for (const p of S.pets) {
    const sp = SP[p.species] || SP.clownfish;
    const row = document.createElement('div');
    row.className = 'row'; row.dataset.id = p.id;
    row.innerHTML = `<div class="mini">${sp.svg}</div>
      <div><input maxlength="16" aria-label="ชื่อ"><div class="sp"></div>
      <div class="bars"><div class="bar">🍤<div class="track"><div class="fill h"></div></div></div><div class="bar">💖<div class="track"><div class="fill j"></div></div></div></div></div>
      <button class="rm" title="ปล่อยกลับทะเล">✕</button>`;
    const input = row.querySelector('input');
    input.value = p.name;
    input.oninput = () => { const me = S.pets.find(o => o.id === p.id); if (me) { me.name = input.value.trim() || 'บุ๋ง'; savePets(); } };
    const rm = row.querySelector('.rm');
    rm.onclick = () => {
      if (!rm.classList.contains('sure')) {
        rm.classList.add('sure'); rm.textContent = 'ปล่อย?';
        setTimeout(() => { rm.classList.remove('sure'); rm.textContent = '✕'; }, 2500);
        return;
      }
      S.pets = S.pets.filter(o => o.id !== p.id);
      savePets();
    };
    $('list').appendChild(row);
  }
}

function render() {
  const key = S.pets.map(p => p.id + ':' + p.species).join(',');
  if (key !== shown) { build(); shown = key; }
  for (const p of S.pets) {
    const row = document.querySelector(`.row[data-id="${p.id}"]`);
    if (!row) continue;
    const input = row.querySelector('input');
    if (document.activeElement !== input) input.value = p.name;
    row.querySelector('.sp').textContent = `${(SP[p.species] || SP.clownfish).label} · ${moodOf(p)}`;
    for (const [cls, v] of [['.h', p.hunger], ['.j', p.happy]]) {
      const f = row.querySelector(cls);
      f.style.width = Math.round(v) + '%';
      f.style.background = barColor(v);
    }
    row.querySelector('.rm').disabled = S.pets.length <= 1;
    row.querySelector('.mini').classList.toggle('hungry', p.hunger < 30);
    document.querySelector(`.pv[data-id="${p.id}"]`)?.classList.toggle('hungry', p.hunger < 30);
  }
  $('count').textContent = `${S.pets.length}/${MAX}`;
  $('slots').textContent = S.pets.length >= MAX ? 'ตู้เต็มแล้ว' : `ว่างอีก ${MAX - S.pets.length} ที่`;
  for (const b of $('grid').children) b.disabled = S.pets.length >= MAX;
  $('mood').textContent = summary();
  $('enabled').checked = S.enabled;
  $('cleaner').checked = S.cleaner !== false;
  $('events').checked = S.events !== false;
  $('size').value = S.size;
}

for (const [id, sp] of Object.entries(SP)) {
  const b = document.createElement('button');
  b.innerHTML = sp.svg + sp.label;
  b.title = `รับ${sp.label}มาเลี้ยง`;
  b.onclick = () => {
    if (S.pets.length >= MAX) return;
    S.pets = [...S.pets, { id: 'p' + Date.now().toString(36), species: id, name: newName(), hunger: 80, happy: 80 }];
    savePets();
  };
  $('grid').appendChild(b);
}
$('cleanerPv').innerHTML = window.SEA_CLEANER.svg;

for (const e of window.SEA_EVENTS) {
  const b = document.createElement('button');
  b.innerHTML = `<b>${e.icon}</b>${e.label}`;
  b.onclick = () => save({ eventReq: { type: e.id, at: Date.now() } });
  $('evgrid').appendChild(b);
}
$('events').onchange = e => save({ events: e.target.checked });

$('enabled').onchange = e => save({ enabled: e.target.checked });
$('cleaner').onchange = e => save({ cleaner: e.target.checked });
$('size').oninput = e => save({ size: +e.target.value });
$('feed').onclick = () => {
  save({ feedReq: Date.now() });
  $('feed').textContent = 'โปรยแล้ว! ดูที่หน้าเว็บเลย ✨';
  setTimeout(() => ($('feed').textContent = 'โปรยอาหารให้ทุกตัว 🍤'), 1600);
};

chrome.storage.local.get(null, v => {
  S = { ...window.SEA_DEFAULTS, ...v };
  S.pets = window.SEA_normalizePets(v);
  if (!Array.isArray(v.pets)) chrome.storage.local.set({ pets: S.pets });
  render();
});
chrome.storage.onChanged.addListener((ch, area) => {
  if (area !== 'local') return;
  for (const k in ch) S[k] = ch[k].newValue;
  if (!Array.isArray(S.pets)) S.pets = [];
  render();
});
