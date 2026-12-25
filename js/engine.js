/* Story engine: turns the plain-text script in js/story/*.js into a playable, saveable game.

   SCRIPT CHEAT SHEET (indent with 2 spaces to nest)
     == scene_name                       start a scene
     @bg classroom                       change background         @music romance   change music
     @cast mia:happy colin:smirk         who is on screen (auto-spaced)
     @wear colin ceo                     change an outfit         @exit colin
     > text                              narration
     mia happy: text                     a line (expression optional; add (pose) to pose)
     ~colton panic: text                 an inner thought
     "Reporter": text                    a voice with no sprite
     [[COFFEE]]                          inside a line: the speaker signs it
     {girls}                             inside a line: show a value
     $ love += 8; f.hoodie = 1           change the state (f = story flags)
     ? colton: prompt                    a choice, followed by "- option | small hint"
     - [if cond] [need cond] [best] [sign LOVE] [fate 3] option text
     @quiz COFFEE | right | wrong | wrong      then indented @right and @wrong blocks
     @if cond / @elif cond / @else
     @phone Chat name                    indented lines become text messages
     @scene name / @ep colton name / @chaos    jump into other scenes                         */
(function (G) {
  'use strict';
  const scenes = {};
  const SAY = /^(~?)([a-z][a-z0-9]*)(?:\s+([a-z]+))?(?:\s*\(([a-z]+)\))?:\s+(.*)$/, VOICE = /^"([^"]+)":\s+(.*)$/;

  function parse(src) {
    const L = src.split('\n').map(r => ({ i: r.search(/\S/), s: r.trim() })).filter(l => l.s && !l.s.startsWith('# '));
    let p = 0;
    const bad = l => { throw new Error('Script: cannot read line: ' + l.s); };
    function block(ind) {
      const out = [];
      while (p < L.length && L[p].i >= ind && !L[p].s.startsWith('== ')) {
        const l = L[p], s = l.s; if (l.i > ind) bad(l);
        const kids = () => (p < L.length && L[p].i > ind && !L[p].s.startsWith('== ')) ? block(L[p].i) : [];
        if (/^@(elif|else|right|wrong)\b/.test(s) || s.startsWith('- ')) break;
        p++;
        if (s.startsWith('>')) out.push({ t: 'say', text: s.slice(1).trim() });
        else if (s.startsWith('$')) out.push({ t: 'js', c: s.slice(1).trim() });
        else if (s.startsWith('?')) {
          const m = s.match(/^\?\s*([a-z0-9]+):\s*(.*)$/) || bad(l), o = { t: 'choice', who: m[1], prompt: m[2], opts: [] };
          while (p < L.length && L[p].i === ind && L[p].s.startsWith('- ')) {
            let x = L[p].s.slice(2).trim(), b, q = { }; p++;
            while ((b = x.match(/^\[(if|need|best|sign|fate)\s*([^\]]*)\]\s*/))) { q[b[1]] = b[2] || true; x = x.slice(b[0].length); }
            const h = x.split(/\s*\|\s*/); q.text = h[0].trim(); q.hint = (h[1] || '').trim(); q.kids = kids(); o.opts.push(q);
          }
          if (!o.opts.length) bad(l); out.push(o);
        } else if (s.startsWith('@')) {
          const m = s.match(/^@(\w+)\s*(.*)$/), cmd = m[1], a = m[2];
          if (cmd === 'if') {
            const n = { t: 'if', br: [[a, kids()]] };
            while (p < L.length && L[p].i === ind && /^@(elif|else)\b/.test(L[p].s)) { const c = L[p].s.replace(/^@(elif|else)\s*/, '') || 'true'; p++; n.br.push([c, kids()]); }
            out.push(n);
          } else if (cmd === 'quiz') {
            const q = a.split('|').map(v => v.trim()), n = { t: 'quiz', sign: q[0], opts: q.slice(1), right: [], wrong: [] };
            if (p < L.length && L[p].i > ind) { const ci = L[p].i; while (p < L.length && L[p].i === ci && /^@(right|wrong)$/.test(L[p].s)) { const k = L[p].s.slice(1); p++; n[k] = (p < L.length && L[p].i > ci) ? block(L[p].i) : []; } }
            out.push(n);
          } else if (cmd === 'phone') out.push({ t: 'phone', title: a, kids: kids() });
          else out.push({ t: 'cmd', c: cmd, a });
        } else {
          let m = s.match(VOICE);
          if (m) out.push({ t: 'say', label: m[1], text: m[2] });
          else { m = s.match(SAY) || bad(l); out.push({ t: 'say', think: !!m[1], who: m[2], expr: m[3], pose: m[4], text: m[5] }); }
        }
      }
      return out;
    }
    while (p < L.length) { const l = L[p]; if (!l.s.startsWith('== ')) bad(l); p++; const nm = l.s.slice(3).trim(); if (scenes[nm]) throw new Error('Scene written twice: ' + nm); scenes[nm] = block(0); }
  }

  /* ---------- state ---------- */
  function newState(seed, mode) {
    const S = {
      seed: seed || 1, mode: mode || 'all', day: 0, pov: 'class', place: '',
      coffee: 3, focus: 50, love: 17, honest: 0, denial: 0, yearn: 0, bond: 0,
      money: 43, girls: 0, clout: 212, chaos: 0, heart: 0, app: '', spark: 0,
      roster: {}, f: {}, wear: {}, seen: [], told: '', end: ''
    };
    const hid = (k, v) => Object.defineProperty(S, k, { value: v, enumerable: false });
    hid('rand', () => { S.seed = (S.seed * 16807) % 2147483647; return (S.seed & 0xfffffff) / 0x10000000; });
    hid('pick', (...a) => a[Math.floor(S.rand() * a.length)]);
    hid('n', v => Math.round(v).toLocaleString('en-US'));
    hid('cash', v => { v = Math.round(v); const u = [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']].find(x => Math.abs(v) >= x[0]); return (v < 0 ? '-$' : '$') + (u ? (Math.abs(v) / u[0]).toFixed(1).replace(/\.0$/, '') + ' ' + u[1] : Math.abs(v).toLocaleString('en-US')); });
    hid('active', () => ['squash', 'crew', 'mit', 'matcha', 'barry'].filter(k => S.roster[k] === 'start' || S.roster[k] === 'bench'));
    hid('starters', () => ['squash', 'crew', 'mit', 'matcha', 'barry'].filter(k => S.roster[k] === 'start'));
    hid('APP', () => ({ coffee: 'Percolate', hands: 'HandsUp', selfie: 'Disappointed Colin' }[S.app] || 'the app'));
    hid('MAN', k => ({ squash: 'Squash Guy', crew: 'Crew Guy', mit: 'MIT Man', matcha: 'Matcha Guy', barry: 'A Cappella Guy', colin: 'Colin' }[k] || k));
    hid('list', a => a.length < 2 ? (a[0] || 'nobody') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
    return S;
  }
  const fc = {};
  const ev = (S, c) => (fc[c] || (fc[c] = new Function('S', 'with(S){return (' + c + ')}')))(S);
  const ex = (S, c) => (fc['$' + c] || (fc['$' + c] = new Function('S', 'with(S){' + c + '}')))(S);
  const TRACK = ['love', 'coffee', 'money', 'girls', 'spark', 'bond', 'heart', 'focus', 'chaos'];
  const clamp = S => { S.coffee = Math.max(0, Math.min(5, S.coffee)); S.focus = Math.max(0, Math.min(100, S.focus)); };

  /* ---------- running a scene ---------- */
  function* run(S, name, phone) {
    if (!scenes[name]) throw new Error('No scene called ' + name);
    yield* block(S, scenes[name], phone);
  }
  const mine = (S, who) => S.mode === 'all' || who === 'all' || S.mode === who;
  function fate(S, opts) { // the dice decide for characters you are not playing
    let tot = 0; const w = opts.map(o => { const v = o.locked ? 0 : (o.fate === undefined ? 1 : +ev(S, String(o.fate))); tot += v; return v; });
    let r = S.rand() * tot; for (let i = 0; i < w.length; i++) { r -= w[i]; if (r < 0 && w[i]) return i; }
    return Math.max(0, opts.findIndex(o => !o.locked));
  }
  function* block(S, nodes, phone) {
    for (const n of nodes) {
      switch (n.t) {
        case 'say': {
          const text = n.text.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c));
          yield { t: phone ? 'msg' : 'say', who: n.who, label: n.label, expr: n.expr, pose: n.pose, think: n.think, text }; break;
        }
        case 'js': {
          const b = {}; TRACK.forEach(k => b[k] = S[k]); ex(S, n.c); clamp(S);
          const d = {}; TRACK.forEach(k => { if (S[k] !== b[k]) d[k] = S[k] - b[k]; });
          yield { t: 'stat', d }; break;
        }
        case 'if': for (const [c, k] of n.br) if (ev(S, c)) { yield* block(S, k, phone); break; } break;
        case 'choice': {
          const opts = n.opts.filter(o => !o.if || ev(S, o.if)).map(o => ({ text: o.text.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c)), hint: o.hint.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c)), sign: o.sign, best: o.best && (o.best === true || ev(S, o.best)), locked: !!(o.need && !ev(S, o.need)), fate: o.fate, kids: o.kids }));
          let i;
          if (mine(S, n.who)) i = yield { t: 'choice', who: n.who, prompt: n.prompt.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c)), opts };
          else { i = fate(S, opts); yield { t: 'auto', who: n.who, prompt: n.prompt, text: opts[i].text || opts[i].sign, sign: opts[i].sign }; }
          if (!opts[i]) i = 0;
          yield* block(S, opts[i].kids, phone); break;
        }
        case 'quiz': {
          const order = n.opts.map((o, i) => [S.rand(), i]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
          const i = yield { t: 'quiz', sign: n.sign, opts: order.map(k => n.opts[k]), right: order.indexOf(0) };
          const ok = order[i] === 0; S.f.quiz = (S.f.quiz || 0) + (ok ? 1 : 0); S.f.quizzes = (S.f.quizzes || 0) + 1; S.focus = Math.max(0, Math.min(100, S.focus + (ok ? 8 : -4)));
          yield { t: 'stat', d: { focus: ok ? 8 : -4 } };
          yield* block(S, ok ? n.right : n.wrong, phone); break;
        }
        case 'phone': yield { t: 'phone', title: n.title.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c)) }; yield* block(S, n.kids, true); yield { t: 'phoneEnd' }; break;
        case 'cmd': {
          const a = n.a;
          if (n.c === 'scene') yield* run(S, a, phone);
          else if (n.c === 'ep') { // "@ep colton scene": plays if you are following this person, otherwise happens off screen
            const [who, sc] = a.split(/\s+/);
            if (mine(S, who)) { S.pov = who; yield { t: 'pov', who }; yield* run(S, sc); }
            else { const g = run(S, sc); let r = g.next(); while (!r.done) { const e = r.value; r = g.next(e.t === 'quiz' ? (S.rand() < .6 ? e.right : 0) : undefined); } }
          }
          else if (n.c === 'chaos') { const pool = Object.keys(scenes).filter(k => k.startsWith('chaos_') && !S.seen.includes(k)); if (pool.length) { const k = pool[Math.floor(S.rand() * pool.length)]; S.seen.push(k); yield { t: 'cmd', c: 'chaos', a: k }; yield* run(S, k); } }
          else if (n.c === 'pov') { S.pov = a; yield { t: 'pov', who: a }; }
          else if (n.c === 'wear') { const [w, o] = a.split(/\s+/); S.wear[w] = o; yield { t: 'wear', who: w, fit: o }; }
          else if (n.c === 'day') { const [num, ...r] = a.split(' '); S.day = +num; yield { t: 'day', n: +num, text: r.join(' ') }; }
          else if (n.c === 'place') { S.place = a; yield { t: 'place', text: a }; }
          else if (n.c === 'roster') { const r = yield { t: 'roster' }; if (r) Object.assign(S.roster, r); }
          else if (n.c === 'ending') { S.end = a; yield { t: 'ending', id: a }; return; }
          else yield { t: 'cmd', c: n.c, a: a.replace(/\{([^}]+)\}/g, (_, c) => ev(S, c)) };
        }
      }
    }
  }
  G.Engine = { scenes, parse, newState, run, ev };
  G.STORY = src => parse(src);
})(typeof window !== 'undefined' ? window : globalThis);
