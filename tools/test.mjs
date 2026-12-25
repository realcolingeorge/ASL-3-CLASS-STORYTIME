/* Plays the whole story thousands of times and checks that nothing is broken.
   Run:  node tools/test.mjs   */
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = ['js/hands.js', 'js/cast.js', 'js/backgrounds.js', 'js/engine.js', ...fs.readdirSync(root + '/js/story').sort().map(f => 'js/story/' + f)];
for (const f of files) vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
const { Engine, Cast, Hands, Backgrounds, DATA } = globalThis, bad = new Set(), T = ['title', 'class', 'romance', 'chaos', 'fancy', 'night', 'tense', 'ending'], FX = ['shake', 'flash', 'hearts', 'money', 'confetti', 'coffee', 'horse', 'ily'];
const refs = new Set(['main']); let choices = 0, options = 0, words = 0;
const wc = t => t.split(/\s+/).filter(Boolean).length;
const signs = t => [...t.matchAll(/\[\[([^\]]+)\]\]/g)].forEach(m => { if (!Hands.SIGNS[m[1]] && !/CHAOS/.test(m[1])) bad.add('unknown sign ' + m[1]); });
function walk(ns, sc) {
  for (const n of ns) {
    if (n.t === 'say') { words += wc(n.text); signs(n.text); if ((n.text.replace(/\*\*[^*]+\*\*/g, '').match(/\*/g) || []).length % 2) bad.add(`${sc}: odd number of * in "${n.text}"`); if (n.who && !Cast.CAST[n.who]) bad.add(`${sc}: unknown speaker ${n.who}`); if (n.expr && !Cast.EXPR[n.expr]) bad.add(`${sc}: unknown expression ${n.expr}`); if (n.pose && !Hands.POSES[n.pose]) bad.add(`${sc}: unknown pose ${n.pose}`); }
    if (n.t === 'if') n.br.forEach(b => walk(b[1], sc));
    if (n.t === 'phone') walk(n.kids, sc);
    if (n.t === 'quiz') { if (!Hands.SIGNS[n.sign]) bad.add('quiz sign ' + n.sign); if (n.opts.length < 3) bad.add(sc + ': quiz needs 3 options'); walk(n.right, sc); walk(n.wrong, sc); }
    if (n.t === 'choice') {
      choices++; if (n.who !== 'all' && !Cast.CAST[n.who]) bad.add(`${sc}: unknown chooser ${n.who}`); options += n.opts.length;
      n.opts.forEach(o => { words += wc(o.text + ' ' + o.hint); signs(o.text); if (!o.text && !o.sign) bad.add(`${sc}: empty option`); if (o.sign && !Hands.SIGNS[o.sign]) bad.add(`${sc}: unknown sign ${o.sign}`); if (n.who === 'colton' && !JSON.stringify(o.kids).includes('love +=') && !/mon_colton/.test(sc)) bad.add(`${sc}: Colton can choose "${o.text}" without falling deeper`); walk(o.kids, sc); });
    }
    if (n.t === 'cmd') {
      const a = n.a.split(/\s+/);
      if (n.c === 'scene') refs.add(a[0]); if (n.c === 'ep') { refs.add(a[1]); if (!Engine.scenes[a[1]]) bad.add('missing scene ' + a[1]); } if (n.c === 'scene' && !Engine.scenes[a[0]]) bad.add('missing scene ' + a[0]);
      if (n.c === 'bg' && !Backgrounds.BG[n.a.split('.')[0]]) bad.add('unknown background ' + n.a); if (n.c === 'music' && !T.includes(n.a)) bad.add('unknown music ' + n.a); if (n.c === 'fx' && !FX.includes(n.a)) bad.add('unknown fx ' + n.a);
      if (n.c === 'cast') a.filter(Boolean).forEach(x => { const [w, e] = x.split(':'); if (!Cast.CAST[w]) bad.add(`${sc}: cast ${w}`); if (e && !Cast.EXPR[e]) bad.add(`${sc}: cast expr ${x}`); });
      if (n.c === 'wear' && !Cast.CAST[a[0]].outfits[a[1]]) bad.add(`${sc}: outfit ${n.a}`); if (n.c === 'ending' && !DATA.endings[n.a]) bad.add('unknown ending ' + n.a);
      if (!/^(scene|ep|bg|music|fx|cast|wear|ending|day|place|pov|later|news|roster|chaos|exit|toast)$/.test(n.c)) bad.add(`${sc}: unknown command @${n.c}`);
    }
  }
}
for (const k in Engine.scenes) walk(Engine.scenes[k], k);
for (const k in Engine.scenes) if (!refs.has(k) && !k.startsWith('chaos_')) bad.add('scene never used: ' + k);
for (const k in Engine.scenes) if (k.startsWith('chaos_') && !DATA.chaos[k]) bad.add('no wheel name for ' + k);
console.log(`${Object.keys(Engine.scenes).length} scenes, ${words} words written, ${choices} choices, ${options} options, ${Object.keys(Hands.SIGNS).length} signs`);

