/* =====================================================================
   ticker.js — Me.exe 主窗口的伪实时数据条
   纯前端模拟，不连任何 API。数值由固定起点 + 经过时间推算，
   所以刷新页面、不同访客看到的数字是连续的，不会每次归零。
   条上带「SIM」标记，明确告诉访客这是模拟数据。
   ===================================================================== */
(function (global) {
  'use strict';

  var EPOCH = Date.UTC(2026, 11, 1, 0, 0, 0); // 2026-12-01 作为计数起点

  var LABELS = {
    zh: { settle: 'Flyx402 累计结算', resolve: 'answeb4 解析请求', agents: 'Web5 在线 Agent', sim: '模拟' },
    en: { settle: 'Flyx402 settled', resolve: 'answeb4 lookups', agents: 'Web5 agents online', sim: 'SIM' }
  };

  var METRICS = [
    {
      key: 'settle',
      base: 128443.7,
      perSec: 0.031,          // 每秒平均增长（美元）
      jitter: 0.04,
      tick: [1400, 2600],
      fmt: function (v) { return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    },
    {
      key: 'resolve',
      base: 3812406,
      perSec: 2.7,
      jitter: 6,
      tick: [900, 1800],
      fmt: function (v) { return Math.floor(v).toLocaleString('en-US'); }
    },
    {
      key: 'agents',
      base: 1287,
      perSec: 0,
      jitter: 0,
      wave: 14,               // 在基准值上下小幅波动
      tick: [2200, 4200],
      fmt: function (v) { return String(Math.round(v)); }
    }
  ];

  function lang() {
    if (global.U && typeof global.U.lang === 'function') return global.U.lang() === 'en' ? 'en' : 'zh';
    return document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
  }

  function valueAt(m, now) {
    var sec = Math.max(0, (now - EPOCH) / 1000);
    var v = m.base + sec * m.perSec;
    if (m.wave) v += Math.sin(now / 9000) * m.wave * 0.6 + (Math.random() - 0.5) * m.wave * 0.5;
    if (m.jitter) v += Math.random() * m.jitter;
    return v;
  }

  function rand(range) { return range[0] + Math.random() * (range[1] - range[0]); }

  function applyLabels(root) {
    var L = LABELS[lang()];
    root.querySelectorAll('[data-ticker-label]').forEach(function (el) {
      el.textContent = L[el.getAttribute('data-ticker-label')];
    });
  }

  function flash(el) {
    el.classList.remove('is-tick');
    void el.offsetWidth; // 重新触发动画
    el.classList.add('is-tick');
  }

  function start(root) {
    var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    METRICS.forEach(function (m) {
      var el = root.querySelector('[data-ticker="' + m.key + '"]');
      if (!el) return;
      var last = null;

      function update() {
        var v = valueAt(m, Date.now());
        if (last !== null && m.perSec > 0 && v < last) v = last; // 累计类数字只增不减
        last = v;
        var text = m.fmt(v);
        if (el.textContent !== text) {
          el.textContent = text;
          if (!reduce) flash(el);
        }
        global.setTimeout(update, rand(m.tick));
      }
      update();
    });

    applyLabels(root);
    document.addEventListener('langchange', function () { applyLabels(root); });
  }

  function init() {
    var root = document.getElementById('main-ticker');
    if (root) start(root);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
