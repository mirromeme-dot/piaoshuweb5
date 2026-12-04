/* =====================================================================
   windows.js — 极简窗口管理器
   契约：
     结构   .windows-layer > section.win9x-window#window-{id}
     拖拽   [data-drag-handle]
     控制   [data-win-action="minimize|maximize|close"]
     状态   is-focused / is-dragging / is-minimized / is-maximized / is-closed
     事件   document 上派发 wmchange（detail: {open:[id...], focused:id}）
   不依赖任何库；移动端（≤768px）由 CSS 接管布局，禁用拖拽。
   ===================================================================== */
(function (global) {
  'use strict';

  var U = global.U;
  var layer = null;
  var zTop = 200;
  var cascade = 0;
  var focusedId = null;

  function el(id) {
    return document.getElementById('window-' + id);
  }

  function allWindows() {
    return U.$$('.windows-layer > .win9x-window');
  }

  function isOpen(node) {
    return !!node && !node.hidden && !node.classList.contains('is-closed');
  }

  function openIds() {
    return allWindows().filter(isOpen).map(function (n) {
      return n.getAttribute('data-window');
    });
  }

  function emit() {
    document.dispatchEvent(new CustomEvent('wmchange', {
      detail: { open: openIds(), focused: focusedId }
    }));
  }

  /* ------------------------------------------------------------------
     定位：绝对像素 left/top，居中 + 级联偏移
     ------------------------------------------------------------------ */
  function place(node) {
    if (U.isMobile()) return;               // 移动端交给 CSS
    if (node.dataset.placed === '1') return;

    var lw = layer.clientWidth;
    var lh = layer.clientHeight;
    var w = node.offsetWidth;
    var h = node.offsetHeight;

    // 主窗口固定居中；其它窗口按打开顺序错开，避免完全重叠
    var isMain = node.id === 'window-main';
    var step = isMain ? 0 : (cascade++ % 5) * 24;

    var left = Math.round((lw - w) / 2 + step);
    var top = Math.round((lh - h) / 2 + step - (isMain ? 0 : 10));

    left = U.clamp(left, 8, Math.max(8, lw - w - 8));
    top = U.clamp(top, 8, Math.max(8, lh - h - 8));

    node.style.left = left + 'px';
    node.style.top = top + 'px';
    node.style.transform = 'none';
    node.dataset.placed = '1';
  }

  /* ------------------------------------------------------------------
     焦点 / 打开 / 关闭
     ------------------------------------------------------------------ */
  function focus(id) {
    var node = typeof id === 'string' ? el(id) : id;
    if (!node || !isOpen(node)) return;

    allWindows().forEach(function (n) {
      if (n !== node) n.classList.remove('is-focused');
    });
    node.classList.add('is-focused');
    node.style.zIndex = String(Math.min(++zTop, 480));
    if (node.classList.contains('is-maximized')) {
      document.body.classList.add('has-maximized');
    }
    focusedId = node.getAttribute('data-window');
    emit();
  }

  function open(id) {
    var node = el(id);
    if (!node) return null;

    node.hidden = false;
    node.classList.remove('is-closed', 'is-minimized');
    node.style.display = '';

    place(node);
    focus(node);

    // 移动端：窗口在层内顶部对齐
    var content = node.querySelector('.win9x-window__content');
    if (content) content.scrollTop = 0;

    return node;
  }

  function close(id) {
    var node = typeof id === 'string' ? el(id) : id;
    if (!node) return;
    node.hidden = true;
    node.classList.add('is-closed');
    node.classList.remove('is-focused', 'is-minimized', 'is-maximized');
    if (focusedId === node.getAttribute('data-window')) focusedId = null;
    emit();
    // 焦点归还给触发它的侧栏图标，键盘用户不会掉到页首
    var trigger = document.querySelector('.sidebar__icon[data-open="' + node.getAttribute('data-window') + '"]');
    if (trigger) trigger.focus({ preventScroll: true });
  }

  function minimize(id) {
    var node = typeof id === 'string' ? el(id) : id;
    if (!node) return;
    node.classList.add('is-minimized');
    node.classList.remove('is-focused');
    if (focusedId === node.getAttribute('data-window')) focusedId = null;
    emit();
  }

  function toggleMax(id) {
    var node = typeof id === 'string' ? el(id) : id;
    if (!node) return;
    var maxed = node.classList.toggle('is-maximized');
    node.dataset.placed = maxed ? '' : '1';
    if (!maxed) {
      node.style.left = '';
      node.style.top = '';
      node.style.transform = '';
      delete node.dataset.placed;
      place(node);
    }
    var btn = node.querySelector('[data-win-action="maximize"]');
    if (btn) {
      btn.classList.toggle('is-maximized', maxed);
      btn.setAttribute('aria-label', maxed ? '还原' : '最大化');
    }
    document.body.classList.toggle('has-maximized', !!document.querySelector('.win9x-window.is-maximized'));
    focus(node);
  }

  function isMinimized(id) {
    var node = el(id);
    return !!node && node.classList.contains('is-minimized');
  }

  /* ------------------------------------------------------------------
     拖拽
     ------------------------------------------------------------------ */
  var drag = null;

  function onPointerDown(e) {
    var node = e.target.closest ? e.target.closest('.win9x-window') : null;
    if (!node) return;

    // 任何点击都先把窗口提到最前
    if (node.getAttribute('data-window') !== focusedId) focus(node);

    if (U.isMobile()) return;
    if (e.button != null && e.button > 0) return;
    if (!e.target.closest('[data-drag-handle]')) return;
    if (e.target.closest('[data-win-action]')) return;

    var rect = node.getBoundingClientRect();
    var layerRect = layer.getBoundingClientRect();

    drag = {
      node: node,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: rect.left - layerRect.left,
      origTop: rect.top - layerRect.top,
      w: rect.width,
      h: rect.height
    };

    node.style.transform = 'none';
    node.style.left = drag.origLeft + 'px';
    node.style.top = drag.origTop + 'px';
    node.classList.add('is-dragging');
    document.body.classList.add('is-dragging-now');

    if (e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId);
    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!drag) return;
    var dx = e.clientX - drag.startX;
    var dy = e.clientY - drag.startY;
    var lw = layer.clientWidth;
    var lh = layer.clientHeight;

    var left = U.clamp(drag.origLeft + dx, -drag.w + 80, lw - 80);
    var top = U.clamp(drag.origTop + dy, 0, lh - 32);

    drag.node.style.left = Math.round(left) + 'px';
    drag.node.style.top = Math.round(top) + 'px';
  }

  function onPointerUp() {
    if (!drag) return;
    drag.node.classList.remove('is-dragging');
    document.body.classList.remove('is-dragging-now');
    drag = null;
  }

  /* ------------------------------------------------------------------
     键盘
     ------------------------------------------------------------------ */
  function cycle(dir) {
    var list = allWindows().filter(isOpen).sort(function (a, b) {
      return (parseInt(a.style.zIndex || 200, 10)) - (parseInt(b.style.zIndex || 200, 10));
    });
    if (!list.length) return;
    var currentIndex = list.findIndex(function (n) {
      return n.getAttribute('data-window') === focusedId;
    });
    var next = (currentIndex + (dir || 1) + list.length) % list.length;
    var node = list[next];
    if (node.classList.contains('is-minimized')) node.classList.remove('is-minimized');
    focus(node);
  }

  function topmost() {
    var list = allWindows().filter(isOpen);
    if (!list.length) return null;
    return list.reduce(function (a, b) {
      return (parseInt(a.style.zIndex || 200, 10) >= parseInt(b.style.zIndex || 200, 10)) ? a : b;
    });
  }

  /* ------------------------------------------------------------------
     初始化
     ------------------------------------------------------------------ */
  function init() {
    layer = document.getElementById('windows-layer');
    if (!layer) return;

    // 委托：控制键
    layer.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-win-action]');
      if (!btn) return;
      var node = btn.closest('.win9x-window');
      if (!node) return;
      var action = btn.getAttribute('data-win-action');
      if (action === 'minimize') minimize(node);
      else if (action === 'maximize') toggleMax(node);
      else if (action === 'close') close(node);
      e.stopPropagation();
    });

    // 双击标题栏 = 最大化 / 还原
    layer.addEventListener('dblclick', function (e) {
      if (U.isMobile()) return;
      if (!e.target.closest('[data-drag-handle]')) return;
      if (e.target.closest('[data-win-action]')) return;
      var node = e.target.closest('.win9x-window');
      if (node) toggleMax(node);
    });

    layer.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerUp);

    // 初始就存在且未 hidden 的窗口（主窗口）也要记一次状态
    allWindows().forEach(function (n) {
      if (isOpen(n) && !n.dataset.placed && !U.isMobile()) {
        // 等字体/布局稳定后再量尺寸
        requestAnimationFrame(function () { place(n); });
        n.classList.remove('is-focused');
      }
    });

    var main = el('main');
    if (main && isOpen(main)) focus(main);

    global.addEventListener('resize', U.debounce(function () {
      var lw = layer.clientWidth;
      var lh = layer.clientHeight;
      allWindows().forEach(function (n) {
        if (!isOpen(n)) return;
        if (U.isMobile()) {
          // 移动端交回 CSS 接管
          n.style.left = '';
          n.style.top = '';
          n.style.transform = '';
          delete n.dataset.placed;
          return;
        }
        // 桌面端：缩小窗口后把窗口夹回可视范围，避免拖到看不见的地方
        if (n.dataset.placed !== '1') return;
        var l = parseFloat(n.style.left) || 0;
        var t = parseFloat(n.style.top) || 0;
        n.style.left = Math.min(l, Math.max(8, lw - 120)) + 'px';
        n.style.top = Math.min(t, Math.max(8, lh - 40)) + 'px';
      });
      emit();
    }, 180));
  }

  global.WM = {
    init: init,
    open: open,
    close: close,
    minimize: minimize,
    focus: focus,
    toggleMax: toggleMax,
    isMinimized: isMinimized,
    cycle: cycle,
    topmost: topmost,
    openIds: openIds,
    get focused() { return focusedId; }
  };
})(window);
