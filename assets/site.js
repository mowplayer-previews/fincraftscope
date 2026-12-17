/* Google tag (Analytics) */
(function(w,d,id){w.dataLayer=w.dataLayer||[];function gtag(){w.dataLayer.push(arguments);}w.gtag=w.gtag||gtag;gtag('js',new Date());var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+id;(d.head||d.documentElement).appendChild(s);})(window,document,'GTM-K2WRQSJJ');
/* Advanced analytics events (Mowplayer sites) */
(function (w, d) {
  if (w.__mowTrack) return; w.__mowTrack = 1;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  w.gtag = w.gtag || gtag;
  var ev = function (n, p) { try { w.gtag('event', n, p || {}); } catch (e) {} };
  var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
  var seg = path.split('/').filter(Boolean);
  var legal = /^(about|contact|privacy-policy|privacy|terms|disclaimer|editorial-policy)$/;
  var pageType = !seg.length ? 'home' : (d.title && /not found|404/i.test(d.title)) ? 'not_found' :
    legal.test(seg[0]) ? 'legal' : (seg.length === 1 && /\/$/.test(path)) ? 'category' :
    d.querySelector('form.calc,[data-calc]') ? 'tool' : seg.length === 1 ? 'page' : 'article';
  var group = seg.length > 1 ? seg[0] : (pageType === 'category' ? seg[0] : pageType);
  var main = d.querySelector('article,main') || d.body;
  var words = main ? (main.textContent || '').split(/\s+/).filter(Boolean).length : 0;
  var wb = words < 300 ? '<300' : words < 600 ? '300-599' : words < 1000 ? '600-999' : '1000+';
  var q = new URLSearchParams(location.search), clickType = '';
  [['gclid','google_ads'],['gbraid','google_ads'],['wbraid','google_ads'],['fbclid','meta'],['ttclid','tiktok'],
   ['msclkid','microsoft'],['tblci','taboola'],['obOrigUrl','outbrain'],['dicbo','outbrain'],['twclid','x'],
   ['li_fat_id','linkedin'],['epik','pinterest'],['sccid','snapchat'],['yclid','yandex']].forEach(function (c) {
    if (!clickType && q.get(c[0])) clickType = c[1]; });
  var ref = ''; try { ref = d.referrer ? new URL(d.referrer).hostname : ''; } catch (e) {}
  if (ref === location.hostname) ref = '';
  var ft = {}; try { ft = JSON.parse(localStorage.getItem('_mow_ft') || 'null') || {}; } catch (e) {}
  if (!ft.t) { ft = { t: Date.now(), src: q.get('utm_source') || clickType || ref || 'direct',
    med: q.get('utm_medium') || '', camp: q.get('utm_campaign') || '', land: path };
    try { localStorage.setItem('_mow_ft', JSON.stringify(ft)); } catch (e) {} }
  var visits = 1; try { visits = +(localStorage.getItem('_mow_v') || 0) + (sessionStorage.getItem('_mow_s') ? 0 : 1);
    localStorage.setItem('_mow_v', visits); sessionStorage.setItem('_mow_s', 1); } catch (e) {}
  w.gtag('set', { content_group: group, page_type: pageType, word_bucket: wb, click_id_type: clickType || '(none)',
    referrer_host: ref || '(none)', utm_content: q.get('utm_content') || '', utm_term: q.get('utm_term') || '' });
  w.gtag('set', 'user_properties', { first_source: ft.src, first_medium: ft.med || '(none)', first_campaign: ft.camp || '(none)',
    first_landing: ft.land, visit_number: visits > 9 ? '10+' : String(visits), device_theme: w.matchMedia && w.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' });
  if (pageType === 'not_found') ev('page_not_found', { page_path: path, referrer_host: ref || '(none)' });
  var marks = [25, 50, 75, 90, 100], hit = {};
  function onScroll() {
    var h = d.documentElement, max = h.scrollHeight - w.innerHeight; if (max <= 0) return;
    var pct = Math.round((w.scrollY / max) * 100);
    marks.forEach(function (m) { if (pct >= m && !hit[m]) { hit[m] = 1; ev('scroll_depth', { percent: m, page_type: pageType }); } });
  }
  w.addEventListener('scroll', function () { clearTimeout(w.__mowSc); w.__mowSc = setTimeout(onScroll, 200); }, { passive: true });
  var active = 0, steps = [10, 30, 60, 120, 300, 600], done = {};
  setInterval(function () {
    if (d.visibilityState !== 'visible') return; active += 5;
    steps.forEach(function (s) { if (active >= s && !done[s]) { done[s] = 1; ev('engaged_time', { seconds: s, page_type: pageType }); } });
  }, 5000);
  function area(el) {
    if (el.closest('header,nav,.nav,.topnav,.masthead')) return 'nav';
    if (el.closest('footer')) return 'footer';
    if (el.closest('.crumbs,[aria-label="Breadcrumb"]')) return 'breadcrumb';
    if (el.closest('aside,.sidebar,.pr-side,.sbox')) return 'sidebar';
    if (el.closest('[class*="related"],[class*="similar"],[class*="more"]')) return 'related';
    if (el.closest('[class*="card"],[class*="catbox"],[class*="grid"],[class*="tile"]')) return 'card';
    return 'content';
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button'); if (!a) return;
    var txt = (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 80);
    if (a.tagName === 'A' && a.href) {
      var u; try { u = new URL(a.href); } catch (x) { return; }
      if (u.hostname === location.hostname) ev('internal_click', { link_area: area(a), link_text: txt, link_url: u.pathname, page_type: pageType });
      else if (/^mailto:/.test(a.href)) ev('email_click', { link_url: a.href.replace(/^mailto:/, '') });
    } else ev('button_click', { link_area: area(a), link_text: txt, page_type: pageType });
  }, true);
  var used = {};
  d.addEventListener('change', function (e) {
    var f = e.target.closest && e.target.closest('form,[data-calc],[id*="finder"],[class*="finder"],[class*="filter"]');
    var name = f ? (f.getAttribute('data-calc') || f.id || f.className || 'form').toString().slice(0, 60) : 'input';
    if (!used[name]) { used[name] = 1; ev('tool_use', { tool_name: name, page_type: pageType }); }
  }, true);
  d.addEventListener('submit', function (e) {
    var s = e.target.querySelector('input[type=search],input[name=q],input[name=s]');
    if (s) ev('search', { search_term: (s.value || '').slice(0, 100) });
  }, true);
  d.addEventListener('copy', function () { ev('copy_text', { page_type: pageType }); });
  var seen = {}, rendered = {};
  function slotName(el) { return (el.getAttribute('data-ad-slot') || el.id || el.className || 'slot').toString().slice(0, 60); }
  function watchAds() {
    var els = d.querySelectorAll('.ad,[data-ad-slot],.mow-slot,[id^="mow-display"],[id^="div-gpt-ad"]');
    els.forEach(function (el) {
      if (el.__mw) return; el.__mw = 1; var n = slotName(el), timer;
      if (!('IntersectionObserver' in w)) return;
      new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (x.intersectionRatio >= 0.5) { timer = setTimeout(function () { if (!seen[n]) { seen[n] = 1; ev('ad_slot_view', { ad_slot: n, filled: !!el.querySelector('iframe'), page_type: pageType }); } }, 1000); }
          else clearTimeout(timer);
        });
      }, { threshold: [0, 0.5] }).observe(el);
    });
    els.forEach(function (el) { var n = slotName(el); if (!rendered[n] && el.querySelector('iframe')) { rendered[n] = 1; ev('ad_slot_filled', { ad_slot: n, page_type: pageType }); } });
  }
  setTimeout(watchAds, 1500); setTimeout(watchAds, 5000); setTimeout(watchAds, 12000);
  var vs = 0; d.addEventListener('play', function (e) { if (!vs && e.target && e.target.tagName === 'VIDEO') { vs = 1; ev('video_play', { page_type: pageType }); } }, true);
  try {
    var lcp = 0, cls = 0;
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { lcp = e.startTime; }); }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (!e.hadRecentInput) cls += e.value; }); }).observe({ type: 'layout-shift', buffered: true });
    var sent = 0; d.addEventListener('visibilitychange', function () {
      if (d.visibilityState === 'hidden' && !sent) { sent = 1;
        ev('web_vitals', { lcp_ms: Math.round(lcp), cls: Math.round(cls * 1000) / 1000, engaged_seconds: active, max_scroll: Math.max.apply(null, [0].concat(Object.keys(hit).map(Number))), page_type: pageType, transport_type: 'beacon' }); }
    });
  } catch (e) {}
  var errs = 0; w.addEventListener('error', function (e) { if (errs++ < 3) ev('js_error', { message: String(e.message || '').slice(0, 100), source: String(e.filename || '').split('/').pop().slice(0, 60) }); });
})(window, document);
/* Mowplayer tag (also in <head>; this fallback only loads it if the page lacks it) */
(function(){var u='https://ejs2.mowplayer.com/818131349619/mow.js';if(!document.querySelector('script[src="'+u+'"]')){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s);}})();
(function(){var u='https://ejs.mowplayer.com/js/player/mUyokV75yX.js';if(!document.querySelector('script[src="'+u+'"]')){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s);}})();
/* FinCraftScope — live markets (CoinGecko for crypto, ECB reference rates via Frankfurter for FX) + guide search */
(function () {
  var CRYPTO = 'bitcoin,ethereum,solana,ripple,cardano,binancecoin';
  var FX = ['EUR', 'GBP', 'JPY', 'MXN', 'BRL', 'CNY'];
  var FX_NAMES = { EUR: 'Euro', GBP: 'British pound', JPY: 'Japanese yen', MXN: 'Mexican peso', BRL: 'Brazilian real', CNY: 'Chinese yuan' };
  var TTL = 5 * 60 * 1000;

  function cacheGet(k) { try { var v = JSON.parse(localStorage.getItem(k)); if (v && Date.now() - v.t < TTL) return v.d; } catch (e) {} return null; }
  function cacheSet(k, d) { try { localStorage.setItem(k, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
  function getJSON(url, key) {
    var c = cacheGet(key); if (c) return Promise.resolve(c);
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { cacheSet(key, d); return d; });
  }
  function fmt(v, dec) { return v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
  function priceTxt(v, usd) {
    var d = v >= 1000 ? 2 : v >= 1 ? 2 : 4;
    return (usd ? '$' : '') + fmt(v, d);
  }
  function spark(arr) {
    if (!arr || arr.length < 2) return '';
    var step = Math.max(1, Math.floor(arr.length / 40)), pts = [];
    for (var i = 0; i < arr.length; i += step) pts.push(arr[i]);
    if (pts[pts.length - 1] !== arr[arr.length - 1]) pts.push(arr[arr.length - 1]);
    var mn = Math.min.apply(null, pts), mx = Math.max.apply(null, pts), rg = mx - mn || 1;
    return 'M' + pts.map(function (p, i) { return (i * 110 / (pts.length - 1)).toFixed(1) + ' ' + (36 - (p - mn) / rg * 32).toFixed(1); }).join(' L');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function loadCrypto() {
    return getJSON('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + CRYPTO + '&sparkline=true&price_change_percentage=24h', 'fcs_crypto')
      .then(function (rows) {
        var order = CRYPTO.split(',');
        rows.sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
        return rows.map(function (r) {
          var ch = r.price_change_percentage_24h || 0;
          return { sym: r.symbol.toUpperCase(), name: r.name, price: priceTxt(r.current_price, true), chg: ch, spark: spark(r.sparkline_in_7d && r.sparkline_in_7d.price) };
        });
      });
  }
  function loadFx() {
    var d = new Date(Date.now() - 35 * 864e5).toISOString().slice(0, 10);
    return getJSON('https://api.frankfurter.dev/v1/' + d + '..?from=USD&to=' + FX.join(','), 'fcs_fx')
      .then(function (res) {
        var days = Object.keys(res.rates).sort();
        return FX.map(function (c) {
          var series = days.map(function (k) { return res.rates[k][c]; }).filter(function (x) { return x != null; });
          var last = series[series.length - 1], prev = series[series.length - 2] || last;
          return { sym: 'USD/' + c, name: FX_NAMES[c], price: priceTxt(last, false), chg: (last / prev - 1) * 100, spark: spark(series) };
        });
      });
  }

  function chgHTML(q, cls) {
    var up = q.chg >= 0;
    return '<span class="' + (cls || 'chip') + ' ' + (up ? 'up' : 'down') + '">' + (up ? '▲ +' : '▼ ') + q.chg.toFixed(2) + '%</span>';
  }
  function cardHTML(q) {
    var col = q.chg >= 0 ? '#0B6B3F' : '#B3261E';
    return '<div class="qcard"><div class="r1"><div><div class="sym">' + esc(q.sym) + '</div><div class="nm">' + esc(q.name) + '</div></div>' + chgHTML(q) + '</div>' +
      '<div class="r2"><span class="px">' + esc(q.price) + '</span><svg aria-hidden="true" width="110" height="40" viewBox="0 0 110 40" fill="none"><path d="' + q.spark + '" stroke="' + col + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>';
  }
  function rowHTML(q) {
    var col = q.chg >= 0 ? '#0B6B3F' : '#B3261E', up = q.chg >= 0;
    return '<div class="mrow"><div class="l"><strong>' + esc(q.sym) + '</strong><span>' + esc(q.name) + '</span></div>' +
      '<svg aria-hidden="true" width="60" height="24" viewBox="0 0 110 40" fill="none"><path d="' + q.spark + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/></svg>' +
      '<div class="r"><span class="px">' + esc(q.price) + '</span><span class="' + (up ? 'up' : 'down') + '">' + (up ? '▲ +' : '▼ ') + q.chg.toFixed(2) + '%</span></div></div>';
  }
  function tickHTML(q) {
    var up = q.chg >= 0;
    return '<span class="q"><strong>' + esc(q.sym) + '</strong><span>' + esc(q.price) + '</span><span class="' + (up ? 'up' : 'down') + '">' + (up ? '▲ +' : '▼ ') + q.chg.toFixed(2) + '%</span></span>';
  }
  var FAIL = '<p class="note">Market data is temporarily unavailable. Please try again later.</p>';

  var data = { crypto: loadCrypto(), fx: loadFx() };

  // Ticker
  var tick = document.getElementById('ticker-row');
  if (tick) {
    Promise.all([data.crypto.catch(function () { return []; }), data.fx.catch(function () { return []; })]).then(function (r) {
      var all = r[0].concat(r[1]);
      if (all.length) tick.innerHTML = '<span class="tag">MARKETS</span>' + all.map(tickHTML).join('');
      else tick.parentNode.style.display = 'none';
    });
  }
  // Home widget with tabs
  var grid = document.getElementById('mkt-grid');
  if (grid) {
    var btns = document.querySelectorAll('[data-mkt]');
    var show = function (k) {
      btns.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-mkt') === k ? 'true' : 'false'); });
      data[k].then(function (rows) { grid.innerHTML = rows.map(cardHTML).join(''); }).catch(function () { grid.innerHTML = FAIL; });
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-mkt')); }); });
    show('crypto');
  }
  // Sidebar
  var side = document.getElementById('side-mkt');
  if (side) {
    Promise.all([data.crypto.catch(function () { return []; }), data.fx.catch(function () { return []; })]).then(function (r) {
      var rows = r[0].slice(0, 4).concat(r[1].slice(0, 2));
      side.innerHTML = rows.length ? rows.map(rowHTML).join('') : FAIL;
    });
  }

  // Guide search on /guides/
  var input = document.getElementById('guide-search');
  if (input) {
    var cards = document.querySelectorAll('[data-search]'), empty = document.getElementById('no-results');
    var q0 = new URLSearchParams(location.search).get('q'); if (q0) input.value = q0;
    var run = function () {
      var q = input.value.trim().toLowerCase(), n = 0;
      cards.forEach(function (c) { var hit = !q || c.getAttribute('data-search').indexOf(q) > -1; c.style.display = hit ? '' : 'none'; if (hit) n++; });
      empty.style.display = n ? 'none' : 'block';
    };
    input.addEventListener('input', run); run();
  }
})();
