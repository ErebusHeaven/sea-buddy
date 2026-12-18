// เหตุการณ์ใต้ทะเล: ภาพและข้อความ (pet.js เป็นคนเล่นเหตุการณ์)
(() => {
  const O = '#1f2a44';
  const sw = `stroke="${O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;

  const shark = `<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
<g class="sk-tail"><path d="M42 50 L4 16 Q18 50 4 86 Z" fill="#6f8fa8" ${sw}/></g>
<path d="M88 26 L104 0 L124 26Z" fill="#6f8fa8" ${sw}/>
<path d="M110 70 L96 96 L126 74Z" fill="#5f7f98" ${sw}/>
<path d="M36 50 Q70 18 130 20 Q178 24 197 48 Q180 76 130 78 Q70 82 36 50Z" fill="#7d9db6" ${sw}/>
<path d="M58 58 Q110 82 168 66 Q186 60 194 54 Q176 76 130 77 Q78 80 58 58Z" fill="#eef4f8"/>
<path d="M128 38 q-4 10 0 20 M137 38 q-4 10 0 20 M146 38 q-4 10 0 20" stroke="#4f6f88" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<circle cx="166" cy="37" r="6" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="168" cy="38" r="3.2" fill="${O}"/><circle cx="169" cy="36.6" r="1" fill="#fff"/>
<path d="M157 29 L174 32" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
<g class="sk-closed"><path d="M150 60 Q172 66 192 54" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><path d="M160 62 l3 5 l3 -5 M172 61 l3 5 l3 -5 M183 58 l3 4 l2 -5" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/></g>
<g class="sk-open"><path d="M148 54 Q172 50 197 46 L192 70 Q170 80 148 62Z" fill="#7a1f2e" ${sw}/><path d="M154 54 l4 7 l4 -8 M166 52 l4 7 l4 -8 M178 50 l4 7 l4 -8 M156 66 l4 -6 l4 7 M170 70 l4 -7 l4 7" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/></g>
</svg>`;

  const whale = `<svg viewBox="0 0 400 160" xmlns="http://www.w3.org/2000/svg">
<g class="wh-tail"><path d="M70 80 Q40 70 14 40 Q30 78 10 112 Q44 92 70 92Z" fill="#3d7ca3"/></g>
<path d="M60 86 Q90 30 220 28 Q330 26 382 78 Q392 100 360 114 Q300 140 200 138 Q100 136 60 86Z" fill="#3d7ca3"/>
<path d="M120 112 Q210 146 330 120 Q360 112 372 100 Q350 128 260 136 Q160 140 120 112Z" fill="#9fd0e8"/>
<path d="M200 124 Q260 132 330 116 M210 130 Q270 136 320 124" stroke="#7fb8d6" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="180" cy="50" r="5" fill="#5a98bd"/><circle cx="210" cy="44" r="3.5" fill="#5a98bd"/><circle cx="150" cy="60" r="3.5" fill="#5a98bd"/>
<path d="M220 110 Q200 140 170 148 Q206 146 236 118Z" fill="#2f6a8f"/>
<circle cx="330" cy="86" r="5.5" fill="#123"/><circle cx="331.8" cy="84.2" r="1.8" fill="#fff"/>
<ellipse cx="336" cy="99" rx="8" ry="4.5" fill="#ff8fab" opacity=".5"/>
<path d="M342 102 Q360 106 376 95" stroke="#123" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

  const bottle = `<svg viewBox="0 0 34 52" xmlns="http://www.w3.org/2000/svg">
<rect x="13" y="1" width="8" height="7" rx="2" fill="#b07a45" stroke="${O}" stroke-width="1.5"/>
<path d="M13 8 L13 14 Q4 18 4 28 L4 46 Q4 50 8 50 L26 50 Q30 50 30 46 L30 28 Q30 18 21 14 L21 8Z" fill="#9fe0d2" fill-opacity=".75" stroke="${O}" stroke-width="1.8" stroke-linejoin="round"/>
<g transform="rotate(-8 17 34)"><rect x="10" y="24" width="14" height="20" rx="3" fill="#f6e7c1" stroke="#c9a96a" stroke-width="1.2"/><path d="M12 28 h9 M12 32 h8 M12 36 h9 M12 40 h6" stroke="#c9a96a" stroke-width="1"/></g>
<path d="M8 22 Q7 32 8 44" stroke="#fff" stroke-opacity=".7" stroke-width="2.2" fill="none" stroke-linecap="round"/>
</svg>`;

  const wildFish = c => `<svg viewBox="0 0 40 24" xmlns="http://www.w3.org/2000/svg"><path class="wf-tail" d="M12 12 L2 4 L4 12 L2 20Z" fill="${c}" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="23" cy="12" rx="13" ry="8" fill="${c}" stroke="${O}" stroke-width="1.6"/><path d="M18 5 Q20 12 18 19" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/><circle cx="30" cy="10" r="2.6" fill="#fff"/><circle cx="30.6" cy="10.2" r="1.4" fill="${O}"/></svg>`;

  window.SEA_EVENT_ART = { shark, whale, bottle, wildFish };

  // ชื่อและไอคอนของเหตุการณ์ (ใช้ทั้งหน้าเว็บและ popup)
  window.SEA_EVENTS = [
    { id: 'shark', icon: '🦈', label: 'ฉลาม' },
    { id: 'whale', icon: '🐋', label: 'วาฬยักษ์' },
    { id: 'school', icon: '🐟', label: 'ฝูงปลา' },
    { id: 'bubbles', icon: '🫧', label: 'ฟองอากาศ' },
    { id: 'current', icon: '🌊', label: 'กระแสน้ำ' },
    { id: 'bottle', icon: '🍾', label: 'ขวดข้อความ' },
  ];

  window.SEA_BOTTLE_MESSAGES = [
    'วันนี้คุณทำได้ดีมากแล้วนะ 🌟',
    'อย่าลืมพักสายตา ดื่มน้ำ แล้วยิ้มหน่อย 😊',
    'เรื่องยาก ๆ จะผ่านไปเหมือนคลื่นลูกหนึ่ง 🌊',
    'มีคนแอบเป็นกำลังใจให้คุณอยู่เสมอ 💌',
    'ลองทำเรื่องเล็ก ๆ ที่ชอบสักอย่างวันนี้นะ 🍵',
    'ความพยายามของคุณไม่สูญเปล่าแน่นอน 💪',
    'ทะเลกว้างใหญ่ แต่ตู้ปลานี้มีคุณคนเดียว 🐠💕',
    'ขอให้วันนี้มีเรื่องดี ๆ เข้ามา ✨',
    'พักบ้างก็ได้ ปลายังต้องลอยตัวพักเลย 🫧',
    'คุณเก่งกว่าที่คุณคิดเยอะเลยนะ 🐚',
  ];
})();
