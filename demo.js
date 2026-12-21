// Demo of the repost panel on static pages: panel addresses → saved files; actions on goods play back the
// panel's real responses recorded in advance. Nothing is sent anywhere.
(function () {
  var MAP = window.DEMO_MAP || { get: {}, post: {} };
  var IGNORE = { v: 1, t: 1, _: 1 };
  var DEFAULTS = { 'sort=new': 1 };   // значення за замовчуванням — як без параметра
  var OFF = 'У демо ця дія не зберігається. У справжній панелі вона працює.';
  var cycle = {};

  function enc(s) {   // як urlencode у Python: пробіл → «+», !'()* — кодуються
    return encodeURIComponent(s).replace(/%20/g, '+').replace(/[!'()*]/g, function (c) {
      return '%' + c.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  function norm(url) {
    var u = new URL(url, 'http://panel.local');
    var path = u.pathname.replace(/\/+$/, '') || '/';
    var q = [];
    u.searchParams.forEach(function (v, k) { if (v !== '' && !IGNORE[k] && !DEFAULTS[k + '=' + v]) q.push([k, v]); });
    q.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0; });
    return path + (q.length ? '?' + q.map(function (p) { return enc(p[0]) + '=' + enc(p[1]); }).join('&') : '');
  }
  function isPanel(url) {
    return typeof url === 'string' && url.charAt(0) === '/' && url.charAt(1) !== '/';
  }
  function resolve(method, url) {
    var key = norm(url), bare = key.split('?')[0];
    if (method === 'GET') {
      var f = MAP.get[key] || MAP.get[bare];
      return f ? { file: f } : null;
    }
    var k = 'POST ' + key, list = MAP.post[k] || MAP.post[(k = 'POST ' + bare)];
    if (!list || !list.length) return null;
    var i = cycle[k] || 0;
    cycle[k] = (i + 1) % list.length;
    return list[i];
  }

  // ---- toast and the «demo» chip ----
  var toast, timer;
  function say(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('demo-toast-on');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('demo-toast-on'); }, 2800);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var chip = document.createElement('span');
    chip.className = 'demo-chip';
    chip.innerHTML = 'Демо<span class="demo-chip-more"> · дані вигадані</span>';
    var spot = document.querySelector('.navbar .order-md-last');
    if (spot) spot.insertBefore(chip, spot.firstChild); else { chip.classList.add('demo-chip-float'); document.body.appendChild(chip); }
    toast = document.createElement('div');
    toast.className = 'demo-toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  });

  // ---- requests from htmx (XMLHttpRequest) ----
  var open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    if (isPanel(url)) {
      var r = resolve(String(method).toUpperCase(), url);
      this._demo = r || { off: true };
      args[0] = 'GET';
      args[1] = r ? r.file : 'demo-off.txt';
    }
    return open.apply(this, args);
  };
  document.addEventListener('htmx:beforeRequest', function (e) {
    var x = e.detail.xhr;
    if (!x || !x._demo || !x._demo.off) return;
    e.preventDefault();
    var t = e.detail.requestConfig && e.detail.requestConfig.triggeringEvent;
    if (t && /^(click|submit|change)$/.test(t.type)) say(OFF);
  });
  document.addEventListener('htmx:afterRequest', function (e) {
    var d = e.detail.xhr && e.detail.xhr._demo;
    if (!d || d.off) return;
    if (d.refresh) location.reload();
    if (d.trigger && window.htmx) setTimeout(function () { window.htmx.trigger(document.body, d.trigger); }, 0);
  });

  // ---- requests from the panel's own scripts (fetch) ----
  var _fetch = window.fetch;
  function json(obj) {
    return Promise.resolve(new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json' } }));
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input && input.url;
    var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (isPanel(url)) {
      var r = resolve(method, url);
      if (r) return _fetch(r.file);
      if (method !== 'GET') { say(OFF); return json({ ok: false, error: 'У демо зміни не зберігаються' }); }
      return json({});
    }
    return _fetch.apply(this, arguments);
  };

  // ---- ordinary links and forms ----
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('hx-get') || a.hasAttribute('hx-post')) return;
    var href = a.getAttribute('href');
    if (isPanel(href)) {
      e.preventDefault();
      var r = resolve('GET', href);
      if (r && !/^(f|x)\//.test(r.file)) location.href = r.file; else say(OFF);
    } else if (/^https?:\/\/t\.me\//.test(href)) {
      e.preventDefault();
      say('У демо Telegram-бот не підключений.');
    }
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.hasAttribute('hx-post') || f.hasAttribute('hx-get')) return;
    var action = f.getAttribute('action') || '';
    if (!isPanel(action)) return;
    e.preventDefault();
    var method = String(f.getAttribute('method') || 'GET').toUpperCase();
    if (action === '/logout') { location.href = 'login.html'; return; }
    if (action === '/login') { location.href = 'index.html'; return; }
    if (/^\/publishing\/.+\/cancel$/.test(action)) {
      var row = f.closest('li, tr, .list-group-item, .pub-row, .card');
      if (row) row.remove();
      say('Скасовано: товар повернувся в «Нові товари».');
      return;
    }
    if (method === 'GET') {
      var r = resolve('GET', action + '?' + new URLSearchParams(new FormData(f)).toString());
      if (r && !/^(f|x)\//.test(r.file)) { location.href = r.file; return; }
    }
    say(OFF);
  }, true);
})();
