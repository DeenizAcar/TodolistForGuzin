// Yan komşu Pelinsu: Güzin iki gün uğramazsa odadan eşya "ödünç alır". Hiçbir eşya silinmez;
// hepsi S.nb.taken içinde olduğu gibi durur ve eski yerine aynen döner.

import { ITEMS } from './catalog.js';
import { DEL, INC } from './store.js';
import { esc } from './logic.js';

export const NB_NAME = 'Pelinsu';
export const NB_MAX = 3;      // elinde en fazla bu kadar eşya olur
export const NB_HITS = 2;     // kaç bitmiş not bir eşya eder
export const NB_PRIZE = 3;    // hepsi geri alınınca özür yıldızı
// Final haftasında insaflı davranır: en fazla 1 eşya.
const FINALS = ['2027-01-04', '2027-01-10'];

// Canlılar, uçanlar, fotoğraf/klasör bağlı eşyalar ve çöp kutusu asla alınmaz.
const SAFE = new Set(['cat', 'momo', 'appa', 'herbie', 'trash']);
const canTake = p => {
  const d = ITEMS[p.item];
  return !!d && !d.fixed && !d.fly && !d.photos && !d.folder && !SAFE.has(p.item) && !p.link && !p.photos;
};

export const takenList = S => Object.entries(S.nb?.taken || {})
  .filter(([, p]) => ITEMS[p?.item])
  .map(([pid, p]) => ({ pid, p, def: ITEMS[p.item] }))
  .sort((a, b) => a.pid < b.pid ? -1 : 1);

const dayNo = k => Math.round(Date.parse(k + 'T00:00:00Z') / 864e5);

// Günün ilk girişinde ne olacağını hesaplar. Tanışma notu okunmadan hiçbir şey alınmaz.
export function visitOps(S, day) {
  const nb = S.nb;
  if (nb.last === day) return [];
  const ops = [['nb.last', day]];
  if (nb.off) return ops;
  if (!nb.met) return [...ops, ['nb.msg', { kind: 'intro' }]];
  const missed = nb.last ? dayNo(day) - dayNo(nb.last) - 1 : 0;
  if (missed < 1) return ops;
  if (missed === 1) return [...ops, ['nb.msg', { kind: 'miss' }]];
  const finals = nb.last < FINALS[1] && day >= FINALS[0];
  const n = Math.min(missed - 1, (finals ? 1 : NB_MAX) - takenList(S).length);
  const pool = Object.entries(S.placed).filter(([, p]) => canTake(p));
  if (n < 1) return ops;
  if (!pool.length) return [...ops, ['nb.msg', { kind: 'bare' }]];
  for (let i = 0; i < n && pool.length; i++) {
    const [[pid, p]] = pool.splice(Math.floor(Math.random() * pool.length), 1);
    ops.push([`placed.${pid}`, DEL], [`nb.taken.${pid}`, p]);
  }
  ops.push(['nb.msg', { kind: 'theft' }], ['nb.fight', true]);
  return ops;
}

// Sıradaki eşyayı eski yerine koyar; sonuncusuysa özür hediyesini de ekler.
export function giveBackOps(S) {
  const list = takenList(S);
  if (!list.length) return { ops: [] };
  const { pid, p, def } = list[0];
  const last = list.length === 1;
  const ops = [[`placed.${pid}`, p], [`nb.taken.${pid}`, DEL], ['nb.hits', 0]];
  if (last) ops.push(['nb.fight', DEL], ['nb.msg', DEL], ['hearts', INC(NB_PRIZE)]);
  return { ops, def, last };
}

export const giveAllOps = S => [
  ...takenList(S).flatMap(({ pid, p }) => [[`placed.${pid}`, p], [`nb.taken.${pid}`, DEL]]),
  ['nb.hits', 0], ['nb.fight', DEL], ['nb.msg', DEL],
];

// Alınan eşyanın yerinde kesik çizgili iz ve minik not.
export const ghostSVG = S => takenList(S).map(({ p, def: d }) => `
  <g class="ghost" data-act="nb" transform="translate(${p.x} ${p.y})">
    <rect width="${d.w}" height="${d.h}" rx="16" fill="#fff" fill-opacity=".28" stroke="#b0708c" stroke-width="3" stroke-dasharray="10 9"/>
    <g transform="translate(${d.w / 2} ${d.h / 2}) rotate(-5)">
      <rect x="-56" y="-25" width="112" height="50" rx="6" fill="#ffd1e3" stroke="#6b3d52" stroke-width="2.5"/>
      <text text-anchor="middle" y="-3" font-size="17" font-weight="800" font-family="Nunito,sans-serif" fill="#6b3d52">ödünç aldım</text>
      <text text-anchor="middle" y="16" font-size="15" font-weight="700" font-family="Nunito,sans-serif" fill="#6b3d52">öptüm 💋</text>
    </g>
  </g>`).join('');

