/* =====================================================================
   taskbar.js — 任务栏 / 开始菜单 / 时钟
   任务栏按钮由 wmchange 事件驱动，与窗口状态永远同源。
   ===================================================================== */
(function (global) {
  'use strict';

  var U = global.U;
  var itemsBox, startBtn, startMenu, search, list;

  /* ------------------------------------------------------------------
     任务栏按钮
     ------------------------------------------------------------------ */
  function iconHref(node) {
    var use = node.querySelector('.win9x-window__icon use');
    return use ? use.getAttribute('href') : '';
  }

  function titleOf(node) {
    var t = node.querySelector('.win9x-window__title');
    return t ? t.textContent.trim() : node.id;
  }

  function render() {
    if (!itemsBox) return;
    var open = WM.openIds();
    itemsBox.innerHTML = '';

    open.forEach(function (id) {
      var node = document.getElementById('window-' + id);
      if (!node) return;

      var active = WM.focused === id && !WM.isMinimized(id);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'taskbar-item' + (active ? ' is-active' : '');
      btn.setAttribute('data-target', id);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) btn.setAttribute('aria-current', 'true');
      btn.title = titleOf(node);

      var href = iconHref(node);
      if (href) {
        btn.innerHTML = '<svg class="pixel-icon" aria-hidden="true"><use href="' + href + '"></use></svg>' +
          '<span class="taskbar-item__label"></span>';
        btn.querySelector('.taskbar-item__label').textContent = titleOf(node);
      } else {
        btn.textContent = titleOf(node);
      }

      btn.addEventListener('click', function () {
        if (WM.isMinimized(id)) {
          WM.open(id);
        } else if (WM.focused === id) {
          WM.minimize(id);
        } else {
          WM.focus(id, true);
        }
      });

      itemsBox.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------
     开始菜单
     ------------------------------------------------------------------ */
  function visibleItems() {
    return U.$$('.start-menu__item', list).filter(function (n) {
      return !n.hidden;
    });
  }

  function openMenu() {
    startMenu.hidden = false;
    startBtn.setAttribute('aria-expanded', 'true');
    if (search) {
      search.value = '';
      filter('');
    }
    // 桌面端把焦点给搜索框，键盘用户可以直接打字
    if (!U.isMobile() && search) {
      setTimeout(function () { search.focus(); }, 30);
    }
  }

  function closeMenu(returnFocus) {
    if (startMenu.hidden) return;
    startMenu.hidden = true;
    startBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) startBtn.focus();
  }

  function toggleMenu() {
    startMenu.hidden ? openMenu() : closeMenu(true);
  }

  function filter(q) {
    var needle = (q || '').trim().toLowerCase();
    U.$$('.start-menu__item', list).forEach(function (item) {
      var text = item.textContent.toLowerCase();
      item.hidden = needle !== '' && text.indexOf(needle) === -1;
    });
    var hint = document.getElementById('start-hint');
    if (hint) hint.hidden = needle !== '';
  }

  function bindMenuKeys() {
    search.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        var first = visibleItems()[0];
        if (first) first.focus();
      } else if (e.key === 'Escape') {
        closeMenu(true);
      } else if (e.key === 'Enter') {
        var first = visibleItems()[0];
        if (first) first.click();
      }
    });

    list.addEventListener('keydown', function (e) {
      var items = visibleItems();
      var i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        (items[i + 1] || items[0]).focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (i <= 0) {
          if (search) search.focus();
          else (items[items.length - 1] || {}).focus && items[items.length - 1].focus();
        } else {
          items[i - 1].focus();
        }
      } else if (e.key === 'Escape') {
        closeMenu(true);
      } else if (e.key === 'Tab') {
        closeMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     时钟
     ------------------------------------------------------------------ */
  function tick() {
    var text = U.clock(false);
    U.$$('[data-clock]').forEach(function (n) { n.textContent = text; });
  }

  /* ------------------------------------------------------------------
     初始化
     ------------------------------------------------------------------ */
  function init() {
    itemsBox = document.getElementById('taskbar-items');
    startBtn = document.getElementById('start-button');
    startMenu = document.getElementById('start-menu');
    search = document.getElementById('start-search');
    list = startMenu ? startMenu.querySelector('.start-menu__list') : null;

    if (startBtn && startMenu) {
      startBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMenu();
      });

      if (search) {
        search.addEventListener('input', U.debounce(function () {
          filter(search.value);
        }, 80));
      }

      document.addEventListener('click', function (e) {
        if (startMenu.hidden) return;
        if (startMenu.contains(e.target) || startBtn.contains(e.target)) return;
        closeMenu(false);
      });

      bindMenuKeys();

      // 菜单项被点中后收起
      list.addEventListener('click', function (e) {
        if (e.target.closest('.start-menu__item')) closeMenu(false);
      });
    }

    document.addEventListener('wmchange', render);
    document.addEventListener('langchange', render);
    render();

    tick();
    setInterval(tick, 10000);

    // 语言切换
    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        I18N.setLang(I18N.lang === 'zh' ? 'en' : 'zh');
      });
    }
  }

  global.TASKBAR = {
    init: init,
    closeMenu: closeMenu,
    openMenu: openMenu
  };
})(window);
