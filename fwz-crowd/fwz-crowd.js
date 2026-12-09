/* FWZ Crowd: the closing page for FWZ brand pitch pages.
   Usage: <script src="fwz-crowd/fwz-crowd.js"></script>, then when the game ends:
   FWZCrowd.show({ brand: 'BRAND NAME', ask: 'Your call to action for this brand.' });
   Everything lives in a Shadow DOM, so the host page's CSS never touches it and it never touches the page. */
(function () {
  'use strict';
  var SCRIPT = document.currentScript;
  var BASE = new URL('./', SCRIPT && SCRIPT.src ? SCRIPT.src : location.href).href;
  var M = function (f) { return BASE + 'media/' + f; };

  var DEFAULTS = {
    into: null,                       // element to replace; default: the whole <body>
    brand: '',                        // brand name for this game; empty = "your brand"
    ask: '',                          // the call to action line (optional)
    name: 'Yasmine Mokhtar',
    role: 'Business Development Manager, FWZ',
    email: 'yasmine.mokhtar@fwz.gg',
    accent: '#c6ff3d'
  };

  // Figures: ESS 2026 event report (Cairo 360, 30 Sep 2026).
  var STATS = [
    { n: 11000, suf: '', k: 'visitors at ESS 2026, in two days' },
    { n: 55, suf: 'M+', k: 'views on ESS 2026 content' },
    { n: 12000, suf: '+', k: 'active FWZ App users at ESS 2026' }
  ];
  var EVENTS = [
    { img: 'ess_cheer.jpg', tag: 'ESS', h: "Egypt's Esports Summit · 7th edition coming next", p: 'One of the biggest gaming events in Egypt.' }
  ];
  var ROW1 = ['ess_crowd.jpg', 'ess_phones.jpg', 'ess_screen.jpg', 'ess_fans.jpg', 'ess_smile.jpg'];
  var ROW2 = ['ess_champs.jpg', 'ess_stage.jpg', 'ess_outdoor.jpg', 'ess_players.jpg', 'ess_cheer.jpg'];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function loadFonts() {
    if (document.getElementById('fwz-crowd-fonts')) return;
    var l = document.createElement('link');
    l.id = 'fwz-crowd-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600;800&display=swap';
    document.head.appendChild(l);
  }

  var CSS = '\
:host{all:initial;display:block;--acc:#c6ff3d;--bg:#0a0a0c;--tx:#f5f2ec;--mu:#a7a3b0;--ln:#26262e;\
 --out:cubic-bezier(0.33,1,0.68,1);font:400 16px/1.5 Inter,system-ui,sans-serif;color:var(--tx);background:var(--bg);overflow-x:hidden}\
*{box-sizing:border-box;margin:0}\
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}\
.hero{position:relative;height:min(78vh,680px);min-height:440px;overflow:hidden;background:#000}\
.hero video,.hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,12,.15) 0%,rgba(10,10,12,.2) 40%,rgba(10,10,12,.92) 88%,var(--bg) 100%)}\
.hin{position:absolute;left:0;right:0;bottom:28px;z-index:2}\
.k{font:800 12px/1.2 Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:var(--acc)}\
h2{font:400 clamp(44px,9vw,96px)/.95 Anton,Impact,sans-serif;text-transform:uppercase;margin-top:12px;letter-spacing:.01em}\
.sub{font-size:clamp(17px,2.4vw,22px);color:#e6e2ec;margin-top:12px;max-width:640px}\
.sub b{color:var(--acc);font-weight:800}\
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:34px}\
.st{border:1px solid var(--ln);border-radius:16px;padding:20px 20px 18px;background:#121217}\
.st b{display:block;font:400 clamp(44px,7vw,68px)/1 Anton,Impact,sans-serif;color:var(--acc)}\
.st span{display:block;margin-top:8px;color:var(--mu);font-size:15px}\
.ev{display:grid;grid-template-columns:1fr;gap:14px;margin-top:14px}\
.ec{position:relative;border-radius:16px;overflow:hidden;min-height:320px;border:1px solid var(--ln)}\
.ec img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\
.ec:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(10,10,12,.92))}\
.ec .t{position:absolute;left:20px;right:20px;bottom:18px;z-index:2}\
.ec .tag{display:inline-block;font:800 11px Inter,sans-serif;letter-spacing:.2em;background:var(--acc);color:#0a0a0c;padding:5px 9px;border-radius:20px}\
.ec h3{font:400 28px/1.05 Anton,Impact,sans-serif;text-transform:uppercase;margin-top:10px}\
.ec p{color:#d8d4de;margin-top:4px;font-size:15px}\
.mq{margin-top:34px;display:grid;gap:12px;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}\
.row{display:flex;gap:12px;width:max-content;animation:mq 46s linear infinite}\
.row.r2{animation-direction:reverse;animation-duration:52s}\
.row img{height:clamp(120px,18vw,190px);width:auto;aspect-ratio:3/2;object-fit:cover;border-radius:12px;display:block}\
@keyframes mq{to{transform:translateX(-50%)}}\
.cta{margin:34px 0 0;border:1px solid var(--ln);border-radius:18px;padding:24px;background:#121217}\
.cta .ask{font:800 clamp(19px,2.6vw,24px)/1.3 Inter,sans-serif;margin-top:8px}\
.sig{margin-top:16px;color:var(--mu);font-size:15px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}\
.sig b{color:var(--tx)}\
.cp{font:800 13px Inter,sans-serif;letter-spacing:.04em;background:var(--acc);color:#0a0a0c;border:0;border-radius:30px;padding:10px 16px;cursor:pointer;transition:transform .15s var(--out)}\
.cp:active{transform:scale(.96)}\
.note{color:#6f6b78;font-size:12px;margin:22px 0 40px}\
.rv{opacity:0;transform:translateY(16px);transition:opacity .4s var(--out),transform .4s var(--out)}\
.rv.on{opacity:1;transform:none}\
.toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,12px);opacity:0;background:var(--acc);color:#0a0a0c;font:800 14px Inter,sans-serif;padding:10px 16px;border-radius:30px;transition:opacity .2s var(--out),transform .2s var(--out);pointer-events:none;z-index:9}\
.toast.on{opacity:1;transform:translate(-50%,0)}\
@media (max-width:720px){.stats{grid-template-columns:1fr;gap:10px}.st{display:flex;align-items:baseline;gap:14px;padding:16px 18px}.st span{margin:0}.ev{grid-template-columns:1fr}.ec{min-height:220px}.hero{height:72vh}}\
@media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.row{animation:none}.mq{overflow-x:auto}}';

  function html(o) {
    var brandLine = o.brand
      ? 'Picture <b>' + esc(o.brand) + '</b> in the middle of it.'
      : 'Picture your brand in the middle of it.';
    var stats = STATS.map(function (s, i) {
      return '<div class="st rv" style="transition-delay:' + (i * 50) + 'ms"><b data-n="' + s.n + '" data-s="' + s.suf + '">' +
        s.n.toLocaleString('en-US') + s.suf + '</b><span>' + s.k + '</span></div>';
    }).join('');
    var evs = EVENTS.map(function (e, i) {
      return '<div class="ec rv" style="transition-delay:' + (i * 50) + 'ms"><img src="' + M(e.img) + '" alt="" loading="lazy"><div class="t"><span class="tag">' +
        e.tag + '</span><h3>' + e.h + '</h3><p>' + e.p + '</p></div></div>';
    }).join('');
    var row = function (list, cls) {
      var imgs = list.concat(list).map(function (f) { return '<img src="' + M(f) + '" alt="" loading="lazy">'; }).join('');
      return '<div class="row ' + cls + '">' + imgs + '</div>';
    };
    return '<section aria-label="FWZ events">' +
      '<div class="hero"><video autoplay muted loop playsinline preload="auto" poster="' + M('crowd_poster.jpg') + '" aria-hidden="true"><source src="' + M('crowd.mp4') + '" type="video/mp4"></video>' +
      '<div class="hin"><div class="wrap"><div class="k">FWZ · Live gaming events in Egypt</div><h2>This is the crowd<br>we bring.</h2><p class="sub">' + brandLine + '</p></div></div></div>' +
      '<div class="wrap"><div class="stats">' + stats + '</div><div class="ev">' + evs + '</div></div>' +
      '<div class="mq rv" aria-label="Photos from ESS">' + row(ROW1, 'r1') + row(ROW2, 'r2') + '</div>' +
      '<div class="wrap"><div class="cta rv">' + (o.ask ? '<div class="k">Your move</div><p class="ask">' + esc(o.ask) + '</p>' : '<div class="k">Let\'s talk</div>') +
      '<div class="sig"><span><b>' + esc(o.name) + '</b>, ' + esc(o.role) + '</span><span>' + esc(o.email) + '</span><button class="cp" type="button">Copy email</button></div></div>' +
      '<p class="note">Clips and photos from ESS. Figures from the ESS 2026 event report.</p></div>' +
      '<div class="toast" role="status"></div></section>';
  }

  function countUp(el, reduce) {
    var n = +el.getAttribute('data-n'), s = el.getAttribute('data-s') || '';
    if (reduce) return;
    var t0 = null, dur = 1100;
    var step = function (t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(n * e).toLocaleString('en-US') + s;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function show(opts) {
    var o = {}, k;
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in (opts || {})) o[k] = opts[k];
    loadFonts();
    var target = o.into || document.body;
    var host = document.createElement('div');
    host.className = 'fwz-crowd';
    target.innerHTML = '';
    target.appendChild(host);
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style>' + html(o);
    host.style.setProperty('--acc', o.accent);

    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var v = root.querySelector('video');
    v.muted = true;
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); } else { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('on');
        var b = e.target.querySelector && e.target.querySelector('b[data-n]');
        if (b) countUp(b, reduce);
        io.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    if (!reduce) Array.prototype.forEach.call(root.querySelectorAll('b[data-n]'), function (b) { b.textContent = '0' + (b.getAttribute('data-s') || ''); });
    Array.prototype.forEach.call(root.querySelectorAll('.rv'), function (el) { io.observe(el); });

    var toast = root.querySelector('.toast');
    root.querySelector('.cp').addEventListener('click', function () {
      var done = function (msg) { toast.textContent = msg; toast.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(function () { toast.classList.remove('on'); }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(o.email).then(function () { done('Email copied'); }, function () { done(o.email); });
      else done(o.email);
    });
    window.scrollTo(0, 0);
    return host;
  }

  window.FWZCrowd = { show: show };
})();