// mood: smug (ukala), pull (çekiştiriyor), sad (yenildi)
export function pelinsuSVG(mood = 'smug') {
  const eyes = {
    smug: '<path d="M62 84Q70 77 78 84M102 84Q110 77 118 84" fill="none"/><path d="M60 84L55 79M120 84L125 79" fill="none"/>',
    pull: '<path d="M62 78L77 85L62 91M118 78L103 85L118 91" fill="none"/>',
    sad: '<circle class="ns" cx="70" cy="86" r="5" fill="#6b3d52"/><circle class="ns" cx="110" cy="86" r="5" fill="#6b3d52"/><path class="thin" d="M66 98Q60 108 66 111Q72 108 66 98Z" fill="#a9dcff"/>',
  }[mood];
  const brows = { smug: 'M60 70L78 73M102 68Q111 61 121 66', pull: 'M60 66L78 74M120 66L102 74', sad: 'M60 73L77 67M120 73L103 67' }[mood];
  const mouth = { smug: 'M80 108Q94 114 104 103', pull: 'M78 108H102M84 108V113M90 108V113M96 108V113', sad: 'M80 112Q90 103 100 112' }[mood];
  return `<svg viewBox="0 0 180 190" role="img" aria-label="${NB_NAME}"><g class="art">
    <path d="M42 92C30 40 60 24 90 24C120 24 150 40 138 92L146 150H34Z" fill="#ffdf7e"/>
    <circle cx="90" cy="20" r="17" fill="#ffdf7e"/><path d="M76 33Q90 40 104 33" fill="none" style="stroke:#ec6f9d;stroke-width:6"/>
    <path d="M28 190C28 150 58 142 90 142C122 142 152 150 152 190Z" fill="#ff9cc4"/>
    <path d="M76 128H104V146Q90 158 76 146Z" fill="#ffdcc6"/>
    <path d="M50 82C50 50 130 50 130 82C130 116 110 134 90 134C70 134 50 116 50 82Z" fill="#ffe3d1"/>
    <path d="M48 84C48 52 66 42 92 44C78 62 64 66 48 84ZM132 84C132 56 118 44 92 44C102 60 118 66 132 84Z" fill="#ffe594"/>
    <circle class="ns" cx="62" cy="101" r="7" fill="#ffb3c8"/><circle class="ns" cx="118" cy="101" r="7" fill="#ffb3c8"/>
    ${eyes}<path d="${brows}" fill="none"/><path d="M90 92L87 98H91" fill="none" class="thin"/><path d="${mouth}" fill="none"/>
    <circle cx="48" cy="112" r="5" fill="#ffd46b"/><circle cx="132" cy="112" r="5" fill="#ffd46b"/>
    ${mood === 'smug' ? '<path d="M132 146L136 180H156L160 146Z" fill="#fff"/><path d="M130 146H162V138H130Z" fill="#c98d62"/><path d="M134 156H158L156 168H136Z" fill="#e9b98c"/>' : ''}
  </g></svg>`;
}

export const names = S => {
  const a = takenList(S).map(t => t.def.name);
  return a.length > 1 ? `${a.slice(0, -1).join(', ')} ve ${a[a.length - 1]}` : a[0] || '';
};

export function letterHTML(S, kind) {
  if (kind === 'intro') return `<p>Selam canım! Ben <b>${NB_NAME}</b>, yan daireye yeni taşındım. 💅</p>
    <p>Duvarlar çok ince, haberin olsun. Bu arada camdan odana baktım, eşyaların <i>fena değil</i>.</p>
    <p>Haa bir de: iki gün üst üste ortalıkta görünmezsen bir iki şeyini ödünç alırım. Boşa durmasın, di mi? Öptüüm.</p>
    <p class="nb-sig">${NB_NAME} ✨</p>`;
  if (kind === 'miss') return `<p>Canım dün evde yok muydun? Kapıyı çaldım, açmadın.</p>
    <p>Eşyalarına öyle bir baktım sadece. <b>Şimdilik.</b> Bir dahakine iki gün yok olursan bir şey ödünç alıcam, haberin olsun. 💋</p><p class="nb-sig">${NB_NAME} ✨</p>`;
  if (kind === 'bare') return `<p>Yoktun, ödünç bir şey alayım dedim ama odada alacak bir şey bulamadım.</p>
    <p>Canım bu ne sadelik? Biraz süsle de gözüm bir şeye takılsın. 🙄</p><p class="nb-sig">${NB_NAME} ✨</p>`;
  const n = takenList(S).length, left = NB_HITS - (S.nb.hits || 0);
  return `<p class="nb-say">${S.nb.fight ? '"Aa, sen yaşıyor muydun? Ben de şunları <i>ödünç</i> almıştım..."' : '"Güreşte şansın yaver gitti canım. Gerisi bende kalıyor."'}</p>
    <p>${NB_NAME} şu an elinde tutuyor: <b>${esc(names(S))}</b>.</p>
    <p class="mut small">${S.nb.fight ? `Güreş tutup birini hemen geri al.${n > 1 ? ` Kalanlar için bitirdiğin her ${NB_HITS} not bir eşya eder.` : ''}` : `Bitirdiğin her not ona bir yastık darbesi 💥 ${left} not daha bitir, bir eşya geri gelsin.`}</p>`;
}
