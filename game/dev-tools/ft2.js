/* a brand-new save played at normal speed: real clicks on water cards, a simple fight, sale, shop; a picture at each new screen */
const { chromium } = require('playwright');
const L = process.env.L || 'ko', T = +(process.env.T || 100000);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.addInitScript(`localStorage.setItem('nyangLang','${L}')`);
  await p.goto('http://127.0.0.1:8765/tt.html');
  await p.waitForTimeout(2500);
  let n = 0;
  const t0 = Date.now(), seen = {};
  const shot = async k => {
    if (seen[k]) return;
    seen[k] = 1;
    await p.screenshot({ path: '/tmp/v40/f2' + L + String(n).padStart(2, '0') + '.png' });
    console.log(n, Math.round((Date.now() - t0) / 1000) + 's', k);
    n++;
  };
  const X = c => p.evaluate(q => window.__T.x(q), c).catch(e => 'XE' + e.message.slice(0, 80));
  await shot('title');
  await p.click('#tNew');
  while (Date.now() - t0 < T) {
    await p.waitForTimeout(350);
    const s = String(await X("$('cine71')?'cine':modalOn()?'M/'+(($('panel').querySelector('h2,b,h3')||{}).textContent||'').slice(0,16)+'/'+$('panel').className:'P/'+phase+'/r'+G.round+'d'+G.day+'/'+G.casts+'/'+G.sells+'/'+G.net.length"));
    if (s === 'cine') { await shot('cine'); await p.mouse.click(640, 360); continue; }
    if (s[0] === 'M') {
      await p.waitForTimeout(900);
      await shot(s);
      const o = await p.evaluate(() => {
        const P = document.getElementById('panel');
        const all = [...P.querySelectorAll('button')].filter(x => x.offsetWidth && !x.disabled);
        if (P.querySelector('.vw64')) {
          const w = [...P.querySelectorAll('.tl64.j .b68')].filter(x => !x.disabled);
          if (w.length && !window.bt) { window.bt = 1; w[0].click(); return 'buy'; }
          window.bt = 0;
          const N = [...document.querySelectorAll('button')].find(x => /다음 장날|Next market/.test(x.textContent));
          if (N) N.click();
          return 'next';
        }
        const g = all.find(x => x.classList.contains('go')) || all[all.length - 1];
        (g || P).click();
        return g ? g.textContent.trim() : 'panel';
      });
      console.log('   click', o);
      continue;
    }
    const m = s.split('/');
    if (m[0] !== 'P') continue;
    const ph = m[1], d = m[2], casts = +m[3], sells = +m[4], net = +m[5];
    if (ph === 'idle') {
      await shot('idle ' + d + ' net ' + Math.min(5, net));
      if ((net >= 5 || casts === 0) && sells > 0 && net) {
        await X("const h=$('hpre');if(h)h.click();1");
        await p.waitForTimeout(500);
        await shot('picked ' + d);
        await X("if(!G.sel.length)G.sel=[0];sell40();1");
        await p.waitForTimeout(1500);
        await shot('sale ' + d);
        continue;
      }
      if (casts > 0) {
        const q = await p.$$('#shl40 [data-s]');
        if (q.length) await q[Math.floor(Math.random() * q.length)].click({ force: true, timeout: 1500 }).catch(() => {});
      }
      continue;
    }
    if (ph === 'bite') { await shot('bite'); await X('hook();1'); continue; }
    if (ph === 'reel') {
      await p.waitForTimeout(700);
      await shot('reel');
      await X('F.perf=Math.floor(Math.random()*3);F.prog=101;1');
      await p.waitForTimeout(700);
      await shot('caught');
      continue;
    }
    await shot('phase ' + ph);
  }
  console.log(await X("JSON.stringify([G.round,G.day,G.score,target(),G.coins,G.jok.map(j=>JOK[j.k].n)])"));
  await b.close();
})();
