/* app.js – Ritualresan. Heliga platser, ritualer och skrifter i kristendom,
   islam och judendom. Religionskunskap åk 4–6 (Lgr22 RE.4-6.1.2, RE.4-6.1.3).
   Allt ritas i kod, ingen bildfil och ingen talsyntes – bara förinspelade
   mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'reklam') ritaReklam(w, h);
  else if (typ === 'kalla') ritaKalla(w, h);
  else ritaRisk(w, h);
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

function papper(w, h) {
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
}

/* pratbubbla med svans */
function bubbla(x, y, bw, bh, farg, svans) {
  const r = Math.min(bw, bh) * 0.22;
  ctx.fillStyle = farg;
  ctx.beginPath(); ctx.roundRect(x, y, bw, bh, r); ctx.fill();
  if (svans === 'vanster') {
    ctx.beginPath();
    ctx.moveTo(x + bw * 0.22, y + bh - 1);
    ctx.lineTo(x + bw * 0.12, y + bh + bh * 0.28);
    ctx.lineTo(x + bw * 0.42, y + bh - 1);
    ctx.closePath(); ctx.fill();
  } else if (svans === 'hoger') {
    ctx.beginPath();
    ctx.moveTo(x + bw * 0.78, y + bh - 1);
    ctx.lineTo(x + bw * 0.88, y + bh + bh * 0.28);
    ctx.lineTo(x + bw * 0.58, y + bh - 1);
    ctx.closePath(); ctx.fill();
  }
}

/* en droppe */
function droppe(x, y, r, farg) {
  ctx.fillStyle = farg;
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.9);
  ctx.bezierCurveTo(x + r * 0.95, y - r * 0.55, x + r, y + r * 0.55, x, y + r);
  ctx.bezierCurveTo(x - r, y + r * 0.55, x - r * 0.95, y - r * 0.55, x, y - r * 1.9);
  ctx.closePath(); ctx.fill();
}

/* Nivå 1: en telefon med ett inlägg, en flaska och tre påståenden. */
function ritaReklam(w, h) {
  const u = Math.min(w, h);
  papper(w, h);
  /* telefon */
  const tw = Math.min(w * 0.30, h * 0.44), th = Math.min(h * 0.78, w * 0.52);
  const tx = w * 0.08, ty = (h - th) / 2;
  ctx.fillStyle = '#3B3833';
  ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, u * 0.045); ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath(); ctx.roundRect(tx + u * 0.012, ty + u * 0.030, tw - u * 0.024, th - u * 0.060, u * 0.030); ctx.fill();
  /* inläggets huvud */
  ctx.fillStyle = '#DCE6CF';
  ctx.beginPath(); ctx.arc(tx + tw * 0.20, ty + th * 0.13, u * 0.026, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#C9C2B2';
  ctx.beginPath(); ctx.roundRect(tx + tw * 0.30, ty + th * 0.10, tw * 0.42, u * 0.016, u * 0.008); ctx.fill();
  ctx.beginPath(); ctx.roundRect(tx + tw * 0.30, ty + th * 0.145, tw * 0.28, u * 0.012, u * 0.006); ctx.fill();
  /* flaska i inlägget */
  const bx = tx + tw * 0.34, by = ty + th * 0.30, bw = tw * 0.32, bh = th * 0.38;
  ctx.fillStyle = '#8FB7C9';
  ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, u * 0.018); ctx.fill();
  ctx.fillStyle = '#6E96A8';
  ctx.beginPath(); ctx.roundRect(bx + bw * 0.34, by - u * 0.030, bw * 0.32, u * 0.034, u * 0.008); ctx.fill();
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath(); ctx.roundRect(bx + bw * 0.12, by + bh * 0.28, bw * 0.76, bh * 0.34, u * 0.008); ctx.fill();
  ctx.fillStyle = '#7C8F5A';
  ctx.beginPath(); ctx.roundRect(bx + bw * 0.20, by + bh * 0.38, bw * 0.60, u * 0.010, u * 0.005); ctx.fill();
  ctx.beginPath(); ctx.roundRect(bx + bw * 0.26, by + bh * 0.50, bw * 0.48, u * 0.008, u * 0.004); ctx.fill();
  /* hjärtan och tumme under bilden */
  ctx.fillStyle = '#D2553F';
  ctx.beginPath(); ctx.arc(tx + tw * 0.22, ty + th * 0.78, u * 0.016, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#C9C2B2';
  ctx.beginPath(); ctx.roundRect(tx + tw * 0.34, ty + th * 0.765, tw * 0.46, u * 0.012, u * 0.006); ctx.fill();
  ctx.beginPath(); ctx.roundRect(tx + tw * 0.34, ty + th * 0.815, tw * 0.32, u * 0.010, u * 0.005); ctx.fill();

  /* tre påståenden som bubblor till höger */
  const px = w * 0.46, pw = w * 0.48;
  bubbla(px, h * 0.10, pw, h * 0.18, '#FFF3C4', 'vanster');
  text('100 % kemikaliefri!', px + pw * 0.5, h * 0.19, u * 0.048, '#7A5A12');
  bubbla(px + w * 0.02, h * 0.38, pw * 0.92, h * 0.18, '#E3EFE6', 'vanster');
  text('Helt naturligt!', px + w * 0.02 + pw * 0.46, h * 0.47, u * 0.048, '#3E5C46');
  bubbla(px, h * 0.66, pw, h * 0.18, '#F6E2DA', 'vanster');
  text('50 % effektivare!', px + pw * 0.5, h * 0.75, u * 0.048, '#8A3A22');
  /* frågetecken som visar att orden ska granskas */
  ctx.strokeStyle = '#A6532F';
  ctx.lineWidth = Math.max(3, u * 0.010);
  ctx.beginPath(); ctx.arc(w * 0.455, h * 0.50, u * 0.030, 0, Math.PI * 2); ctx.stroke();
  text('?', w * 0.455, h * 0.505, u * 0.040, '#A6532F');
}