const N = +(process.argv[2] || 4000), out = {}, seenOpt = new Set();
for (const mode of ['all', 'alyssa', 'colin', 'colton']) {
  const ends = {}; let W = 0, C = 0, L = [], M = [], maxCast = 0, len = [];
  for (let g = 0; g < N; g++) {
    const S = Engine.newState(1 + (g * 7919 + mode.length * 13) % 2147483000, mode), rnd = (() => { let s = g * 31 + 7; return () => (s = (s * 48271) % 2147483647) / 2147483647; })();
    const gen = Engine.run(S, 'main'); let r = gen.next(), love = S.love, w = 0, cast = [];
    while (!r.done) {
      const e = r.value; let reply;
      if (S.love < love) bad.add('Colton fell OUT of love'); love = S.love;
      if (/undefined|NaN|\{|\}/.test(e.text || '')) bad.add('bad text: ' + e.text);
      if (e.t === 'say' || e.t === 'msg') { w += wc(e.text); signs(e.text); }
      if (e.t === 'cmd' && e.c === 'cast') cast = e.a.split(/\s+/).filter(Boolean).map(x => x.split(':')[0]);
      if (e.t === 'say' && e.who && !cast.includes(e.who)) { cast.push(e.who); if (cast.length > 6) bad.add('too many on stage: ' + cast + ' / ' + e.text); }
      maxCast = Math.max(maxCast, cast.length);
      if (e.t === 'choice') { const ok = e.opts.map((o, i) => o.locked ? -1 : i).filter(i => i >= 0); if (!ok.length) bad.add('all options locked: ' + e.prompt); reply = ok[Math.floor(rnd() * ok.length)]; seenOpt.add(e.prompt + '|' + e.opts[reply].text + (e.opts[reply].sign || '')); C++; w += e.opts.reduce((a, o) => a + wc(o.text + ' ' + o.hint), wc(e.prompt)); }
      if (e.t === 'quiz') { reply = Math.floor(rnd() * 3); C++; }
      if (e.t === 'roster') { reply = Object.fromEntries(Object.keys(S.roster).map(k => [k, ['start', 'bench', 'cut'][Math.floor(rnd() * 3)]])); C++; }
      if (e.t === 'ending') { ends[e.id] = (ends[e.id] || 0) + 1; DATA.report(S); break; }
      r = gen.next(reply); if (r.done) bad.add(mode + ': story ended without an ending');
    }
    W += w; len.push(w); L.push(S.love); M.push(S.money);
  }
  const min = Math.min(...len), max = Math.max(...len);
  console.log(`\n${mode}: ${Math.round(W / N)} words per game (${min}-${max}), about ${Math.round(W / N / 190 + C / N * .12)} min, ${Math.round(C / N)} decisions, Colton ends ${Math.round(Math.min(...L))}-${Math.round(Math.max(...L))}% down bad`);
  console.log('  endings: ' + Object.entries(ends).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / N * 100).toFixed(1)}%`).join(', ')); Object.keys(ends).forEach(k => out[k] = 1);
}
for (const k in DATA.endings) if (!out[k]) bad.add('ending never reached: ' + k);
console.log(bad.size ? `\n${bad.size} PROBLEMS\n - ` + [...bad].join('\n - ') : '\nAll good.'); process.exit(bad.size ? 1 : 0);
