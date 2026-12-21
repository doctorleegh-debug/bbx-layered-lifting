/* Stand-in for the live-chat widget inside the event-landing mockup.
   Markup, class names and motion follow the widget's design source (C:/work/bb-chat-widget/mockup/mock.js)
   so the button and the window look the way they were approved. Nothing is sent; replies are canned.
   What is new here is only what the landing page hands over: the event it is showing, the treatments
   picked in the form, and a small API (window.bbChat.open / close / hold) for the page's own buttons. */
(function () {
  var CFG = window.BB_CHAT, root = document.getElementById('bbw');
  if (!CFG || !root) return;
  var C = CFG.copy;
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var narrow = function () { return matchMedia('(max-width: 600px)').matches; };
  var still = matchMedia('(prefers-reduced-motion: reduce)');

  var ICON_X = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M3.4 20.4 21.6 12 3.4 3.6 3.3 10l12 2-12 2z"/></svg>';
  var ICON_HEADSET = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4.2 14v-2.3a7.8 7.8 0 0 1 15.6 0V14"/><path d="M19.6 17.6c0 2-1.7 3.2-4.2 3.2"/><g fill="#fff" stroke="none"><rect x="2.4" y="11.8" width="5" height="7.4" rx="2.3"/><rect x="16.6" y="11.8" width="5" height="7.4" rx="2.3"/><rect x="10.6" y="19" width="5.6" height="3.6" rx="1.8"/></g></svg>';

  root.innerHTML =
    '<button class="bbw-launcher" data-press type="button">' + ICON_HEADSET + '<b>' + C.launcher + '</b></button>' +
    '<div class="bbw-scrim"></div>' +
    '<section class="bbw-panel" role="dialog" aria-label="' + C.brand + ' ' + C.title + '">' +
      '<header class="bbw-head">' +
        '<i class="bbw-mini" aria-hidden="true"></i><i class="bbw-heart" aria-hidden="true"></i>' +
        '<h2>' + C.brand + ' <b>' + C.title + '</b></h2>' +
        '<p class="bbw-status"><i></i>' + C.status + '</p>' +
        '<button class="bbw-x clay-round clay-round--sm" data-press type="button" aria-label="' + C.close + '">' + ICON_X + '</button>' +
      '</header>' +
      '<i class="bbw-cloud bbw-cloud--l" aria-hidden="true"></i><i class="bbw-cloud bbw-cloud--r" aria-hidden="true"></i>' +
      '<div class="bbw-stagebox"><div class="bbw-char"><img src="chat/character.webp" alt=""></div></div>' +
      '<div class="bbw-card">' +
        '<div class="bbw-view" data-view="hello">' +
          '<p class="bbw-greet"><b>' + C.hello[0] + '</b><span>' + C.hello[1] + '</span></p>' +
          '<p class="bbw-q">' + C.ask + '</p>' +
          '<div class="bbw-chips">' + CFG.chips.map(function (t) { return '<button class="clay-chip" data-press type="button" aria-pressed="false">' + t + '</button>'; }).join('') + '</div>' +
          '<button class="clay-btn" data-press data-act="start" type="button">' + C.start + '</button>' +
          '<div class="bbw-or">' + C.or + '</div>' +
          '<div class="bbw-msgr">' + CFG.msgr.map(function (m) { return '<a class="clay-round" data-press href="' + m[2] + '" target="_blank" rel="noopener" aria-label="' + m[1] + '"><img src="chat/' + m[0] + '.webp" alt=""></a>'; }).join('') + '</div>' +
          '<p class="bbw-hint">' + C.hint + '</p>' +
        '</div>' +
        '<div class="bbw-view" data-view="chat" hidden>' +
          '<div class="bbw-msgs" aria-live="polite"></div>' +
          '<form class="bbw-compose" autocomplete="off">' +
            '<input type="text" name="text" maxlength="500" placeholder="' + C.placeholder + '" aria-label="' + C.placeholder + '">' +
            '<button class="clay-btn bbw-send" data-press type="submit" aria-label="' + C.send + '">' + ICON_SEND + '</button>' +
          '</form>' +
          '<p class="bbw-privacy">' + C.privacy + ' <u>' + C.privacyLink + '</u></p>' +
        '</div>' +
      '</div>' +
    '</section>';

  var panel = $('.bbw-panel'), launcher = $('.bbw-launcher'), scrim = $('.bbw-scrim');
  var char = $('.bbw-char'), msgs = $('.bbw-msgs'), form = $('.bbw-compose'), input = form.elements.text, sendBtn = $('.bbw-send');
  var view = { hello: $('[data-view="hello"]'), chat: $('[data-view="chat"]') };
  var picked = '', formPicks = [], started = false, reported = false;

  /* press feel — same as the design source */
  var downAt = new WeakMap();
  function press(el, x, y) {
    var r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((x - r.left) / r.width) * 100).toFixed(1) + '%');
    el.style.setProperty('--py', (((y - r.top) / r.height) * 100).toFixed(1) + '%');
    el.classList.add('is-down'); downAt.set(el, performance.now());
  }
  function lift(el) { setTimeout(function () { el.classList.remove('is-down'); }, Math.max(0, 110 - (performance.now() - (downAt.get(el) || 0)))); }
  function liftAll() { root.querySelectorAll('[data-press].is-down').forEach(lift); }
  root.addEventListener('pointerdown', function (e) { var el = e.target.closest('[data-press]'); if (el) press(el, e.clientX, e.clientY); });
  addEventListener('pointerup', liftAll); addEventListener('pointercancel', liftAll); addEventListener('blur', liftAll);

  var charImg = $('img', char);
  function fitChar() { if (charImg.naturalWidth) char.style.setProperty('--char-ar', charImg.naturalWidth + ' / ' + charImg.naturalHeight); }
  charImg.addEventListener('load', fitChar); fitChar();
  function hop() { char.classList.remove('is-hop'); void char.offsetWidth; char.classList.add('is-hop'); }

  /* launcher: hidden while the window is open, and while the page asks it to stay out of the way */
  var ready = false, isOpen = false, held = false;
  function place() { launcher.classList.toggle('is-in', ready && !isOpen && !held); }

  /* follows the scroll on wide screens (design source: lag) */
  var lastY = scrollY, lag = 0, raf = 0, at = 0;
  function glide(now) {
    lag *= Math.exp(-Math.max(0, Math.min(now - at, 50)) / 130); at = now;
    if (Math.abs(lag) < 0.3) lag = 0;
    launcher.style.setProperty('--lag', lag.toFixed(1) + 'px');
    raf = lag ? requestAnimationFrame(glide) : 0;
  }
  addEventListener('scroll', function () {
    var d = scrollY - lastY; lastY = scrollY;
    if (narrow() || still.matches) return;
    lag = Math.max(-46, Math.min(5, lag - d * 0.35));
    if (!raf) { at = performance.now(); raf = requestAnimationFrame(glide); }
  }, { passive: true });

  function open() {
    var b = launcher.getBoundingClientRect();
    panel.style.transformOrigin = (b.left + b.width / 2 - panel.offsetLeft) + 'px ' + (b.top + b.height / 2 - panel.offsetTop) + 'px';
    void panel.offsetWidth;
    isOpen = true; place();
    panel.classList.add('is-open');
    scrim.classList.toggle('is-on', narrow());
    setTimeout(hop, 620);
  }
  function close() { isOpen = false; panel.classList.remove('is-open'); scrim.classList.remove('is-on'); place(); }
  launcher.addEventListener('click', function () { formPicks = CFG.getFormPicks ? CFG.getFormPicks() : []; open(); });
  $('.bbw-x').addEventListener('click', close);
  scrim.addEventListener('click', close);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) close(); });

  $('.bbw-chips').addEventListener('click', function (e) {
    var chip = e.target.closest('.clay-chip'); if (!chip) return;
    var on = chip.getAttribute('aria-pressed') !== 'true';
    root.querySelectorAll('.clay-chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    chip.setAttribute('aria-pressed', String(on));
    picked = on ? chip.textContent : '';
    if (on) hop();
  });

  function interest() {
    var list = formPicks.slice();
    if (picked && picked !== CFG.unsure) list.unshift(picked);
    return list.join(', ');
  }
  /* what the staff would see in the consultation list — shown on the comparison page only */
  function report(text) {
    if (window.parent === window) return;
    window.parent.postMessage({ type: 'bb-mock-chat', inbox: CFG.inbox, contact: CFG.contactName(), event: CFG.event.title, interest: interest(), text: text || '', page: CFG.event.page }, '*');
  }

  $('[data-act="start"]').addEventListener('click', function () {
    hop();
    setTimeout(function () {
      panel.classList.add('is-chat');
      view.hello.hidden = true; view.chat.hidden = false;
      if (!started) {
        started = true;
        note(C.eventLabel, CFG.event.short);              // new on event landings: the event travels with the chat
        if (interest()) note(C.interest, interest());
        staffSay(C.greet, 900);
        report('');
      }
      if (!narrow()) setTimeout(function () { input.focus({ preventScroll: true }); }, 700);
    }, 220);
  });

  function toBottom() { msgs.scrollTop = msgs.scrollHeight; }
  function note(label, value) { var n = document.createElement('div'); n.className = 'bbw-note'; n.append(label + ' · '); var b = document.createElement('b'); b.textContent = value; n.append(b); msgs.append(n); toBottom(); }
  function row(who, text, tag) {
    var r = document.createElement('div'); r.className = 'bbw-row bbw-row--' + who;
    if (who === 'them') r.append(document.createElement('i'));
    var b = document.createElement('div'); b.className = 'bbw-bubble'; b.textContent = text;
    if (tag) { var s = document.createElement('small'); s.textContent = tag; b.append(s); }
    r.append(b); msgs.append(r); toBottom(); return r;
  }
  function staffSay(text, delay, tag) {
    var t = document.createElement('div'); t.className = 'bbw-row bbw-row--them';
    t.innerHTML = '<i></i><div class="bbw-bubble bbw-typing"><span></span><span></span><span></span></div>';
    msgs.append(t); toBottom();
    setTimeout(function () { t.remove(); row('them', text, tag); }, delay);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim(); if (!text) return;
    row('me', text); input.value = '';
    sendBtn.classList.remove('is-fly'); void sendBtn.offsetWidth; sendBtn.classList.add('is-fly');
    if (!reported) { reported = true; report(text); }
    setTimeout(function () { staffSay(C.reply, 1300, C.replyTag); }, 500);
  });

  window.bbChat = {
    open: function (ctx) { formPicks = (ctx && ctx.picks) || (CFG.getFormPicks ? CFG.getFormPicks() : []); open(); },
    close: close,
    hold: function (on) { held = !!on; place(); }
  };
  setTimeout(function () { ready = true; place(); }, 600);
})();