/* Nivå 2: tre källor på en hylla – myndighetshus, forskningssida, anonym bubbla. */
function ritaKalla(w, h) {
  const u = Math.min(w, h);
  papper(w, h);
  ctx.fillStyle = '#EAF2F6';
  ctx.fillRect(0, 0, w, h * 0.52);
  ctx.fillStyle = '#DCE6CF';
  ctx.fillRect(0, h * 0.80, w, h * 0.20);
  /* hylla */
  ctx.fillStyle = '#C9A87A';
  ctx.beginPath(); ctx.roundRect(w * 0.04, h * 0.80, w * 0.92, h * 0.045, u * 0.008); ctx.fill();

  /* 1: myndighetshus med pelare och flagga */
  const ax = w * 0.08, aw = w * 0.24, ah = h * 0.36, ay = h * 0.42;
  ctx.fillStyle = '#E8DFD0'; ctx.strokeStyle = '#B2A187'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(ax, ay, aw, ah, u * 0.006); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(ax - u * 0.020, ay);
  ctx.lineTo(ax + aw / 2, ay - h * 0.11);
  ctx.lineTo(ax + aw + u * 0.020, ay);
  ctx.closePath();
  ctx.fillStyle = '#B2A187'; ctx.fill();
  ctx.fillStyle = '#E8DFD0';
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.roundRect(ax + aw * (0.14 + k * 0.26), ay + ah * 0.20, aw * 0.12, ah * 0.66, u * 0.006);
    ctx.fill();
  }
  ctx.fillStyle = '#8A6A3E';
  ctx.beginPath(); ctx.roundRect(ax + aw * 0.40, ay + ah * 0.80, aw * 0.20, ah * 0.20, u * 0.004); ctx.fill();
  text('Myndighet', ax + aw / 2, h * 0.875, u * 0.038, '#3E4A42');

  /* 2: forskningssida med rubrik, textrader och diagram */
  const sx = w * 0.38, sw = w * 0.24, sh = h * 0.40, sy = h * 0.38;
  ctx.fillStyle = '#FFFDF7'; ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, u * 0.008); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4F7A6A';
  ctx.beginPath(); ctx.roundRect(sx + sw * 0.10, sy + sh * 0.08, sw * 0.62, u * 0.018, u * 0.006); ctx.fill();
  ctx.fillStyle = '#D8D2C4';
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.roundRect(sx + sw * 0.10, sy + sh * (0.20 + k * 0.08), sw * (0.78 - k * 0.12), u * 0.010, u * 0.005); ctx.fill();
  }
  /* stapeldiagram */
  const gx = sx + sw * 0.12, gy = sy + sh * 0.90, gw = sw * 0.76, gh = sh * 0.26;
  ctx.strokeStyle = '#9AA48C'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
  const hojd = [0.45, 0.72, 0.60, 0.90];
  hojd.forEach(function (v, k) {
    ctx.fillStyle = k === 3 ? '#A6532F' : '#8FB7A0';
    const bw2 = gw / 6;
    ctx.beginPath();
    ctx.roundRect(gx + gw * (0.08 + k * 0.24), gy - gh * v, bw2, gh * v, u * 0.004);
    ctx.fill();
  });
  text('Forskning', sx + sw / 2, h * 0.875, u * 0.038, '#3E4A42');

  /* 3: anonym kommentar – grå pratbubbla med frågetecken */
  const kx = w * 0.68, kw = w * 0.24, kh = h * 0.26, ky = h * 0.46;
  bubbla(kx, ky, kw, kh, '#E2DED6', 'hoger');
  ctx.fillStyle = '#A9A399';
  ctx.beginPath(); ctx.arc(kx + kw * 0.30, ky + kh * 0.40, u * 0.030, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8A8478';
  ctx.beginPath(); ctx.roundRect(kx + kw * 0.46, ky + kh * 0.30, kw * 0.40, u * 0.012, u * 0.006); ctx.fill();
  ctx.beginPath(); ctx.roundRect(kx + kw * 0.46, ky + kh * 0.44, kw * 0.28, u * 0.010, u * 0.005); ctx.fill();
  text('?', kx + kw * 0.30, ky + kh * 0.40, u * 0.036, '#FFFDF7');
  text('Anonym', kx + kw / 2, h * 0.875, u * 0.038, '#3E4A42');

  /* förstoringsglas som visar att källan ska granskas */
  ctx.strokeStyle = '#A6532F'; ctx.lineWidth = Math.max(3, u * 0.012);
  ctx.beginPath(); ctx.arc(w * 0.50, h * 0.20, u * 0.055, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w * 0.50 + u * 0.040, h * 0.20 + u * 0.040);
  ctx.lineTo(w * 0.50 + u * 0.075, h * 0.20 + u * 0.075);
  ctx.stroke();
}

