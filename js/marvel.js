// Marvel köşesi: Doom ve Iron Man eşyaları (kendi çizim tarzımızda).
const R = '#d9485f', RD = '#b5364c', G = '#ffd46b', B = '#bdf0ff', S = '#c9ced6', SD = '#9aa3af', DG = '#4f8a62', OFF = '#7d8590';

export const doomMaskArt = ({ on = true } = {}) => `
  <path d="M8 62C4 22 26 4 50 4C74 4 96 22 92 62L96 116H4Z" fill="${DG}"/>
  <path d="M22 42C24 24 76 24 78 42L76 84L62 106H38L24 84Z" fill="${S}"/>
  <path d="M28 52L46 56V64H30ZM72 52L54 56V64H70Z" fill="${on ? '#9dff8a' : '#4a4f58'}"/>
  <path d="M50 60V76M40 86H60M42 93H58M24 44L44 48M76 44L56 48" fill="none" class="thin"/>
  ${[[30, 36], [70, 36], [30, 78], [70, 78]].map(([x, y]) => `<circle class="ns" cx="${x}" cy="${y}" r="2.4" fill="${SD}"/>`).join('')}`;

export const mjolnirArt = ({ worthy = false } = {}) => `
  <g class="mj"><rect x="43" y="4" width="14" height="56" rx="5" fill="#a0704e"/>
  <path d="M44 16H56M44 26H56M44 36H56" fill="none" class="thin"/>
  <path d="M14 52H86L92 60V82L86 90H14L8 82V60Z" fill="${S}"/>
  <path d="M22 53V89M78 53V89" fill="none" class="thin"/>
  <path class="ns" d="M50 60L60 71L50 82L40 71Z" fill="${worthy ? B : SD}"/>
  ${worthy ? `<path class="flame" d="M4 46L14 34L10 34L20 20M96 46L86 34L90 34L80 20" fill="none" style="stroke:#5cc8ff"/>` : ''}</g>`;

export const ironHelmetArt = ({ on = true } = {}) => `
  <path d="M8 54C6 18 26 4 46 4C66 4 86 18 84 54L78 84L62 98H30L14 84Z" fill="${R}"/>
  ${on ? `<path d="M22 34L38 26H54L70 34L68 70L58 90H34L24 70Z" fill="${G}"/>
  <path d="M26 50L42 53V59H28ZM66 50L50 53V59H64Z" fill="${B}"/><path d="M36 78H56" fill="none" class="thin"/>`
  : `<path d="M22 44H70L68 70L58 90H34L24 70Z" fill="#4a4f58"/><path d="M20 8L36 -2H56L72 8L70 34H22Z" fill="${G}"/><path d="M30 16H42M50 16H62" fill="none" class="thin"/>`}
  <circle cx="9" cy="58" r="6" fill="${RD}"/><circle cx="83" cy="58" r="6" fill="${RD}"/>`;

export const reactorArt = ({ on = true } = {}) => `
  <circle cx="45" cy="45" r="42" fill="${SD}"/><circle cx="45" cy="45" r="31" fill="${on ? '#e6fbff' : OFF}"/>
  ${Array.from({ length: 10 }, (_, i) => `<rect class="thin" x="41" y="6" width="8" height="13" rx="2" fill="${G}" transform="rotate(${i * 36} 45 45)"/>`).join('')}
  <circle cx="45" cy="45" r="13" fill="${on ? B : '#5c636e'}"/>`;

export const ironSuitArt = ({ on = true } = {}) => `
  <path d="M48 176H72V262H44ZM80 176H104L108 262H80Z" fill="${R}"/>
  <path d="M50 196H72V222H48ZM80 196H102L104 222H80Z" fill="${G}"/>
  <path d="M38 260H74V276H34ZM78 260H114L118 276H78Z" fill="${RD}"/>
  <path d="M34 92L14 104L10 156H30L40 120ZM118 92L138 104L142 156H122L112 120Z" fill="${R}"/>
  <circle cx="20" cy="164" r="11" fill="${G}"/><circle cx="132" cy="164" r="11" fill="${G}"/>
  <circle cx="30" cy="96" r="16" fill="${RD}"/><circle cx="122" cy="96" r="16" fill="${RD}"/>
  <path d="M34 84H118L110 146L102 182H50L42 146Z" fill="${R}"/>
  <path d="M54 148H98L94 166H58Z" fill="${G}"/>
  <circle cx="76" cy="112" r="14" fill="${on ? B : OFF}"/>
  <path d="M50 46C50 18 102 18 102 46L98 74L88 84H64L54 74Z" fill="${R}"/>
  <path d="M60 40H92L90 66L82 78H70L62 66Z" fill="${G}"/>
  <path d="M63 51H73V56H64ZM89 51H79V56H88Z" fill="${on ? B : '#4a4f58'}"/>`;

export const herbieArt = () => `
  <g class="appa-bob"><path d="M48 14V4" fill="none"/><circle cx="48" cy="5" r="4" fill="${R}"/>
  <path d="M12 66L2 80M84 66L94 80" fill="none"/>
  <path d="M30 84H66L58 102H38Z" fill="#8fc7e8"/>
  <rect x="10" y="14" width="76" height="46" rx="20" fill="#f4f6f8"/>
  <rect x="20" y="22" width="56" height="30" rx="14" fill="#39465a"/>
  <circle class="ns" cx="37" cy="36" r="5.5" fill="${B}"/><circle class="ns" cx="59" cy="36" r="5.5" fill="${B}"/>
  <path d="M42 45Q48 49 54 45" fill="none" class="thin" style="stroke:${B}"/>
  <rect x="22" y="60" width="52" height="28" rx="12" fill="#f4f6f8"/>
  <circle cx="48" cy="74" r="8" fill="#8fc7e8"/><path d="M45 71H51M45 74H50M45 71V78" fill="none" class="thin"/></g>`;
