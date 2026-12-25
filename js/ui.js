/* Everything you see and click: stage, text box, choices, phone, roster, menus, saves. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), CAST = Cast.CAST, SIGNS = Hands.SIGNS;
  const el = { game: $('#game'), bg: $('#bg'), stage: $('#stage'), fx: $('#fx'), hud: $('#hud'), pops: $('#pops'), cam: $('#signcam'), news: $('#news'), phone: $('#phone'), ch: $('#choices'), box: $('#box'), name: $('#name'), text: $('#text'), bar: $('#bar'), card: $('#card'), over: $('#over') };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const gl = s => s.replace('DONT', "DON'T");
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('asl-' + k)) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('asl-' + k, JSON.stringify(v)); } catch (e) { } }, del(k) { try { localStorage.removeItem('asl-' + k); } catch (e) { } } };
  const VERSION = JSON.stringify(Engine.scenes).length;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- drawing characters ---------- */
  let uid = 0; const live = new Set();
  const POSE = { panic: 'panic', think: 'think', love: 'heart', flustered: 'face', angry: 'fist', proud: 'hip' };
  class Figure {
    constructor(host, id, o) {
      this.id = id; this.u = 'f' + (++uid); this.o = Object.assign({ expr: 'neutral' }, o); this.o.uid = this.u;
      this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.setAttribute('viewBox', this.o.vb || '0 0 600 1000'); this.svg.setAttribute('preserveAspectRatio', this.o.par || 'xMidYMax meet');
      host.appendChild(this.svg); this.draw(); live.add(this); this.blinkAt = performance.now() + 1500 + Math.random() * 3000;
    }
    draw() {
      const c = CAST[this.id];
      if (c.animal) { this.svg.innerHTML = Cast.svg(this.id, this.o); return; }
      this.look = Cast.parts(this.id, this.o).look; this.svg.innerHTML = Cast.svg(this.id, this.pose());
      const q = k => this.svg.querySelector('.' + k); this.g = { low: q('p-low'), high: q('p-high'), face: q('p-face'), ex: q('p-ex'), head: q('p-head'), back: q('p-back') };
    }
    pose() { const o = Object.assign({}, this.o); if (!o.sign && !o.pose) o.pose = POSE[o.expr] && !this.o.still ? POSE[o.expr] : (this.id === 'mia' && G && G.S && G.S.coffee <= 0 ? 'idle' : undefined); return o; }
    face(m, b) { if (!this.g) return; this.g.face.innerHTML = Cast.face(this.id, this.o.expr, m, b, this.u); }
    arms(ms) { if (!this.g) return; const o = this.pose(); o.ms = ms || 0; const a = Cast.arms(this.id, o, this.look); this.g.low.innerHTML = a.low; this.g.high.innerHTML = a.high; }
    set(o) {
      const old = this.o; this.o = Object.assign({}, old, o); if (CAST[this.id].animal) { if (o.expr && o.expr !== old.expr) this.draw(); return; }
      if (o.outfit !== undefined && o.outfit !== old.outfit) { this.draw(); return; }
      if (this.o.expr !== old.expr) { const t = Cast.EXPR[this.o.expr] ? Cast.EXPR[this.o.expr][6] : 0; this.g.head.setAttribute('transform', `translate(300 344) scale(1.1) rotate(${t}) translate(-300 -340)`); this.g.back.setAttribute('transform', `translate(300 344) scale(1.1) rotate(${t * .4}) translate(-300 -340)`); this.g.ex.innerHTML = Cast.extras(this.id, this.o.expr); this.face(false, false); }
      if (this.o.pose !== old.pose || this.o.sign !== old.sign || this.o.expr !== old.expr) { this.t0 = performance.now(); this.arms(0); }
    }
    frame(now) {
      if (!this.g) return;
      if (this.o.sign && (!calm || (now | 0) % 3 === 0)) this.arms(now - (this.t0 || (this.t0 = now)));
      if (this.talk) { const m = (now / 95 | 0) % 2 === 0; if (m !== this.m) { this.m = m; this.face(m, false); } }
      else if (this.m) { this.m = false; this.face(false, false); }
      else if (now > this.blinkAt) { if (!this.bl) { this.bl = 1; this.face(false, true); this.blinkAt = now + 120; } else { this.bl = 0; this.face(false, false); this.blinkAt = now + 1900 + Math.random() * 3800; } }
    }
    kill() { live.delete(this); this.svg.remove(); }
  }
  let last = 0;
  (function loop(now) { requestAnimationFrame(loop); if (now - last < 30) return; last = now; live.forEach(f => { if (!f.svg.isConnected) live.delete(f); else f.frame(now); }); })(0);
  const CROP = '20 40 560 640', HEAD = '150 20 300 300';

  /* ---------- game model ---------- */
  let G = null, sprites = {}, busy = null, auto = false, skip = false, typing = null, runId = 0;
  const blank = () => ({ bg: 'black', cast: [], music: 'title', place: '', phone: null, log: [], speaker: null, sign: null });

  function model(e) { // keep the picture of the scene up to date, even while fast-forwarding
    const M = G.M;
    if (e.t === 'cmd') {
      if (e.c === 'bg') { M.bg = e.a; M.speaker = null; }
      if (e.c === 'music') M.music = e.a;
      if (e.c === 'cast') M.cast = e.a.split(/\s+/).filter(Boolean).map(x => { const [w, ex] = x.split(':'); return { id: w, expr: ex || 'neutral' }; });
      if (e.c === 'exit') M.cast = M.cast.filter(c => c.id !== e.a);
      if (e.c === 'later' && G.S.day === 5) M.nohud = true;
      if (e.c === 'news') M.log.push({ who: '', name: 'NEWS', text: e.a });
    }
    if (e.t === 'place') M.place = e.text;
    if (e.t === 'say') {
      if (e.who && CAST[e.who]) { let c = M.cast.find(x => x.id === e.who); if (!c) { c = { id: e.who, expr: 'neutral' }; M.cast.push(c); } if (e.expr) c.expr = e.expr; c.pose = e.pose || null; M.speaker = e.who; } else M.speaker = null;
      M.log.push({ who: e.who, name: e.label || (e.who ? CAST[e.who].name : ''), text: e.text, think: e.think });
    }
    if (e.t === 'phone') M.phone = { title: e.title, m: [] };
    if (e.t === 'msg') { M.phone.m.push(e); M.log.push({ who: e.who, name: e.label || (CAST[e.who] ? CAST[e.who].name : ''), text: e.text }); }
    if (e.t === 'phoneEnd') M.phone = null;
    if (M.log.length > 160) M.log.splice(0, 40);
  }

  /* ---------- painting ---------- */
  function paintBG() { if (el.bg.dataset.v === G.M.bg) return; el.bg.dataset.v = G.M.bg; const d = document.createElement('div'); d.innerHTML = Backgrounds.svg(G.M.bg); el.bg.appendChild(d); const old = [...el.bg.children].slice(0, -1); setTimeout(() => old.forEach(o => o.remove()), 750); }
  const tall = () => innerWidth < innerHeight;
  function paintCast() {
    const M = G.M, n = M.cast.length, P = tall();
    const slots = { 1: [50], 2: P ? [29, 71] : [32, 68], 3: P ? [20, 50, 80] : [21, 50, 79], 4: P ? [15, 38, 62, 85] : [14, 38, 62, 86], 5: [10, 30, 50, 70, 90], 6: [8, 25, 42, 58, 75, 92] }[Math.min(6, n)] || [];
    for (const id in sprites) if (!M.cast.find(c => c.id === id)) { const s = sprites[id]; delete sprites[id]; s.el.classList.add('out'); setTimeout(() => { s.fig.kill(); s.el.remove(); }, 320); }
    M.cast.forEach((c, i) => {
      let s = sprites[c.id]; const fit = G.S.wear[c.id];
      if (!s) { const d = document.createElement('div'); d.className = 'sp out'; d.style.left = (slots[i] || 50) + '%'; el.stage.appendChild(d); s = sprites[c.id] = { el: d, fig: new Figure(d, c.id, { expr: c.expr, outfit: fit, pose: c.pose }) }; requestAnimationFrame(() => requestAnimationFrame(() => d.classList.remove('out'))); }
      const sc = CAST[c.id].scale || 1, base = P ? (n > 4 ? 40 : n > 2 ? 49 : n > 1 ? 57 : 64) : n > 5 ? 88 : n > 4 ? 95 : 104;
      s.el.style.setProperty('--h', `calc(${base * sc}vh)`); s.el.style.setProperty('--dy', P ? '-18vh' : '13%'); s.el.style.left = (slots[i] !== undefined ? slots[i] : 50) + '%';
      s.el.classList.toggle('on', M.speaker === c.id || !M.speaker);
      const before = s.fig.o.expr, isS = M.speaker === c.id;
      s.fig.set({ expr: c.expr, outfit: fit, pose: c.pose || undefined, sign: isS && M.sign ? M.sign : undefined });
      if (before !== c.expr) { emote(s, c.expr); if (/shock|laugh|panic|happy|sparkle|angry/.test(c.expr)) { s.el.classList.remove('hop'); void s.el.offsetWidth; s.el.classList.add('hop'); } }
    });
  }
  const bubble = (bg, inner) => `<svg viewBox="0 0 100 100"><path d="M14 8H86Q94 8 94 16V70Q94 78 86 78H40L22 96L24 78H14Q6 78 6 70V16Q6 8 14 8Z" fill="${bg}" stroke="#fff" stroke-width="6"/><g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  const EMO = {
    laugh: bubble('#a86be0', '<path d="M22 34L34 26L44 36M56 36L66 26L78 34"/><path d="M26 48Q50 78 74 48Z" fill="#fff"/>'), happy: bubble('#ff8a4c', '<path d="M24 34Q32 24 40 34M60 34Q68 24 76 34M28 50Q50 70 72 50"/>'),
    shock: bubble('#e8413c', '<path d="M50 22V50M50 64V64.500" stroke-width="13"/>'), love: bubble('#ff4f87', '<path d="M50 66C20 46 28 22 40 24C46 24 50 32 50 34C50 32 54 24 60 24C72 22 80 46 50 66Z" fill="#fff"/>'),
    think: bubble('#5b86d8', '<path d="M28 44V44.500M50 44V44.500M72 44V44.500" stroke-width="13"/>'), deadpan: bubble('#7d7a92', '<path d="M28 44V44.500M50 44V44.500M72 44V44.500" stroke-width="13"/>'),
    angry: bubble('#c92f2f', '<path d="M42 20Q42 36 26 36M58 20Q58 36 74 36M42 66Q42 50 26 50M58 66Q58 50 74 50"/>'), sparkle: bubble('#f0b32a', '<path d="M50 18Q53 41 76 44Q53 47 50 70Q47 47 24 44Q47 41 50 18Z" fill="#fff"/>'),
    cringe: bubble('#4aa8c9', '<path d="M24 40Q32 30 40 40T56 40T72 40"/><path d="M30 58H70"/>'), blush: bubble('#ff8fb4', '<path d="M50 60C28 46 34 28 43 30C48 30 50 36 50 38C50 36 52 30 57 30C66 28 72 46 50 60Z" fill="#fff"/>')
  };
  function emote(s, ex) { s.el.querySelectorAll('.emo').forEach(x => x.remove()); if (!EMO[ex] || skip) return; const d = document.createElement('div'); d.className = 'emo'; d.innerHTML = EMO[ex]; s.el.appendChild(d); setTimeout(() => d.remove(), 1900); if (ex === 'shock') Sound.play('shock'); if (ex === 'love') Sound.play('love'); }

  const DAYS = ['', 'MON', 'TUE', 'WED', 'THU', 'FRI'];
  const cup = v => `<svg viewBox="0 0 24 28"><path d="M3 6H21L19 27H5Z" fill="#fff" stroke="#6b3f2a" stroke-width="2"/><path d="M${4.4 - 0} ${26 - v * 3.7}H${19.600}L18.500 26H5.500Z" fill="${v > 1 ? '#8a5230' : '#d3473f'}"/><path d="M2 3H22V7H2Z" fill="#4b2f23"/></svg>`;
  const headSVG = (id, ex) => `<svg viewBox="${HEAD}">${Cast.svg(id, { expr: ex || 'smile', pose: 'idle' })}</svg>`;
  const heads = {}; const head = (id, ex) => heads[id + ex] || (heads[id + ex] = headSVG(id, ex));
  function paintHUD() {
    const S = G.S; if (!S.day || G.M.nohud) { el.hud.innerHTML = ''; return; }
    let right = '';
    if (S.pov === 'colton') right = `<div class="tag stat" style="--c:#ff5c8d"><b>DOWN BAD</b><div class="therm"><u style="width:${Math.min(100, S.love)}%"></u></div><b>${Math.round(S.love)}%</b></div>`;
    else if (S.pov === 'colin') right = `<div class="tag stat" style="--c:#3f8f6d"><span>Net worth <b>${S.cash(S.money)}</b></span><span>Colinettes <b>${S.n(S.girls)}</b></span></div>`;
    else if (S.pov === 'alyssa') right = `<div class="tag stat ros" style="--c:#d03a52"><b>ROSTER</b><div class="chips">${Object.keys(S.roster).map(k => `<div class="chip ${S.roster[k]}">${head(k, 'smile')}</div>`).join('') || '<span>empty (for now)</span>'}${S.spark > 0 ? `<div class="chip free" title="free agent">${head('colin', 'soft')}</div>` : ''}</div></div>`;
    else right = `<div class="tag stat" style="--c:#c98a3c"><b>CLASS FOCUS</b><div class="therm"><u style="width:${S.focus}%"></u></div></div>`;
    el.hud.innerHTML = `<div class="tag where"><span class="d">${DAYS[S.day]}</span><b class="p">${esc(G.M.place)}</b><span class="cup" title="Mia's coffee">${cup(S.coffee)} Mia</span></div>${right}`;
  }
  function pop(txt, c) { if (skip) return; const d = document.createElement('div'); d.className = 'pop'; d.style.setProperty('--c', c); d.textContent = txt; el.pops.appendChild(d); setTimeout(() => d.remove(), 2600); }
  function stats(d) {
    const s = v => (v > 0 ? '+' : '−');
    if (d.love) { pop(`DOWN BAD +${Math.round(d.love)}%`, '#ff4f87'); Sound.play('love'); }
    if (d.money) { pop(`${s(d.money)}${G.S.cash(Math.abs(d.money))}`, d.money > 0 ? '#2f9e62' : '#c33a3a'); Sound.play(d.money > 0 ? 'cash' : 'bad'); }
    if (d.girls) pop(`${s(d.girls)}${G.S.n(Math.abs(d.girls))} COLINETTES`, '#c65fd6');
    if (d.coffee) { pop(d.coffee > 0 ? "MIA'S COFFEE UP" : "MIA'S COFFEE DOWN", d.coffee > 0 ? '#8a5230' : '#c33a3a'); Sound.play(d.coffee > 0 ? 'ding' : 'bad'); }
    if (d.spark > 0) { pop('✦ COLIN SPARK UP', '#e2a51f'); Sound.play('love'); }
    if (d.bond > 0) pop('BROMANCE UP', '#4668c5');
    if (d.focus) pop(d.focus > 0 ? 'CLASS FOCUS UP' : 'CLASS FOCUS DOWN', d.focus > 0 ? '#c98a3c' : '#8d8494');
    paintHUD();
  }
  function camera(who, sign) {
    if (el.cam.fig) { el.cam.fig.kill(); el.cam.fig = null; }
    if (!sign) { el.cam.hidden = true; return; }
    const M = G.M, i = M.cast.findIndex(c => c.id === who), rightSide = i < M.cast.length / 2 || M.cast.length === 1;
    el.cam.className = rightSide ? 'r' : 'l'; el.cam.style.setProperty('--c', CAST[who].color); el.cam.hidden = false;
    el.cam.innerHTML = `<div class="v"></div><div class="t"><b>${gl(sign)}</b><span>${esc(SIGNS[sign].how)}</span></div>`; el.cam.style.animation = 'none'; void el.cam.offsetWidth; el.cam.style.animation = '';
    el.cam.fig = new Figure(el.cam.querySelector('.v'), who, { expr: (M.cast[i] || {}).expr || 'smile', outfit: G.S.wear[who], sign, vb: CROP, par: 'xMidYMid slice', still: 1 });
    const got = store.get('signs', []); if (!got.includes(sign)) { got.push(sign); store.set('signs', got); }
  }
  function rich(t) { // markup for a line: [[SIGN]], *stress*
    return esc(t).split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|\*[^*]+\*)/).map(p => p.startsWith('**') ? { h: 'strong', e: 'strong', x: p.slice(2, -2) } : p.startsWith('[[') ? { h: 'b class="gloss"', e: 'b', x: gl(p.slice(2, -2)) } : p[0] === '*' && p.length > 2 ? { h: 'em', e: 'em', x: p.slice(1, -1) } : { x: p });
  }
  const plain = t => rich(t).map(p => p.h ? `<${p.h}>${p.x}</${p.e}>` : p.x).join('');

  function clearBits() { el.news.hidden = true; if (!G.M.phone) el.phone.hidden = true; el.ch.hidden = true; el.ch.innerHTML = ''; }
  function click() { return new Promise(r => { busy = r; }); }
  function advance() {
    Sound.boot();
    if (typing) { typing(); return; }
    if (busy) { const b = busy; busy = null; b(); }
  }

  /* ---------- showing events ---------- */
  async function showSay(e) {
    clearBits();
    const signs = [...e.text.matchAll(/\[\[([^\]]+)\]\]/g)].map(m => m[1]).filter(s => SIGNS[s]), who = e.who && CAST[e.who] ? e.who : null;
    G.M.sign = signs[0] || null; el.box.hidden = false; el.bar.hidden = false; el.hud.hidden = false;
    paintCast(); camera(who, who && signs[0]);
    el.box.className = (e.who || e.label ? '' : 'narr ') + (e.think ? 'think' : ''); el.box.style.setProperty('--c', who ? CAST[who].color : '#8d7a94');
    el.name.innerHTML = esc(e.label || (who ? CAST[who].name : '')) + (e.think ? '<small>(thinking)</small>' : '');
    const fig = who && sprites[who] && sprites[who].fig, parts = rich(e.text); let html = '';
    parts.forEach(p => { html += p.h ? `<${p.h}>` : ''; html += p.h && p.h[0] === 'b' ? `<s class="k">${p.x}</s>` : p.x.replace(/&\w+;|[\s\S]/g, c => c === ' ' ? ' ' : `<s>${c}</s>`); html += p.h ? `</${p.e}>` : ''; });
    // wrap words so lines never break in the middle of one
    el.text.innerHTML = html; const S = [...el.text.querySelectorAll('s')]; let i = 0, sign = 0, tm;
    const glosses = [...el.text.querySelectorAll('.gloss')]; glosses.forEach(b => b.style.visibility = 'hidden');
    const reveal = k => { const s = S[k]; s.style.opacity = 1; if (s.className === 'k') { s.parentNode.style.visibility = ''; if (signs.length > 1 && who) { const nm = signs[sign++]; if (nm && nm !== G.M.sign) { G.M.sign = nm; if (fig) fig.set({ sign: nm }); camera(who, nm); } } } };
    if (skip) { S.forEach((_, k) => reveal(k)); el.box.classList.add('done'); await wait(24); return; }
    if (fig && !e.think) fig.talk = true;
    await new Promise(done => {
      const fin = () => { clearInterval(tm); typing = null; while (i < S.length) reveal(i++); done(); };
      typing = fin; tm = setInterval(() => { for (let k = 0; k < 2 && i < S.length; k++) reveal(i++); if (i % 6 === 0 && !e.think) Sound.play('blip', who); if (i >= S.length) fin(); }, 30);
    });
    if (fig) fig.talk = false; el.box.classList.add('done');
    if (auto) { let t; await Promise.race([click(), new Promise(r => { t = setTimeout(r, 900 + e.text.length * 42 + signs.length * 1200); })]); clearTimeout(t); busy = null; } else await click();
  }
  function lineup(host, list) { list.forEach(f => f.kill()); host.innerHTML = ''; }
  function showChoice(e) {
    skip = false; barState(); clearBits(); camera(null); el.hud.hidden = false; el.bar.hidden = false; el.box.hidden = true;
    const col = CAST[e.who] ? CAST[e.who].color : '#ef4f86', sgn = e.opts.some(o => o.sign), figs = []; let show = store.get('gloss', false);
    if (!sgn && !G.M.phone) G.M.speaker = e.who; G.M.sign = null; paintCast();
    el.ch.style.setProperty('--c', col); el.ch.hidden = false; el.ch.scrollTop = 0;
    return new Promise(res => {
      const pick = i => { if (e.opts[i].locked) return Sound.play('buzz'); Sound.play('pick'); figs.forEach(f => f.kill()); el.ch.hidden = true; G.M.log.push({ who: e.who, name: CAST[e.who] ? CAST[e.who].name : '', text: '▶ ' + (e.opts[i].text || gl(e.opts[i].sign)), pick: 1 }); keyPick = null; res(i); };
      const best = e.opts.some(o => o.best);
      el.ch.innerHTML = `<h2><span>${esc((CAST[e.who] || { name: 'You' }).name.toUpperCase())}</span><br>${plain(e.prompt)}</h2>` + (sgn ? `<div class="signs">${e.opts.map((o, i) => `<button class="sopt" data-i="${i}" style="animation-delay:${i * .07}s"><div class="v"></div><b>${show ? gl(o.sign) : '???'}</b></button>`).join('')}</div><button class="link">${show ? 'hide the translations' : 'I forgot. Show me what they mean.'}</button>`
        : `<div class="opts ${e.opts.length > 5 ? 'many' : ''}">` + e.opts.map((o, i) => `<button class="opt ${o.best ? 'best' : best ? 'meh' : ''}" data-i="${i}" style="animation-delay:${i * .06}s" ${o.locked ? 'disabled' : ''}>${o.locked ? '🔒 ' : ''}${plain(o.text)}${o.hint ? `<small>${plain(o.hint)}</small>` : ''}</button>`).join('') + '</div>');
      if (sgn) {
        el.ch.querySelectorAll('.sopt').forEach((b, i) => { figs.push(new Figure(b.querySelector('.v'), e.who, { expr: ({ LOVE: 'love', SORRY: 'sad', AWKWARD: 'cringe', 'BREAK-UP': 'sad', JEALOUS: 'angry', WRONG: 'deadpan' })[e.opts[i].sign] || 'smile', outfit: G.S.wear[e.who], sign: e.opts[i].sign, vb: CROP, par: 'xMidYMid slice', still: 1 })); });
        const lk = el.ch.querySelector('.link'); lk.onclick = ev => { ev.stopPropagation(); show = !show; store.set('gloss', show); el.ch.querySelectorAll('.sopt b').forEach((b, i) => b.textContent = show ? gl(e.opts[i].sign) : '???'); lk.textContent = show ? 'hide the translations' : 'I forgot. Show me what they mean.'; };
      }
      el.ch.querySelectorAll('[data-i]').forEach(b => { b.onclick = ev => { ev.stopPropagation(); pick(+b.dataset.i); }; b.onmouseenter = () => Sound.play('hover'); });
      keyPick = i => { if (e.opts[i]) pick(i); };
    });
  }
  let keyPick = null;
  function showQuiz(e) {
    skip = false; barState(); clearBits(); camera(null); el.box.hidden = true; G.M.sign = null; paintCast(); el.ch.style.setProperty('--c', CAST.mia.color); el.ch.hidden = false; el.ch.scrollTop = 0;
    return new Promise(res => {
      el.ch.innerHTML = `<h2><span>MIA'S POP QUIZ</span><br>What is she signing?</h2><div class="camwide"></div>` + e.opts.map((o, i) => `<button class="opt" data-i="${i}">${plain(o)}</button>`).join('');
      const f = new Figure(el.ch.querySelector('.camwide'), 'mia', { expr: 'smile', outfit: G.S.wear.mia, sign: e.sign, vb: CROP, par: 'xMidYMid slice', still: 1 }); let done = false;
      const pick = i => { if (done) return; done = true; keyPick = null; const ok = i === e.right, b = el.ch.querySelectorAll('.opt'); b[i].classList.add(ok ? 'good' : 'no'); b[e.right].classList.add('good'); Sound.play(ok ? 'right' : 'bad'); const got = store.get('signs', []); if (!got.includes(e.sign)) { got.push(e.sign); store.set('signs', got); } setTimeout(() => { f.kill(); el.ch.hidden = true; res(i); }, 1250); };
      el.ch.querySelectorAll('.opt').forEach(b => b.onclick = ev => { ev.stopPropagation(); pick(+b.dataset.i); }); keyPick = i => { if (e.opts[i] !== undefined) pick(i); };
    });
  }
  async function showAuto(e) { if (skip) return; pop(`${CAST[e.who].name.toUpperCase()} CHOSE: ${e.sign ? gl(e.sign) : e.text.replace(/[*]/g, '').slice(0, 60)}`, CAST[e.who].color); await wait(500); }
  function paintPhone() {
    const P = G.M.phone; el.phone.hidden = !P; if (!P) return; const me = G.S.pov;
    el.phone.innerHTML = `<header>${esc(P.title)}</header><div class="m">${P.m.slice(-14).map((m, i, a) => { const c = CAST[m.who]; if (!m.who && !m.label) return `<div class="msg sys"><p>${plain(m.text)}</p></div>`; return `<div class="msg ${m.who === me ? 'me' : ''}" style="--c:${c ? c.color : '#8d7a94'}${i < a.length - 1 ? ';animation:none' : ''}"><small>${esc(m.label || (c ? c.name : ''))}</small><p>${plain(m.text)}</p></div>`; }).join('')}</div><footer>tap to continue</footer>`;
  }
  async function showMsg(e) { el.ch.hidden = true; el.box.hidden = true; camera(null); paintPhone(); if (skip) return wait(20); Sound.play('ding'); if (auto) await Promise.race([click(), wait(900 + e.text.length * 40)]); else await click(); busy = null; }
  async function showCard(cls, html, ms, sound) {
    el.card.className = cls; el.card.innerHTML = html; el.card.hidden = false; el.card.style.animation = 'none'; void el.card.offsetWidth; el.card.style.animation = ''; if (sound) Sound.play(sound);
    if (skip) await wait(160); else await Promise.race([click(), wait(ms)]); busy = null;
  }
  function rain(kind) {
    const set = { hearts: ['💗', '💕', '💖'], money: ['💵', '💸', '🤑'], confetti: ['🎉', '✨', '🎊', '⭐'], coffee: ['☕', '🤎', '☕'], horse: ['🐴', '🥕', '🐎'], ily: ['🤟', '🤟', '💗'] }[kind]; if (!set) return;
    for (let i = 0; i < 34; i++) { const s = document.createElement('i'); s.textContent = set[i % set.length]; s.style.cssText = `left:${Math.random() * 100}%;font-size:${18 + Math.random() * 30}px;--dx:${Math.random() * 160 - 80}px;--r:${Math.random() * 720 - 360}deg;animation-duration:${1.9 + Math.random() * 1.9}s;animation-delay:${Math.random() * .9}s`; el.fx.appendChild(s); setTimeout(() => s.remove(), 5000); }
  }
  async function showCmd(e) {
    switch (e.c) {
      case 'bg': clearBits(); camera(null); G.M.sign = null; paintBG(); break;
      case 'cast': case 'exit': camera(null); G.M.sign = null; G.M.speaker = null; paintCast(); if (!skip) await wait(180); break;
      case 'music': Sound.music(e.a); break;
      case 'fx':
        if (skip) break; if (e.a === 'shake') { el.game.classList.remove('shake'); void el.game.offsetWidth; el.game.classList.add('shake'); Sound.play('boom'); }
        else if (e.a === 'flash') { const d = document.createElement('div'); d.className = 'flash'; el.fx.appendChild(d); setTimeout(() => d.remove(), 520); }
        else { rain(e.a); Sound.play(e.a === 'money' ? 'cash' : e.a === 'hearts' ? 'love' : 'ding'); } break;
      case 'sfx': Sound.play(e.a); break;
      case 'toast': pop(e.a, '#5b4b8a'); break;
      case 'later': el.box.hidden = true; camera(null); G.M.sign = null; await showCard('', `<div class="mid">${plain(e.a)}</div>`, 1900); el.card.hidden = true; paintHUD(); break;
      case 'news': el.news.innerHTML = `<b>BREAKING</b><span>${plain(e.a)}</span>`; el.news.hidden = false; el.news.style.animation = 'none'; void el.news.offsetWidth; el.news.style.animation = ''; el.box.hidden = true; if (!skip) { Sound.play('buzz'); await Promise.race([click(), wait(2200 + e.a.length * 45)]); busy = null; } break;
      case 'chaos': {
        el.box.hidden = true; camera(null); if (skip) break;
        const names = DATA.chaos, k = names[e.a] || e.a; el.card.className = ''; el.card.hidden = false; el.card.innerHTML = '<div class="mid">🎲 RANDOM EVENT 🎲</div><div class="spin"></div><div class="sm">Colin\'s life picks one at random. Nobody is in charge.</div>';
        const all = Object.values(names); for (let i = 0; i < 15; i++) { el.card.querySelector('.spin').textContent = all[(i * 7 + 3) % all.length]; Sound.play('hover'); await wait(55 + i * 9); }
        el.card.querySelector('.spin').textContent = k; Sound.play('win'); await Promise.race([click(), wait(1700)]); busy = null; el.card.hidden = true; break;
      }
    }
  }
  function showRoster() {
    skip = false; barState(); el.box.hidden = true; camera(null); const S = G.S, st = Object.assign({}, S.roster), keys = Object.keys(st);
    return new Promise(res => {
      const free = S.spark > 0, D = DATA.scout;
      const card = (k, f) => `<div class="rc ${f ? 'free' : st[k]}" data-k="${k}"><div class="v">${`<svg viewBox="92 12 416 333" preserveAspectRatio="xMidYMin slice">${Cast.svg(k, { expr: f ? 'soft' : st[k] === 'cut' ? 'cry' : 'smile', pose: 'idle' })}</svg>`}</div><div class="i"><b>${D[k].name}</b><i>${D[k].pos}</i><div class="bars">${D[k].bars.map(b => `<span>${b[0]}</span><u><s style="width:${b[1]}%"></s></u>`).join('')}</div>${D[k].note}</div>${f ? '<div class="seg" style="border-color:#f6c445"><button disabled>UNSIGNED. WEIRD!</button></div>' : `<div class="seg">${['start', 'bench', 'cut'].map(v => `<button data-v="${v}" class="${st[k] === v ? 'on' : ''}">${v.toUpperCase()}</button>`).join('')}</div>`}</div>`;
      const draw = () => {
        const n = keys.filter(k => st[k] === 'start').length;
        el.over.innerHTML = `<div class="sheet"><h1>ROSTER MANAGEMENT</h1><p>General Manager: Alyssa. Tap to START, BENCH or CUT. League rules allow <b>two starters</b>.</p><div class="roster">${keys.map(k => card(k)).join('')}${free ? card('colin', 1) : ''}</div><button class="btn go" ${n > 2 ? 'disabled' : ''}>${n > 2 ? `Over the salary cap! Bench someone (${n}/2)` : `Lock in the lineup (${n}/2 starting)`}</button></div>`;
        el.over.querySelectorAll('.seg button[data-v]').forEach(b => b.onclick = () => { const k = b.closest('.rc').dataset.k, v = b.dataset.v; if (v === 'start' && st[k] !== 'start' && keys.filter(x => st[x] === 'start').length >= 2) { Sound.play('buzz'); pop('Salary cap! Two starters max.', '#c33a3a'); return; } st[k] = v; Sound.play(v === 'cut' ? 'bad' : 'pick'); const y = el.over.scrollTop; draw(); el.over.scrollTop = y; });
        el.over.querySelector('.go').onclick = () => { Sound.play('win'); el.over.hidden = true; el.over.innerHTML = ''; res(st); };
      };
      el.over.hidden = false; el.over.scrollTop = 0; draw();
    });
  }
  async function show(e) {
    switch (e.t) {
      case 'say': return showSay(e);
      case 'msg': return showMsg(e);
      case 'choice': return showChoice(e);
      case 'quiz': return showQuiz(e);
      case 'auto': return showAuto(e);
      case 'stat': return stats(e.d);
      case 'pov': case 'place': return paintHUD();
      case 'wear': return paintCast();
      case 'phone': clearBits(); camera(null); el.box.hidden = true; return paintPhone();
      case 'phoneEnd': el.phone.hidden = true; return;
      case 'roster': return showRoster();
      case 'day': el.box.hidden = true; camera(null); await showCard('day', `<div class="big">${esc(e.text)}</div><div class="sm">${esc(DATA.days[e.n] || '')}</div><div class="dots">${DAYS.slice(1).map((d, i) => `<i class="${i + 1 < e.n ? 'x' : i + 1 === e.n ? 'now' : ''}">${d[0]}</i>`).join('')}</div>`, 3600, 'day'); el.card.hidden = true; return paintHUD();
      case 'cmd': return showCmd(e);
    }
  }

  /* ---------- the main loop, saving and rewinding ---------- */
  const INTER = /^(choice|quiz|roster)$/;
  function save() { store.set('save', { v: VERSION, seed: G.seed, mode: G.mode, log: G.log, at: G.count, day: G.S.day }); }
  async function play(sv) {
    const id = ++runId; Object.values(sprites).forEach(s => { s.fig.kill(); s.el.remove(); }); sprites = {}; busy = typing = keyPick = null; auto = skip = false; barState();
    G = { seed: sv.seed, mode: sv.mode, log: sv.log.slice(), count: 0, marks: [], S: Engine.newState(sv.seed, sv.mode), M: blank() };
    const gen = Engine.run(G.S, sv.scene || 'main'), target = sv.at || 0; let reply, li = 0;
    el.over.hidden = true; el.over.innerHTML = ''; el.card.hidden = true; clearBits(); camera(null);
    while (id === runId) {
      const r = gen.next(reply); reply = undefined; if (r.done) return toTitle();
      const e = r.value; G.count++; model(e);
      if (INTER.test(e.t)) G.marks.push(G.count);
      if (G.count < target) { if (INTER.test(e.t)) reply = G.log[li++]; if (e.t === 'phoneEnd') el.phone.hidden = true; continue; }
      if (G.count === target) { paintBG(); Sound.music(G.M.music); paintCast(); paintHUD(); if (G.M.phone) paintPhone(); }
      if (e.t === 'say' || e.t === 'msg' || INTER.test(e.t)) save();
      if (e.t === 'ending') { finish(e.id); return; }
      const v = await show(e); if (id !== runId) return;
      if (INTER.test(e.t)) { G.log = G.log.slice(0, li); G.log.push(v); li++; reply = v; }
    }
  }
  function rewind() { // back to the last decision
    const m = G.marks, here = INTER.test('choice') && !el.ch.hidden ? m.length - 2 : m.length - 1; if (here < 0) return false;
    play({ seed: G.seed, mode: G.mode, log: G.log.slice(0, here), at: m[here] }); return true;
  }
  const start = mode => { Sound.boot(); play({ seed: (Math.random() * 2147483000 | 0) + 1, mode, log: [], at: 0 }); };

  /* ---------- menus ---------- */
  function barState() { el.bar.querySelector('[data-b=auto]').classList.toggle('on', auto); el.bar.querySelector('[data-b=skip]').classList.toggle('on', skip); }
  function sheet(html) { el.over.innerHTML = `<div class="sheet">${html}</div>`; el.over.hidden = false; el.over.scrollTop = 0; }
  const closeOver = () => { el.over.hidden = true; el.over.innerHTML = ''; };
  const on = (s, f) => el.over.querySelectorAll(s).forEach(b => b.onclick = ev => { ev.stopPropagation(); Sound.play('pick'); f(b); });
  const sndBtns = () => `<button class="btn sm" data-s="m">Music: ${Sound.on.m ? 'on' : 'off'}</button><button class="btn sm" data-s="s">Sounds: ${Sound.on.s ? 'on' : 'off'}</button>`;
  const bindSnd = () => on('[data-s]', b => { const k = b.dataset.s, v = Sound.toggle(k); b.textContent = (k === 'm' ? 'Music: ' : 'Sounds: ') + (v ? 'on' : 'off'); });
  function openMenu() {
    sheet(`<h1>Class is paused</h1><p>Your spot saves itself after every line, so you can close this tab whenever.</p><div class="btns"><button class="btn go" data-x="back">Back to class</button></div><div class="btns"><button class="btn" data-x="rewind">Undo last choice</button><button class="btn" data-x="ends">Endings</button><button class="btn" data-x="title">Quit to title</button></div><div class="btns">${sndBtns()}</div>`);
    bindSnd(); on('[data-x]', b => ({ back: closeOver, rewind: () => { if (!rewind()) pop('Nothing to undo yet', '#8d7a94'); else closeOver(); }, ends: () => endings(openMenu), title: toTitle })[b.dataset.x]());
  }
  function openLog() { sheet(`<h1>What just happened</h1><div class="panel">${G.M.log.slice(-90).map(l => `<div class="logl ${l.pick ? 'pick' : ''}" style="--c:${CAST[l.who] ? CAST[l.who].color : '#8d7a94'}">${l.name ? `<b>${esc(l.name)}</b>` : ''}${l.think ? '<i>' : ''}${plain(l.text)}${l.think ? '</i>' : ''}</div>`).join('') || 'Nothing yet.'}</div><button class="btn go" data-x>Close</button>`); on('[data-x]', closeOver); const p = el.over.querySelector('.panel'); p.scrollTop = p.scrollHeight; }
  function openSigns(back) {
    const got = store.get('signs', []), all = Object.keys(SIGNS), who = ['mia', 'colton', 'colin', 'alyssa']; let w = 0, cur = got[got.length - 1] || null, fig;
    sheet(`<h1>Sign collection: ${got.length} of ${all.length}</h1><div class="dict"><div class="show"><div class="v"></div><div class="t"></div></div><div class="panel"><div class="grid">${all.map(s => `<button class="gbtn" data-g="${s}" ${got.includes(s) ? '' : 'disabled'}>${got.includes(s) ? gl(s) : '???'}</button>`).join('')}</div></div></div><p style="font-size:14px">Cartoon hands, simplified on purpose. For the real thing, ask Mia.</p><div class="btns"><button class="btn" data-w>Switch signer</button><button class="btn go" data-x>Close</button></div>`);
    const draw = () => { if (fig) fig.kill(); const id = who[w]; fig = new Figure(el.over.querySelector('.show .v'), id, { expr: 'smile', sign: cur || undefined, pose: cur ? undefined : 'wave', vb: CROP, par: 'xMidYMid slice', still: 1 }); el.over.querySelector('.show .t').innerHTML = cur ? `<b>${gl(cur)}</b>${esc(SIGNS[cur].how)}` : '<b>No signs yet</b>Play the story and every sign you see gets saved here.'; el.over.querySelectorAll('.gbtn').forEach(b => b.classList.toggle('on', b.dataset.g === cur)); };
    draw(); on('.gbtn', b => { cur = b.dataset.g; draw(); }); on('[data-w]', () => { w = (w + 1) % 4; draw(); }); on('[data-x]', () => { if (fig) fig.kill(); back ? back() : closeOver(); });
  }
  function endings(back) {
    const got = store.get('ends', []), E = DATA.endings, ids = Object.keys(E);
    sheet(`<h1>Endings: ${ids.filter(i => got.includes(i)).length} of ${ids.length}</h1><div class="panel"><div class="end">${ids.map((k, i) => got.includes(k) ? `<div class="ecard ${E[k].star ? 'star' : ''}"><b>${i + 1}. ${E[k].title}</b>${E[k].sub}</div>` : `<div class="ecard no"><b>${i + 1}. ???</b>Hint: ${E[k].hint}</div>`).join('')}</div></div><button class="btn go" data-x>Close</button>`); on('[data-x]', () => back ? back() : closeOver());
  }
  function finish(id) {
    const E = DATA.endings[id], S = G.S, ids = Object.keys(DATA.endings), got = store.get('ends', []), isNew = !got.includes(id); if (isNew) { got.push(id); store.set('ends', got); }
    store.del('save'); el.box.hidden = el.bar.hidden = el.hud.hidden = true; camera(null); clearBits(); Sound.music('ending'); Sound.play('win'); rain(E.rain || 'confetti');
    el.over.innerHTML = `<div id="ending"><div class="no">ENDING ${ids.indexOf(id) + 1} OF ${ids.length}${isNew ? ' · NEW!' : ''}</div><h1>${E.title}</h1><p style="max-width:36em;font-size:20px;margin:0">${E.sub}</p><div class="rep"><h2>Final report card, signed by Mia</h2>${DATA.report(S).map(r => `<div><span>${r[0]}</span><b>${esc(r[1])}</b></div>`).join('')}</div><div class="btns"><button class="btn go" data-x="again">Play again</button><button class="btn" data-x="last">Undo the last choice</button><button class="btn" data-x="ends">All endings</button><button class="btn" data-x="title">Title</button></div></div>`;
    el.over.hidden = false; el.over.scrollTop = 0; const html = () => finish(id);
    on('[data-x]', b => ({ again: () => pickMode(), last: () => rewind(), ends: () => endings(html), title: toTitle })[b.dataset.x]());
  }
  function pickMode() {
    sheet(`<h1>Whose week is it?</h1><p>Play everyone for the full story, or follow one person and find out what the others did the way everybody does: in class the next day.</p><button class="btn go" data-m="all">Play all three (the full week, about 45 min)</button><div class="who">${['alyssa', 'colin', 'colton'].map(k => `<button class="wcard" data-m="${k}" style="--c:${CAST[k].color}"><div class="v"><svg viewBox="110 10 380 410" preserveAspectRatio="xMidYMin slice">${Cast.svg(k, { expr: { alyssa: 'smug', colin: 'smirk', colton: 'blush' }[k], pose: 'idle' })}</svg></div><b>${CAST[k].name}</b><span>${DATA.blurb[k]}</span></button>`).join('')}</div><button class="btn sm" data-x>Back</button>`);
    on('[data-m]', b => start(b.dataset.m)); on('[data-x]', toTitle);
  }
  let titleFigs = [];
  function toTitle() {
    runId++; busy = typing = keyPick = null; Object.values(sprites).forEach(s => { s.fig.kill(); s.el.remove(); }); sprites = {}; G = null; titleFigs.forEach(f => f.kill()); titleFigs = [];
    [el.box, el.bar, el.hud, el.phone, el.ch, el.news, el.card, el.cam].forEach(x => x.hidden = true); if (el.cam.fig) { el.cam.fig.kill(); el.cam.fig = null; } el.fx.innerHTML = ''; Sound.music('title');
    const sv = store.get('save', null), ok = sv && sv.v === VERSION && sv.at > 3, P = tall();
    el.over.innerHTML = `<div id="title"><div style="position:absolute;inset:0">${Backgrounds.svg('classroom.party').replace('<svg', '<svg style="width:100%;height:100%;display:block"')}</div>${Array.from({ length: 16 }, (_, i) => `<i class="petal" style="left:${i * 6.6}%;font-style:normal;font-size:${14 + (i * 7) % 18}px;--dx:${(i % 5 - 2) * 50}px;--r:${i * 60}deg;animation-duration:${8 + (i * 3) % 8}s;animation-delay:-${i * 1.3}s">💗</i>`).join('')}<div class="cast"></div><div class="shade"></div><div class="logo"><div class="a">Love <span>Language</span></div><div class="b">The Last Week of ASL</div></div><div class="menu">${ok ? `<button class="btn go" data-x="cont">Continue (${['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][sv.day] || 'Monday'})</button>` : ''}<div class="btns"><button class="btn ${ok ? '' : 'go'}" data-x="new">${ok ? 'New game' : 'Start the week'}</button><button class="btn" data-x="signs">Signs</button><button class="btn" data-x="ends">Endings</button></div><div class="btns">${sndBtns()}</div><div class="fine">A loving parody of four people who should have been practicing. Nobody in this game is a licensed anything.</div></div></div>`;
    el.over.hidden = false; const host = el.over.querySelector('.cast');
    [['colton', P ? 17 : 17, 'blush'], ['colin', P ? 62 : 62, 'smirk'], ['alyssa', P ? 40 : 39, 'smug'], ['mia', P ? 85 : 84, 'happy']].forEach(([id, x, ex], i) => { const d = document.createElement('div'); d.className = 'sp on'; d.style.cssText = `left:${x}%;--h:${(P ? 56 : 94) * (CAST[id].scale || 1)}vh;--dy:${P ? '-19vh' : '20%'};z-index:${[2, 2, 3, 3][i]}`; host.appendChild(d); titleFigs.push(new Figure(d, id, { expr: ex, sign: { colton: 'SWEETHEART', alyssa: undefined, colin: undefined, mia: 'ILY' }[id], pose: id === 'colin' ? 'hip' : undefined })); });
    bindSnd(); on('[data-x]', b => { Sound.boot(); ({ cont: () => play(sv), new: pickMode, signs: () => openSigns(toTitle), ends: () => endings(toTitle) })[b.dataset.x](); });
  }

  /* ---------- input ---------- */
  el.box.onclick = el.stage.onclick = el.bg.onclick = el.phone.onclick = el.card.onclick = el.news.onclick = advance;
  el.game.addEventListener('click', e => { if (e.target === el.game) advance(); });
  el.bar.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); Sound.boot(); Sound.play('hover');
    ({ menu: openMenu, signs: () => openSigns(), log: openLog, auto: () => { auto = !auto; skip = false; barState(); if (auto) advance(); }, skip: () => { skip = !skip; auto = false; barState(); if (skip) advance(); } })[b.dataset.b](); b.blur();
  };
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') { if (!G) return; if (el.over.hidden) openMenu(); else if (el.over.querySelector('[data-x=back],.sheet [data-x=""]')) closeOver(); return; }
    if (!el.over.hidden || !G) return;
    if (/^[1-9]$/.test(e.key) && keyPick) { keyPick(+e.key - 1); return; }
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { if (document.activeElement && document.activeElement.matches('#choices button')) return; e.preventDefault(); if (!e.repeat) advance(); }
    if (e.key === 'a') el.bar.querySelector('[data-b=auto]').click(); if (e.key === 's') el.bar.querySelector('[data-b=skip]').click(); if (e.key === 'l') openLog();
  });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (G) paintCast(); else if (el.over.querySelector('#title')) toTitle(); }, 200); });
  addEventListener('pointerdown', () => Sound.boot(), { once: true });
  window.GAME = { play, start, jump: (scene, mode, tweak) => { play({ seed: 7, mode: mode || 'all', log: [], at: 0, scene }); if (tweak) tweak(G.S); }, get typing() { return !!typing; }, get waiting() { return !!busy; }, get G() { return G; }, advance, finish };
  toTitle();
})();
