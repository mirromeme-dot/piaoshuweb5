/* =====================================================================
   ticker.js — Me.exe 主窗口的伪实时数据条
   纯前端模拟，不连任何 API。数值由固定起点 + 经过时间推算，
   所以刷新页面、不同访客看到的数字是连续的，不会每次归零。
   条上带「SIM」标记，明确告诉访客这是模拟数据。

   页面切到后台（document.hidden）时暂停全部定时器，回到前台再恢复，
   避免笔记本/手机在不可见的标签页里白耗电。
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

  var units = [];   // 每个指标一个运行单元：{ m, el, last, timer, compute }
  var rootEl = null;
  var reduce = false;
  var paused = false;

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

  /* 清掉所有存活句柄；重复调用安全 */
  function clearAll() {
    for (var i = 0; i < units.length; i++) {
      if (units[i].timer !== null) {
        global.clearTimeout(units[i].timer);
        units[i].timer = null;
      }
    }
  }

  /* 给单个单元排下一次 tick；暂停状态下不排程 */
  function schedule(u) {
    if (paused) return;
    u.timer = global.setTimeout(function () {
      u.timer = null;
      if (paused) return;      // 隐藏瞬间的残余回调，丢弃
      u.compute();
      schedule(u);
    }, rand(u.m.tick));
  }

  /* 回前台：先清空，保证只有一套定时器；再立刻重算一次，最后续排 */
  function resume() {
    paused = false;
    if (rootEl) rootEl.setAttribute('data-paused', '0');
    clearAll();
    for (var i = 0; i < units.length; i++) {
      units[i].compute();
      schedule(units[i]);
    }
  }

  /* 切后台：停表并打标记 */
  function pause() {
    paused = true;
    clearAll();
    if (rootEl) rootEl.setAttribute('data-paused', '1');
  }

  function onVisibility() {
    if (document.hidden) pause();
    else resume();
  }

  function onPageHide() {
    paused = true;
    clearAll();
  }

  function onPageShow(e) {
    if (!e.persisted) return;  // 正常加载由 start 负责
    if (document.hidden) pause();
    else resume();             // 从 bfcache 恢复时重新起表
  }

  function start(root) {
    rootEl = root;
    reduce = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

    METRICS.forEach(function (m) {
      var el = root.querySelector('[data-ticker="' + m.key + '"]');
      if (!el) return;
      var u = { m: m, el: el, last: null, timer: null };

      // 只负责算值与渲染，不碰定时器
      u.compute = function () {
        var v = valueAt(m, Date.now());
        if (u.last !== null && m.perSec > 0 && v < u.last) v = u.last; // 累计类数字只增不减
        u.last = v;
        var text = m.fmt(v);
        if (el.textContent !== text) {
          el.textContent = text;
          if (!reduce) flash(el);
        }
      };

      units.push(u);
    });

    applyLabels(root);
    document.addEventListener('langchange', function () { applyLabels(root); });

    // 首次渲染（即使加载时就不可见，也先给出一个合理数值）
    for (var i = 0; i < units.length; i++) units[i].compute();

    paused = !!document.hidden;
    root.setAttribute('data-paused', paused ? '1' : '0');
    if (!paused) {
      for (var j = 0; j < units.length; j++) schedule(units[j]);
    }

    document.addEventListener('visibilitychange', onVisibility);
    global.addEventListener('pagehide', onPageHide);
    global.addEventListener('pageshow', onPageShow);
  }

  function init() {
    var root = document.getElementById('main-ticker');
    if (root) start(root);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);