/* Nivå 3: en våg med dos och tid mot verkan, och två röster för och emot. */
function ritaRisk(w, h) {
  const u = Math.min(w, h);
  papper(w, h);
  /* vågbalk */
  const cx = w * 0.50, cy = h * 0.42, arm = w * 0.30;
  ctx.strokeStyle = '#8A6A3E'; ctx.lineWidth = Math.max(3, u * 0.012); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, h * 0.82); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - arm, cy - h * 0.06); ctx.lineTo(cx + arm, cy + h * 0.06); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, u * 0.020, 0, Math.PI * 2); ctx.fillStyle = '#8A6A3E'; ctx.fill();
  ctx.fillStyle = '#C9A87A';
  ctx.beginPath(); ctx.roundRect(cx - w * 0.10, h * 0.80, w * 0.20, h * 0.045, u * 0.008); ctx.fill();

  /* vänster skål: en stor dos */
  const lx = cx - arm, ly = cy - h * 0.06;
  ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly + h * 0.10); ctx.stroke();
  ctx.fillStyle = '#D9D2C2';
  ctx.beginPath(); ctx.ellipse(lx, ly + h * 0.12, w * 0.10, h * 0.030, 0, 0, Math.PI * 2); ctx.fill();
  droppe(lx, ly - h * 0.02, u * 0.048, '#6E96A8');
  droppe(lx - u * 0.075, ly + h * 0.045, u * 0.040, '#8FB7C9');
  droppe(lx + u * 0.070, ly + h * 0.050, u * 0.036, '#8FB7C9');
  text('dos', lx, ly + h * 0.20, u * 0.042, '#3E4A42');

  /* höger skål: många små källor */
  const rx = cx + arm, ry = cy + h * 0.06;
  ctx.strokeStyle = '#B9AD96'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx, ry + h * 0.10); ctx.stroke();
  ctx.fillStyle = '#D9D2C2';
  ctx.beginPath(); ctx.ellipse(rx, ry + h * 0.12, w * 0.10, h * 0.030, 0, 0, Math.PI * 2); ctx.fill();
  for (let k = 0; k < 5; k++) {
    droppe(rx - u * 0.080 + k * u * 0.040, ry + h * 0.02, u * 0.024, '#A9C4A0');
  }
  text('tid', rx, ry + h * 0.20, u * 0.042, '#3E4A42');

  /* två röster: för och emot */
  bubbla(w * 0.06, h * 0.06, w * 0.30, h * 0.16, '#E3EFE6', 'vanster');
  text('Mät först!', w * 0.06 + w * 0.15, h * 0.14, u * 0.044, '#3E5C46');
  bubbla(w * 0.64, h * 0.06, w * 0.30, h * 0.16, '#F6E2DA', 'hoger');
  text('Det är ju lite!', w * 0.64 + w * 0.15, h * 0.14, u * 0.044, '#8A3A22');
}

function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
