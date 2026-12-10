/* =====================================================================
   utils.js — 无依赖小工具
   ===================================================================== */
(function (global) {
  'use strict';

  var U = {};

  U.$ = function (sel, root) {
    return (root || document).querySelector(sel);
  };

  U.$$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  U.on = function (el, type, fn, opts) {
    if (el) el.addEventListener(type, fn, opts || false);
  };

  /** 移动端判定：与 responsive.css 的 768px 断点同口径 */
  U.isMobile = function () {
    return global.matchMedia('(max-width: 768px)').matches;
  };

  /** 取出双语字段：{zh:"", en:""} 或纯字符串 */
  U.pick = function (field, lang) {
    if (field == null) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.zh || field.en || '';
  };

  U.clamp = function (n, min, max) {
    return Math.min(Math.max(n, min), max);
  };

  /** 只用于拼装来自 JSON 的文本，防止标签注入 */
  U.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /** 当前语言，来自 <html data-lang> */
  U.lang = function () {
    return document.documentElement.getAttribute('data-lang') || 'zh';
  };

  /** 生成 SVG 图标引用 */
  U.icon = function (name, cls) {
    return '<svg class="pixel-icon ' + (cls || '') + '" aria-hidden="true" focusable="false">' +
      '<use href="#i-' + name + '"></use></svg>';
  };

  /** 时钟：24h，可选秒 */
  U.clock = function (withSeconds) {
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    var s = p(d.getHours()) + ':' + p(d.getMinutes());
    if (withSeconds) s += ':' + p(d.getSeconds());
    return s;
  };

  /** 复制到剪贴板：优先 Clipboard API，降级 execCommand */
  U.copy = function (text) {
    if (navigator.clipboard && global.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (e) {
        reject(e);
      }
    });
  };

  /** 简单防抖 */
  U.debounce = function (fn, wait) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, wait || 150);
    };
  };

  U.fetchJSON = function (url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' → HTTP ' + r.status);
      return r.json();
    });
  };

  global.U = U;
})(window);
