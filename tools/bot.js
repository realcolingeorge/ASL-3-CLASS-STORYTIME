/* Paste-in helper for testing in the browser: Bot.to(fn) clicks through the game until fn(G) is true. */
window.Bot = {
  async to(cond, pick, max) {
    const w = ms => new Promise(r => setTimeout(r, ms)), vis = s => { const e = document.querySelector(s); return e && !e.hidden; };
    for (let i = 0; i < (max || 900); i++) {
      if (cond && cond(GAME.G)) return 'reached after ' + i;
      if (vis('#over')) { const b = document.querySelector('#over .btn.go'); if (document.querySelector('#ending')) return 'ending: ' + document.querySelector('#ending h1').textContent; if (b && b.disabled) { document.querySelector('#over .rc.start [data-v=bench]').click(); } else if (b) b.click(); }
      else if (vis('#choices')) { const o = [...document.querySelectorAll('#choices [data-i]:not(:disabled)')]; const k = pick ? pick(o) : Math.floor(Math.random() * o.length); (o[k] || o[0]).click(); }
      else GAME.advance();
      await w(12);
    }
    return 'gave up';
  }
};
