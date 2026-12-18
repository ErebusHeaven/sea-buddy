// รูปร่างสัตว์ทะเลแต่ละตัว (SVG หันขวา) แยกชิ้นส่วนที่ขยับได้ด้วย class p-* ให้ pet.js ขยับทีละชิ้น
(() => {
  const O = '#1f2a44'; // สีเส้นขอบ
  const PINK = '#ff6b8b';
  const sw = `stroke="${O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;

  // ตากลมโต: ตาขาว + ลูกตา (ขยับตามของที่มอง) + ประกายสองจุด
  const eye = (cx, cy, r, pr) => `<g class="sb-eye"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${O}" stroke-width="2"/><g class="sb-pupil"><circle cx="${cx + r * .18}" cy="${cy + r * .08}" r="${pr}" fill="${O}"/><circle cx="${cx + r * .18 + pr * .4}" cy="${cy - pr * .4}" r="${pr * .38}" fill="#fff"/><circle cx="${cx + r * .18 - pr * .35}" cy="${cy + pr * .5}" r="${pr * .18}" fill="#fff"/></g></g>`;
  const dotEye = (cx, cy, r) => `<g class="sb-eye"><g class="sb-pupil"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${O}"/><circle cx="${cx + r * .35}" cy="${cy - r * .35}" r="${r * .36}" fill="#fff"/></g></g>`;
  const cheek = (cx, cy, r) => `<ellipse class="sb-cheek" cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .72}" fill="${PINK}" opacity=".45"/>`;
  // ปากสามแบบ: ยิ้ม / เศร้า (ตอนหิว) / อ้าปากงับ (ตอนกิน)
  const mouths = (x, y, w, o) =>
    `<path class="sb-m-happy" d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y - .5}" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` +
    `<path class="sb-m-sad" d="M${x - w} ${y + 2.5} Q${x} ${y - w * .6} ${x + w} ${y + 2.5}" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/>` +
    `<ellipse class="sb-m-open" cx="${x}" cy="${y + 1}" rx="${o}" ry="${o * 1.15}" fill="#8a2238" stroke="${O}" stroke-width="1.8"/>`;

  const clownfish = `<svg viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg">
<defs><clipPath id="sb-cf-clip"><ellipse cx="52" cy="36" rx="34" ry="22"/></clipPath></defs>
<path class="pp p-tail" d="M22 36 L4 17 Q11 36 4 55 Z" fill="#ff7b22" ${sw}/>
<path class="pp p-dorsal" d="M36 17 Q52 0 70 16" fill="#ff7b22" ${sw}/>
<path d="M44 56 Q50 68 60 57" fill="#ff7b22" ${sw}/>
<ellipse cx="52" cy="36" rx="34" ry="22" fill="#ff7b22"/>
<ellipse cx="54" cy="45" rx="24" ry="9" fill="#ffa057" opacity=".55"/>
<g clip-path="url(#sb-cf-clip)" stroke="${O}" stroke-width="2" fill="#fff"><path d="M20 8 Q17 36 20 64 L27 64 Q24 36 27 8 Z"/><path d="M38 6 Q33 36 38 66 L47 66 Q42 36 47 6 Z"/><path d="M62 6 Q57 36 62 66 L69 66 Q64 36 69 6 Z"/></g>
<ellipse cx="52" cy="36" rx="34" ry="22" fill="none" ${sw}/>
<path class="pp p-fin" d="M50 38 Q41 46 46 55 Q55 51 55 41 Z" fill="#ff9a4d" ${sw}/>
${eye(76, 29, 7.5, 4.2)}
${cheek(72, 42, 3.4)}
${mouths(84, 43, 3.6, 2.6)}
</svg>`;

  const turtle = `<svg viewBox="0 0 112 76" xmlns="http://www.w3.org/2000/svg">
<path class="pp p-fl" style="transform-origin:100% 100%" d="M38 22 Q30 6 18 8 Q24 18 34 28Z" fill="#8fd47f" ${sw}/>
<path class="pp p-fl" style="transform-origin:0% 100%" d="M70 22 Q76 2 94 4 Q88 18 76 28Z" fill="#8fd47f" ${sw}/>
<path class="pp p-fl" style="transform-origin:100% 0%" d="M38 54 Q30 70 18 68 Q24 58 34 48Z" fill="#8fd47f" ${sw}/>
<path class="pp p-fl" style="transform-origin:0% 0%" d="M70 54 Q78 74 96 72 Q88 58 76 48Z" fill="#8fd47f" ${sw}/>
<path d="M24 38 L11 36 L24 44Z" fill="#8fd47f" ${sw}/>
<g class="pp p-head"><ellipse cx="92" cy="37" rx="14" ry="12" fill="#8fd47f" ${sw}/>${eye(96, 32, 5.4, 3)}${cheek(91, 43, 2.8)}${mouths(101, 42, 3, 2.2)}</g>
<ellipse cx="55" cy="38" rx="33" ry="23" fill="#3f9b5a"/>
<path d="M46 29 L40 18 M64 29 L70 18 M71 38 L87 38 M64 47 L70 58 M46 47 L40 58 M39 38 L23 38" stroke="#2c6e40" stroke-width="2"/>
<path d="M46 29 L64 29 L71 38 L64 47 L46 47 L39 38Z" fill="#6cc785" stroke="#2c6e40" stroke-width="2" stroke-linejoin="round"/>
<path d="M34 25 Q44 17 58 16" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="55" cy="38" rx="33" ry="23" fill="none" ${sw}/>
</svg>`;

  const puffer = (() => {
    const cx = 50, cy = 42, r = 27;
    const p = (a, rad) => `${(cx + Math.cos(a * Math.PI / 180) * rad).toFixed(1)},${(cy + Math.sin(a * Math.PI / 180) * rad).toFixed(1)}`;
    let spikes = '';
    for (let a = 36; a <= 324; a += 24) {
      if (a === 180) continue;
      spikes += `<polygon points="${p(a - 7, r - 2)} ${p(a, r + 9)} ${p(a + 7, r - 2)}" fill="#f2b705" ${sw}/>`;
    }
    return `<svg viewBox="0 0 100 84" xmlns="http://www.w3.org/2000/svg">
<path class="pp p-tail" d="M27 42 L8 28 Q13 42 8 56 Z" fill="#f2b705" ${sw}/>
<g class="pp p-body">${spikes}
<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffd23f" ${sw}/>
<ellipse cx="50" cy="57" rx="18" ry="8.5" fill="#fff3c4"/>
<circle cx="38" cy="30" r="2.2" fill="#c98a00"/><circle cx="46" cy="24" r="1.8" fill="#c98a00"/><circle cx="34" cy="40" r="1.8" fill="#c98a00"/><circle cx="42" cy="34" r="1.3" fill="#c98a00"/>
</g>
<path class="pp p-fin" style="transform-origin:100% 0%" d="M47 45 Q37 51 42 60 Q51 56 52 46Z" fill="#f2b705" ${sw}/>
${eye(63, 35, 9.5, 5)}
${cheek(60, 50, 3.8)}
<ellipse class="sb-m-happy" cx="77" cy="47" rx="3.2" ry="2.8" fill="#ff8fab" stroke="${O}" stroke-width="2"/>
<path class="sb-m-sad" d="M73 50 Q77 46 81 50" fill="none" stroke="${O}" stroke-width="2" stroke-linecap="round"/>
<ellipse class="sb-m-open" cx="77" cy="47" rx="4.2" ry="4.8" fill="#8a2238" stroke="${O}" stroke-width="1.8"/>
</svg>`;
  })();

  const octopus = (() => {
    const tent = x => `<g class="pp p-tent"><path d="M${x - 6} 52 Q${x - 11} 72 ${x - 2} 88 Q${x + 5} 93 ${x + 4} 84 Q${x} 70 ${x + 6} 52Z" fill="#c77dff" ${sw}/><circle cx="${x - 3.5}" cy="70" r="1.7" fill="#efd6ff"/><circle cx="${x - 1.5}" cy="79" r="1.4" fill="#efd6ff"/></g>`;
    return `<svg viewBox="0 0 100 96" xmlns="http://www.w3.org/2000/svg">
${[30, 44, 58, 72].map(tent).join('')}
<g class="pp p-bell">
<path d="M18 56 Q14 8 50 8 Q86 8 82 56 Q50 66 18 56Z" fill="#c77dff" ${sw}/>
<ellipse cx="36" cy="21" rx="9" ry="5" fill="#fff" opacity=".35"/>
<circle cx="58" cy="18" r="2.4" fill="#a95ee6"/><circle cx="66" cy="24" r="1.8" fill="#a95ee6"/><circle cx="26" cy="34" r="1.8" fill="#a95ee6"/>
${eye(38, 40, 7.5, 4)}${eye(62, 40, 7.5, 4)}
${cheek(27, 50, 4)}${cheek(73, 50, 4)}
${mouths(50, 51, 4.5, 2.8)}
</g>
</svg>`;
  })();

  const jellyfish = (() => {
    const thin = x => `<path class="pp p-tent" d="M${x} 50 q -6 12 0 24 q 6 12 0 24 q -4 8 0 14" fill="none" stroke="#ff8fcf" stroke-width="3" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 100 114" xmlns="http://www.w3.org/2000/svg">
${[30, 43, 57, 70].map(thin).join('')}
<path class="pp p-tent" d="M43 50 Q36 72 47 92 Q55 72 50 50Z" fill="#ffc2e6" opacity=".85"/>
<path class="pp p-tent" d="M50 50 Q46 70 55 86 Q62 68 57 50Z" fill="#ffd6ee" opacity=".85"/>
<g class="pp p-bell">
<path d="M16 52 Q14 8 50 8 Q86 8 84 52 Q76 47 67 53 Q58 47 50 53 Q42 47 33 53 Q24 47 16 52Z" fill="#ffb3de" fill-opacity=".92" ${sw}/>
<path d="M28 26 Q34 16 44 14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
<g fill="#ff8fcf" opacity=".7"><circle cx="25" cy="46" r="1.6"/><circle cx="37" cy="47" r="1.6"/><circle cx="63" cy="47" r="1.6"/><circle cx="75" cy="46" r="1.6"/></g>
${dotEye(40, 32, 3.8)}${dotEye(60, 32, 3.8)}
${cheek(32, 40, 3.6)}${cheek(68, 40, 3.6)}
${mouths(50, 39, 4.5, 2.4)}
</g>
</svg>`;
  })();

  const crab = (() => {
    const L = ['M34 48 L16 54 L10 66', 'M36 54 L20 62 L16 74', 'M41 58 L30 68 L28 78'];
    const mirror = d => d.replace(/(\d+(?:\.\d+)?) (\d+)/g, (_, x, y) => `${110 - x} ${y}`);
    const leg = (d, o) => `<path class="pp p-leg" style="transform-origin:${o}" d="${d}" fill="none" stroke="#c22f34" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const legs = L.map(d => leg(d, '100% 0%')).join('') + L.map(mirror).map(d => leg(d, '0% 0%')).join('');
    return `<svg viewBox="0 0 110 80" xmlns="http://www.w3.org/2000/svg">
${legs}
<g class="pp p-claw" style="transform-origin:100% 100%"><path d="M33 42 L18 28" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M33 42 L18 28" stroke="#ff5a5f" stroke-width="4" stroke-linecap="round"/><path d="M16 22 L8.9 13.6 A11 11 0 1 0 17.9 11.2 Z" fill="#ff5a5f" ${sw}/></g>
<g class="pp p-claw" style="transform-origin:0% 100%"><path d="M77 42 L92 28" stroke="${O}" stroke-width="7" stroke-linecap="round"/><path d="M77 42 L92 28" stroke="#ff5a5f" stroke-width="4" stroke-linecap="round"/><path d="M94 22 L101.1 13.6 A11 11 0 1 1 92.1 11.2 Z" fill="#ff5a5f" ${sw}/></g>
<g class="pp p-stalk"><path d="M47 37 L45 23" stroke="${O}" stroke-width="3" stroke-linecap="round"/>${eye(45, 19, 6.4, 3.3)}</g>
<g class="pp p-stalk"><path d="M63 37 L65 23" stroke="${O}" stroke-width="3" stroke-linecap="round"/>${eye(65, 19, 6.4, 3.3)}</g>
<ellipse cx="55" cy="50" rx="28" ry="18" fill="#ff5a5f" ${sw}/>
<ellipse cx="48" cy="42" rx="8" ry="4" fill="#fff" opacity=".3"/>
${cheek(40, 54, 3.8)}${cheek(70, 54, 3.8)}
${mouths(55, 55, 5, 3)}
</svg>`;
  })();

  // ปูเสฉวน: ตัวช่วยเก็บเศษอาหารที่ตกถึงขอบจอ
  const hermit = (() => {
    const leg = d => `<path class="pp p-leg" style="transform-origin:0% 0%" d="${d}" fill="none" stroke="#d9473a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
<g class="pp p-crab">
${leg('M58 60 L64 70 L66 78')}${leg('M64 58 L74 66 L80 76')}${leg('M70 56 L82 62 L88 72')}
<g class="pp p-claw" style="transform-origin:0% 50%"><path d="M74 54 L83 56" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M74 54 L83 56" stroke="#ff6f5e" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="88" cy="57" rx="7" ry="5.5" fill="#ff6f5e" ${sw}/><path d="M90 54 L95 55.5" stroke="${O}" stroke-width="2" stroke-linecap="round"/></g>
<g class="pp p-stalk"><path d="M66 40 L64 27" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>${eye(64, 23, 5.2, 2.8)}</g>
<g class="pp p-stalk"><path d="M73 41 L76 29" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>${eye(76, 25, 4.6, 2.5)}</g>
<ellipse cx="68" cy="48" rx="12" ry="10" fill="#ff6f5e" ${sw}/>
${cheek(72, 52, 2.8)}
${mouths(76, 49, 2.6, 1.8)}
</g>
<g class="pp p-shell">
<path d="M14 66 Q6 36 30 22 Q48 12 62 30 Q72 46 64 64 Q52 74 30 72 Q18 72 14 66Z" fill="#ffd9b8" ${sw}/>
<path d="M40 46 m-3 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a11 11 0 1 1 22 0 a15 15 0 1 1 -30 0" fill="none" stroke="#e8a07a" stroke-width="3" stroke-linecap="round"/>
<circle cx="56" cy="34" r="2.4" fill="#f4b48f"/><circle cx="22" cy="60" r="2" fill="#f4b48f"/><circle cx="58" cy="58" r="1.8" fill="#f4b48f"/>
<path d="M24 30 Q32 22 42 21" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.5" stroke-linecap="round"/>
</g>
</svg>`;
  })();

  // w,h = ขนาดบนจอ (px) · mx,my = ตำแหน่งปากเมื่อหันขวา (สัดส่วน) · speed = px ต่อเฟรม
  // mode: swim ว่ายลื่น / pulse พุ่งเป็นจังหวะ / crawl เดินที่ขอบล่าง · inertia = ความหนืดตอนเปลี่ยนความเร็ว
  window.SEA_SPECIES = {
    clownfish: { label: 'ปลาการ์ตูน', svg: clownfish, w: 92, h: 64, mx: .86, my: .63, speed: 1.9, inertia: .07, mode: 'swim', flips: true, anim: 'fish' },
    turtle:    { label: 'เต่าทะเล',   svg: turtle,    w: 98, h: 66, mx: .95, my: .56, speed: 1.1, inertia: .025, mode: 'swim', flips: true, anim: 'turtle' },
    puffer:    { label: 'ปลาปักเป้า', svg: puffer,    w: 80, h: 67, mx: .78, my: .57, speed: 1.0, inertia: .04, mode: 'swim', flips: true, anim: 'puffer' },
    octopus:   { label: 'ปลาหมึก',   svg: octopus,   w: 74, h: 71, mx: .5,  my: .55, speed: 1.6, inertia: .06, mode: 'pulse', flips: true, anim: 'octo' },
    jellyfish: { label: 'แมงกะพรุน', svg: jellyfish, w: 62, h: 71, mx: .5,  my: .36, speed: .9,  inertia: .05, mode: 'pulse', flips: false, anim: 'jelly' },
    crab:      { label: 'ปูน้อย',     svg: crab,      w: 84, h: 61, mx: .5,  my: .72, speed: 1.4, inertia: .08, mode: 'crawl', flips: false, anim: 'crab' },
  };
  window.SEA_CLEANER = { label: 'ลุงเสฉวน', svg: hermit, w: 66, h: 53, mx: .8, my: .66, speed: .8, inertia: .06, mode: 'crawl', flips: true, anim: 'hermit' };

  window.SEA_MAX_PETS = 6;
  window.SEA_NAMES = ['บุ๋ง', 'โมจิ', 'ปุยฝ้าย', 'ถั่วแดง', 'บัวลอย', 'ข้าวปั้น', 'มะปราง', 'ลูกชุบ', 'ทองหยิบ', 'น้ำแข็งใส', 'ขนมครก', 'ส้มจี๊ด'];
  window.SEA_DEFAULTS = { enabled: true, size: 1, feedReq: 0, cleaner: true, events: true, eventReq: null, pets: null };

  // ข้อมูลรุ่นแรกเก็บสัตว์ตัวเดียว (species/name/hunger/happy) แปลงให้เป็นรายการ
  window.SEA_normalizePets = v => {
    if (Array.isArray(v.pets) && v.pets.length) return v.pets;
    return [{ id: 'p1', species: v.species || 'clownfish', name: v.name || 'บุ๋ง', hunger: v.hunger ?? 80, happy: v.happy ?? 80 }];
  };

  // จุดหมุนของแต่ละชิ้นส่วน (ใช้ทั้งบนหน้าเว็บและใน popup)
  window.SEA_BASE_CSS = `
.pp,.sb-eye{transform-box:fill-box}
.p-tail{transform-origin:100% 50%}.p-dorsal{transform-origin:50% 100%}.p-fin{transform-origin:60% 0%}
.p-tent{transform-origin:50% 0%}.p-bell{transform-origin:50% 100%}.p-body{transform-origin:50% 50%}
.p-head{transform-origin:0% 50%}.p-stalk{transform-origin:50% 100%}.p-shell{transform-origin:50% 100%}
.p-crab{transform-origin:20% 60%;transition:transform .35s cubic-bezier(.3,1.4,.6,1)}
.sb-eye{transform-origin:50% 50%}
.sb-m-sad,.sb-m-open{display:none}
.hungry .sb-m-sad{display:inline}.hungry .sb-m-happy{display:none}
.chomp .sb-m-open{display:inline}.chomp .sb-m-happy,.chomp .sb-m-sad{display:none}
.sb-cheek{transition:opacity .3s}.love .sb-cheek{opacity:.95}
`;

  // แอนิเมชันเบา ๆ สำหรับรูปตัวอย่างใน popup (บนหน้าเว็บ pet.js ขยับเองทีละเฟรม)
  window.SEA_IDLE_CSS = `
.p-tail{animation:i-wag .5s ease-in-out infinite alternate}
.p-fin{animation:i-fin .3s ease-in-out infinite alternate}
.p-fl{animation:i-fl 1.3s ease-in-out infinite alternate}
.p-tent{animation:i-tent 1.6s ease-in-out infinite alternate}
.p-tent:nth-child(2n){animation-delay:-.7s}
.p-bell{animation:i-bell 1.8s ease-in-out infinite}
.p-leg{animation:i-leg .6s ease-in-out infinite alternate}
.p-leg:nth-child(2n){animation-delay:-.3s}
.sb-eye{animation:i-blink 4.5s infinite}
@keyframes i-wag{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
@keyframes i-fin{from{transform:rotate(-10deg)}to{transform:rotate(25deg)}}
@keyframes i-fl{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
@keyframes i-tent{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@keyframes i-bell{0%,100%{transform:scale(1,1)}40%{transform:scale(1.07,.88)}}
@keyframes i-leg{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
@keyframes i-blink{0%,95%,100%{transform:scaleY(1)}97.5%{transform:scaleY(.1)}}
`;
})();
