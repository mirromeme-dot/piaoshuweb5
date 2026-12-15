/* =====================================================================
   app.js — 启动顺序与全局交互
   1. 语言 → 2. 窗口管理器 → 3. 任务栏 → 4. 内容 → 5. 开机自检
   ===================================================================== */
(function (global) {
  'use strict';

  var U = global.U;

  /* ------------------------------------------------------------------
     侧栏 / 开始菜单 / 主窗口按钮：统一由 data-open 驱动
     ------------------------------------------------------------------ */
  function bindOpeners() {
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open]');
      if (!trigger) return;
      var id = trigger.getAttribute('data-open');
      if (!id) return;
      e.preventDefault();

      var node = WM.open(id);
      // 主窗口已打开时再点图标 = 置顶 + 回正
      if (node && id === 'main') WM.focus('main');

      if (U.isMobile()) TASKBAR.closeMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     键盘：/ 搜索、Esc 关闭、Alt+Tab 切换
     ------------------------------------------------------------------ */
  function bindKeyboard() {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

      // / 打开开始菜单搜索
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        TASKBAR.openMenu();
        return;
      }

      // Esc 关掉最上面那个窗口
      if (e.key === 'Escape') {
        var menu = document.getElementById('start-menu');
        if (menu && !menu.hidden) {
          TASKBAR.closeMenu(true);
          return;
        }
        var top = WM.topmost();
        if (top && top.getAttribute('data-window') !== 'main') {
          WM.close(top.getAttribute('data-window'));
        }
        return;
      }

      // Alt+Tab 在已打开的窗口之间循环（不劫持浏览器自身的 Ctrl+Tab）
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        WM.cycle(e.shiftKey ? -1 : 1);
      }
    });
  }

  /* ------------------------------------------------------------------
     开机自检
     ------------------------------------------------------------------ */
  function runBoot() {
    var boot = document.getElementById('boot');
    if (!boot) return;

    var reduce = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = false;
    try { seen = sessionStorage.getItem('piaoshu-booted') === '1'; } catch (e) {}

    if (reduce || seen) {
      boot.classList.add('is-done');
      document.body.classList.add('is-ready');
      return;
    }

    var log = document.getElementById('boot-log');
    var bar = document.getElementById('boot-bar');
    var cells = bar ? bar.querySelectorAll('.boot__cell') : [];
    var lines = [
      'PIAOSHU BIOS v4.0.5  ·  MEMORY TEST 640K OK',
      'Loading DESKTOP.SYS ......... done',
      'Mounting C:\\PIAOSHU\\ ........ done',
      'Starting Me.exe ..............'
    ];

    var i = 0;
    var timer = setInterval(function () {
      if (i < lines.length) {
        if (log) log.textContent += lines[i] + '\n';
        i++;
        var on = Math.round((i / lines.length) * cells.length);
        for (var c = 0; c < cells.length; c++) {
          cells[c].classList.toggle('is-on', c < on);
        }
      } else {
        finish();
      }
    }, 320);

    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      for (var c = 0; c < cells.length; c++) cells[c].classList.add('is-on');
      setTimeout(function () {
        boot.classList.add('is-done');
        document.body.classList.add('is-ready');
        try { sessionStorage.setItem('piaoshu-booted', '1'); } catch (e) {}
        // 开机结束不再无条件抢焦点：深链或用户在开机动画期间打开的窗口
        // 会先一步成为活动窗口，这里再 focus('main') 会把它盖住。
        var main = document.getElementById('window-main');
        var others = WM.openIds().filter(function (id) { return id !== 'main'; });
        if (main && !main.hidden && !others.length) WM.focus('main');
      }, 380);
    }

    boot.addEventListener('click', finish);
    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        finish();
        document.removeEventListener('keydown', onKey);
      }
    });
  }

  /* ------------------------------------------------------------------
     关机屏
     ------------------------------------------------------------------ */
  function bindShutdown() {
    var btn = document.querySelector('[data-shutdown]');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var screen = document.createElement('div');
      screen.className = 'shutdown';
      screen.setAttribute('role', 'dialog');
      screen.setAttribute('aria-modal', 'true');

      var text = I18N.t('shutdown.text').split('\n');
      var inner = document.createElement('div');
      inner.className = 'shutdown__inner';

      text.forEach(function (line) {
        var p = document.createElement('p');
        p.textContent = line;
        inner.appendChild(p);
      });

      var again = document.createElement('button');
      again.type = 'button';
      again.className = 'shutdown__btn';
      again.textContent = I18N.t('shutdown.restart');
      again.addEventListener('click', function () {
        location.reload();
      });

      inner.appendChild(again);
      screen.appendChild(inner);
      document.body.appendChild(screen);
      again.focus();
      TASKBAR.closeMenu(false);
    });
  }

  /* ------------------------------------------------------------------
     桌宠助手
     ------------------------------------------------------------------ */
  function initBot() {
    var bot = document.getElementById('barkley');
    if (!bot) return;

    var tipEl = document.getElementById('barkley-tip');
    var tips = ['bot.tip1', 'bot.tip2', 'bot.tip3', 'bot.tip4'];
    var i = 0;

    var dismissed = false;
    try { dismissed = sessionStorage.getItem('piaoshu-bot-dismissed') === '1'; } catch (e) {}
    if (dismissed) {
      bot.hidden = true;
      return;
    }

    var delay = global.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2200;
    setTimeout(function () {
      if (U.isMobile()) return;      // 移动端让位给窗口
      bot.hidden = false;
    }, delay);

    var closeBtn = bot.querySelector('[data-bot="close"]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        bot.hidden = true;
        try { sessionStorage.setItem('piaoshu-bot-dismissed', '1'); } catch (e) {}
      });
    }

    var next = bot.querySelector('[data-bot="next"]');
    if (next) {
      next.addEventListener('click', function () {
        i = (i + 1) % tips.length;
        if (tipEl) tipEl.textContent = I18N.t(tips[i]);
      });
    }

    document.addEventListener('langchange', function () {
      if (tipEl) tipEl.textContent = I18N.t(tips[i]);
    });
  }

  /* ------------------------------------------------------------------
     移动端标记 & 深链
     ------------------------------------------------------------------ */
  function syncMobileFlag() {
    document.body.classList.toggle('is-mobile', U.isMobile());
  }

  function deepLink() {
    var hash = (location.hash || '').replace(/^#\/?/, '');
    if (!hash) return;

    // 单件作品深链：/#work/<id>
    if (hash.indexOf('work/') === 0) {
      var wid = hash.slice(5);
      try { wid = decodeURIComponent(wid); } catch (e) {}
      setTimeout(function () {
        if (global.WORKS && WORKS.openById) WORKS.openById(wid);
      }, 420);
      return;
    }

    // 单部著述深链：/#book/<id>
    if (hash.indexOf('book/') === 0) {
      var bid = hash.slice(5);
      try { bid = decodeURIComponent(bid); } catch (e) {}
      setTimeout(function () {
        if (global.BOOKS && BOOKS.openById) BOOKS.openById(bid);
      }, 420);
      return;
    }

    var node = document.getElementById('window-' + hash);
    if (node) setTimeout(function () { WM.open(hash); }, 420);
  }

  /* ------------------------------------------------------------------
     启动
     ------------------------------------------------------------------ */
  function start() {
    I18N.init();

    // 开局先把非主窗口全部标记为关闭，避免任何一帧露出来
    U.$$('.windows-layer > .win9x-window').forEach(function (n) {
      if (n.id !== 'window-main') n.hidden = true;
    });

    WM.init();
    TASKBAR.init();
    WORKS.init();
    if (global.BOOKS) BOOKS.init();

    bindOpeners();
    bindKeyboard();
    bindShutdown();
    initBot();
    syncMobileFlag();
    deepLink();
    window.addEventListener('resize', U.debounce(syncMobileFlag, 150));

    runBoot();

    // 告诉 CSS/调试：脚本已接管
    document.documentElement.classList.add('js-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  /* ---- C 互链：另一站点三态（正常 / 加载 / 错误） ----
   * 纯本地可观测反馈：只认 blur/pagehide 为“已打开”；3000ms 兜底；离线变体；
   * 重试走同一 <a>；不注册 keydown，Esc 仍只由窗口管理器关窗。
   */
  (function () {
    'use strict';

    var TIMEOUT = 3000;
    var active = null;

    function tr(key, fallback) {
      var P = global.Piaoshu;
      if (P && P.i18n && P.i18n.t) return P.i18n.t(key, null, fallback);
      if (global.I18N && global.I18N.t) return global.I18N.t(key);
      return fallback;
    }

    function ctxOf(link) {
      var row = link.closest ? link.closest('.contact-list__row--sister') : null;
      if (!row) row = link.parentNode && link.parentNode.parentNode;
      var note = row ? row.querySelector('.sister-note') : null;
      return {
        link: link,
        note: note,
        noteFallback: note ? note.textContent : '',
        alert: row ? row.querySelector('.sister-alert') : null,
        body: row ? row.querySelector('.sister-alert__body') : null,
        retry: row ? row.querySelector('[data-sister-retry]') : null,
        timer: null
      };
    }

    function restore(c) {
      c.link.classList.remove('is-opening');
      c.link.removeAttribute('aria-busy');
      if (c.note) c.note.textContent = tr('contact.sisterNote', c.noteFallback);
    }

    function clearActive() {
      if (!active) return;
      clearTimeout(active.timer);
      restore(active);
      active = null;
    }

    function fail(c) {
      clearTimeout(c.timer);
      restore(c);
      var offline = (typeof navigator !== 'undefined' && navigator.onLine === false);
      if (c.body) {
        c.body.textContent = offline
          ? tr('contact.sisterErrorOffline', 'Your device appears offline; the link may not open.')
          : tr('contact.sisterError', 'If your browser blocked the pop-up, try again or copy the link manually. This site cannot check whether the other site is online.');
      }
      if (c.alert) c.alert.hidden = false;
      if (active === c) active = null;
    }

    function opening(c) {
      clearActive();
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        fail(c);
        return;
      }
      active = c;
      c.link.classList.add('is-opening');
      c.link.setAttribute('aria-busy', 'true');
      if (c.alert) c.alert.hidden = true;
      if (c.note) c.note.textContent = tr('contact.sisterOpening', 'Opening external site…');
      c.timer = setTimeout(function () {
        if (active === c) fail(c);
      }, TIMEOUT);
    }

    function opened() {
      if (!active) return;
      var c = active;
      clearTimeout(c.timer);
      restore(c);
      active = null;
    }

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var retry = t.closest('[data-sister-retry]');
      if (retry) {
        var row = retry.closest('.contact-list__row--sister') || retry.parentNode.parentNode;
        var retryLink = row && row.querySelector('[data-sister-link]');
        if (retryLink) opening(ctxOf(retryLink));
        return;
      }
      var link = t.closest('[data-sister-link]');
      if (link) opening(ctxOf(link));
    }, false);

    window.addEventListener('blur', opened, false);
    window.addEventListener('pagehide', opened, false);
  })();
})(window);
