/* =====================================================================
   works.js — 数据驱动的三个窗口
     data/works.js    → Works.folder（列表/筛选）+ Project.doc（详情）+ Preview.exe
     data/timeline.js → Timeline.xls
     data/now.js      → Now.exe
   所有内容 read-only 渲染；切语言后整体重绘，不重建窗口状态。
   ===================================================================== */
(function (global) {
  'use strict';

  var U = global.U;
  var T = function (k, v) { return global.I18N ? I18N.t(k, v) : k; };

  var state = {
    works: null,
    filter: 'all',
    detailIndex: 0,
    timeline: null,
    now: null,
    pendingWorkId: null
  };

  function lang() { return U.lang(); }
  function pick(f) { return U.pick(f, lang()); }

  /** 分类 id → 当前语言下的分类名；查不到就原样返回 */
  function catLabelOf(id) {
    var out = id;
    if (state.works) {
      state.works.categories.forEach(function (c) {
        if (c.id === id) out = pick(c.label);
      });
    }
    return out;
  }

  /** 详情标题行的按钮：站内窗口（#window）或外链（http(s)），label 由数据自带 */
  function siteLink(w) {
    var url = w && w.link && w.link.url ? String(w.link.url) : '';
    var label = (w.link && w.link.label && pick(w.link.label)) || T('detail.visitSite');

    // 站内窗口：数据里写 window:library 这类标记，点击直接开窗
    if (w && w.link && w.link.window) {
      return '<button class="win9x-button works-detail__site" type="button" ' +
        'data-open-window="' + U.esc(w.link.window) + '">' +
        '<span aria-hidden="true">▸</span> ' + U.esc(label) + '</button>';
    }

    if (!/^https?:\/\//i.test(url)) return '';
    return '<a class="win9x-button works-detail__site" href="' + U.esc(url) +
      '" target="_blank" rel="noopener noreferrer">' +
      '<span aria-hidden="true">↗</span> ' + U.esc(label) + '</a>';
  }

  function countOf(catId) {
    if (!state.works) return 0;
    return state.works.works.filter(function (w) {
      return catId === 'all' || w.cat === catId;
    }).length;
  }

  /* ==================================================================
     作品列表
     ================================================================== */
  function renderFilters() {
    var box = document.getElementById('works-filters');
    if (!box || !state.works) return;

    box.innerHTML = '';
    state.works.categories.forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'works-filter' + (state.filter === cat.id ? ' is-active' : '');
      b.textContent = pick(cat.label);
      b.setAttribute('data-cat', cat.id);
      b.setAttribute('aria-pressed', state.filter === cat.id ? 'true' : 'false');

      // 每个分类后面挂数量，避免"点进去才发现是空的"
      var n = document.createElement('span');
      n.className = 'works-filter__n';
      n.textContent = String(countOf(cat.id));
      b.appendChild(n);

      b.addEventListener('click', function () {
        state.filter = cat.id;
        renderFilters();
        renderCards();
      });
      box.appendChild(b);
    });
  }

  function artHtml(work, cls) {
    if (work.cover) {
      return '<div class="' + cls + ' art--cover">' +
        '<img src="' + U.esc(work.cover) + '" alt="" loading="lazy" draggable="false"></div>';
    }
    return '<div class="' + cls + ' art--' + (work.art || 1) + '">' +
      U.icon(work.icon || 'image') + '</div>';
  }

  function renderCards() {
    var grid = document.getElementById('works-grid');
    var count = document.getElementById('works-count');
    if (!grid || !state.works) return;

    var items = state.works.works.filter(function (w) {
      return state.filter === 'all' || w.cat === state.filter;
    });

    if (count) count.textContent = String(items.length).padStart(2, '0') + ' ' + T('works.count');
    grid.innerHTML = '';

    if (!items.length) {
      grid.innerHTML = '<div class="works-empty">' + U.esc(T('works.empty')) + '</div>';
      return;
    }

    items.forEach(function (w) {
      var card = document.createElement('article');
      card.className = 'works-card';
      card.setAttribute('role', 'button');
      card.tabIndex = 0;
      card.setAttribute('aria-label', pick(w.title) + ' — ' + T('works.openHint'));

      card.innerHTML =
        '<div class="works-card__thumb">' +
          artHtml(w, 'works-card__art') +
          '<span class="works-card__chip">' + U.esc(catLabelOf(w.cat)) + '</span>' +
          '<span class="works-card__index">' + U.esc(w.index) + '</span>' +
        '</div>' +
        '<div class="works-card__body">' +
          '<span class="works-card__title"></span>' +
          '<span class="works-card__meta">' + U.esc(w.year) + ' · ' + U.esc(pick(w.role)) + '</span>' +
          '<span class="works-card__tags"></span>' +
        '</div>';

      card.querySelector('.works-card__title').textContent = pick(w.title);

      var tags = card.querySelector('.works-card__tags');
      (w.tags || []).forEach(function (tg) {
        var s = document.createElement('span');
        s.className = 'tag';
        s.textContent = tg;
        tags.appendChild(s);
      });

      card.addEventListener('click', function () {
        openDetail(state.works.works.indexOf(w));
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetail(state.works.works.indexOf(w));
        }
      });

      grid.appendChild(card);
    });
  }

  /* ==================================================================
     作品详情
     ================================================================== */
  function openDetail(index) {
    if (!state.works) return;
    var list = state.works.works;
    if (!list.length) return;
    state.detailIndex = (index + list.length) % list.length;
    var w = list[state.detailIndex];

    var node = document.getElementById('window-detail');
    var body = document.getElementById('detail-body');
    if (!node || !body) return;

    var titleEl = node.querySelector('.win9x-window__title');
    if (titleEl) titleEl.textContent = 'Project.doc — ' + pick(w.title);

    var catLabel = catLabelOf(w.cat);

    body.innerHTML =
      '<div class="works-detail">' +
        '<div class="works-detail__banner ' + (w.cover ? 'art--cover' : 'art--' + (w.art || 1)) + '" id="detail-banner" role="button" tabindex="0" aria-label="' + U.esc(T('detail.zoom')) + '">' +
          (w.cover
            ? '<img src="' + U.esc(w.cover) + '" alt="" draggable="false">'
            : U.icon(w.icon || 'image')) +
          '<span class="works-detail__zoom">' + U.esc(T('detail.zoom')) + '</span>' +
        '</div>' +
        '<div class="works-detail__body">' +
          '<div class="works-detail__head">' +
            '<h3 class="works-detail__title"></h3>' +
            '<span class="works-detail__year">' + U.esc(w.year) + '</span>' +
            siteLink(w) +
          '</div>' +
          '<dl class="works-detail__meta">' +
            '<div><dt>' + U.esc(T('detail.role')) + '</dt><dd class="js-role"></dd></div>' +
            '<div><dt>' + U.esc(T('detail.client')) + '</dt><dd class="js-client"></dd></div>' +
            '<div><dt>' + U.esc(T('detail.duration')) + '</dt><dd class="js-duration"></dd></div>' +
            '<div><dt>' + U.esc(T('detail.cat')) + '</dt><dd>' + U.esc(catLabel) + '</dd></div>' +
          '</dl>' +
          '<div class="works-detail__block">' +
            '<span class="works-detail__label">' + U.esc(T('detail.summary')) + '</span>' +
            '<p class="works-detail__summary"></p>' +
          '</div>' +
          '<div class="works-detail__block">' +
            '<span class="works-detail__label">' + U.esc(T('detail.claim')) + '</span>' +
            '<p class="works-detail__highlight"></p>' +
          '</div>' +
          '<div class="works-card__tags js-tags"></div>' +
        '</div>' +
        '<div class="works-detail__foot">' +
          '<button class="win9x-button" type="button" data-detail="back">' + U.esc(T('detail.back')) + '</button>' +
          '<button class="win9x-button" type="button" data-detail="zoom">' + U.esc(T('detail.zoom')) + '</button>' +
          '<div class="works-detail__nav">' +
            '<button class="win9x-button" type="button" data-detail="prev">◀ ' + U.esc(T('detail.prev')) + '</button>' +
            '<button class="win9x-button" type="button" data-detail="next">' + U.esc(T('detail.next')) + ' ▶</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    body.querySelector('.works-detail__title').textContent = pick(w.title);
    body.querySelector('.js-role').textContent = pick(w.role);
    body.querySelector('.js-client').textContent = pick(w.client);
    body.querySelector('.js-duration').textContent = pick(w.duration);
    body.querySelector('.works-detail__summary').textContent = pick(w.summary);
    body.querySelector('.works-detail__highlight').textContent = pick(w.highlight);

    var tags = body.querySelector('.js-tags');
    (w.tags || []).forEach(function (tg) {
      var s = document.createElement('span');
      s.className = 'tag';
      s.textContent = tg;
      tags.appendChild(s);
    });

    body.querySelector('.works-detail__foot').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-detail]');
      if (!btn) return;
      var act = btn.getAttribute('data-detail');
      if (act === 'prev') openDetail(state.detailIndex - 1);
      else if (act === 'next') openDetail(state.detailIndex + 1);
      else if (act === 'zoom') openPreview(state.detailIndex);
      else if (act === 'back') {
        WM.open('works');
        if (global.history && history.replaceState) {
          try { history.replaceState(null, '', '#works'); } catch (e) {}
        }
      }
    });

    // 站内跳转按钮（如「打开作品专栏」→ Library.folder）
    var jump = body.querySelector('[data-open-window]');
    if (jump) {
      jump.addEventListener('click', function () {
        WM.open(jump.getAttribute('data-open-window'));
      });
    }

    var banner = body.querySelector('#detail-banner');
    banner.addEventListener('click', function () { openPreview(state.detailIndex); });
    banner.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPreview(state.detailIndex);
      }
    });

    WM.open('detail');

    // 单件作品也要有可分享的地址：/#work/<id>
    if (global.history && history.replaceState) {
      try { history.replaceState(null, '', '#work/' + w.id); } catch (e) {}
    }
  }

  /** 深链入口：/#work/<id> → 打开对应作品详情（数据未就绪时先挂起） */
  function openById(id) {
    if (!id) return false;
    if (!state.works) { state.pendingWorkId = id; return true; }

    var idx = -1;
    state.works.works.forEach(function (w, i) { if (w.id === id) idx = i; });
    if (idx < 0) return false;

    state.filter = 'all';
    renderFilters();
    renderCards();
    openDetail(idx);
    return true;
  }

  /* ==================================================================
     大图预览
     ================================================================== */
  function openPreview(index) {
    if (!state.works) return;
    var w = state.works.works[(index + state.works.works.length) % state.works.works.length];
    var node = document.getElementById('window-preview');
    var box = document.getElementById('preview-body');
    if (!node || !box) return;

    var caption = T('preview.caption', { title: pick(w.title) });
    var titleEl = node.querySelector('.win9x-window__title');
    if (titleEl) titleEl.textContent = 'Preview.exe — ' + pick(w.title);

    box.innerHTML =
      (w.cover
        ? '<div class="preview-frame art--cover"><img src="' + U.esc(w.cover) + '" alt="" draggable="false"></div>'
        : '<div class="preview-frame art--' + (w.art || 1) + '">' + U.icon(w.icon || 'image') + '</div>') +
      '<p class="preview-caption"></p>' +
      '<p class="preview-caption" style="color:#b9a9d4">' + U.esc(T('preview.hint')) + '</p>';
    box.querySelector('.preview-caption').textContent = caption;

    box.onclick = function () { WM.close('preview'); };
    node.classList.remove('is-maximized');   // 重新打开时先归位，避免 toggle 反了
    WM.open('preview');
    WM.toggleMax('preview');
  }

  /* ==================================================================
     Timeline.xls
     ================================================================== */
  function renderTimeline() {
    var tbody = document.getElementById('timeline-tbody');
    var head = document.getElementById('timeline-head');
    var sum = document.getElementById('timeline-sum');
    var meta = document.getElementById('timeline-meta');
    if (!tbody || !state.timeline) return;

    var data = state.timeline;

    if (head) {
      head.innerHTML = '';
      var tr = document.createElement('tr');
      tr.className = 'excel__row excel__row--head';
      data.columns.forEach(function (c) {
        var th = document.createElement('th');
        th.scope = 'col';
        th.className = 'excel__cell';
        th.textContent = pick(c.label);
        tr.appendChild(th);
      });
      head.appendChild(tr);
    }

    tbody.innerHTML = '';
    var done = 0;

    data.rows.forEach(function (row) {
      if (row.status === 'done') done++;
      var tr = document.createElement('tr');

      var tdYear = document.createElement('td');
      tdYear.className = 'excel__cell excel__cell--num';
      tdYear.textContent = row.year;
      tr.appendChild(tdYear);

      [row.role, row.kind, row.output].forEach(function (cell) {
        var td = document.createElement('td');
        td.className = 'excel__cell';
        td.textContent = pick(cell);
        tr.appendChild(td);
      });

      var tdStatus = document.createElement('td');
      tdStatus.className = 'excel__cell';
      var s = document.createElement('span');
      s.className = 'cell-status cell-status--' + row.status;
      var dot = document.createElement('span');
      dot.className = 'cell-status__dot';
      s.appendChild(dot);
      s.appendChild(document.createTextNode(T('timeline.status.' + row.status)));
      tdStatus.appendChild(s);
      tr.appendChild(tdStatus);

      tbody.appendChild(tr);
    });

    if (sum) sum.textContent = T('timeline.sum') + ': ' + done + ' / ' + data.rows.length;
    if (meta) meta.textContent = T('timeline.meta') + ' ' + (data.meta && data.meta.updated ? data.meta.updated : '—');
  }

  /* ==================================================================
     Now.exe
     ================================================================== */
  function panel(key, value, sub, mod) {
    return '<div class="status-panel">' +
      '<span class="status-panel__k">' + U.esc(key) + '</span>' +
      '<strong class="status-panel__v ' + (mod || '') + '"></strong>' +
      (sub ? '<span class="status-panel__sub"></span>' : '') +
      '</div>';
  }

  function renderNow() {
    var grid = document.getElementById('now-grid');
    var meta = document.getElementById('now-meta');
    if (!grid || !state.now) return;

    var s = state.now.state;
    var bars = state.now.weekly.bars;
    var max = Math.max.apply(null, bars.map(function (b) { return b.value; }));

    grid.innerHTML =
      '<div class="status-panel">' +
        '<span class="status-panel__k">' + U.esc(T('now.state')) + '</span>' +
        '<strong class="status-panel__v"></strong>' +
        '<span class="status-panel__sub"></span>' +
      '</div>' +
      '<div class="status-panel">' +
        '<span class="status-panel__k">' + U.esc(T('now.location')) + '</span>' +
        '<strong class="status-panel__v status-panel__v--light"></strong>' +
        '<span class="status-panel__sub"></span>' +
      '</div>' +
      '<div class="status-panel">' +
        '<span class="status-panel__k">' + U.esc(T('now.focus')) + '</span>' +
        '<strong class="status-panel__v status-panel__v--light"></strong>' +
        '<span class="status-panel__sub"></span>' +
      '</div>' +
      '<div class="status-panel">' +
        '<span class="status-panel__k">' + U.esc(T('now.learning')) + '</span>' +
        '<strong class="status-panel__v status-panel__v--light"></strong>' +
        '<span class="status-panel__sub"></span>' +
      '</div>' +
      '<div class="status-panel">' +
        '<span class="status-panel__k">' + U.esc(T('now.next')) + '</span>' +
        '<strong class="status-panel__v status-panel__v--light"></strong>' +
        '<span class="status-panel__sub"></span>' +
      '</div>' +
      '<div class="status-panel">' +
        '<span class="status-panel__k">' + U.esc(T('now.slots')) + '</span>' +
        '<strong class="status-panel__v status-panel__v--pink"></strong>' +
        '<span class="status-panel__sub"></span>' +
      '</div>' +
      '<div class="status-panel status-panel--wide">' +
        '<span class="status-panel__k">' + U.esc(pick(state.now.weekly.label)) + '</span>' +
        '<div class="status-bars">' +
          bars.map(function (b) {
            var pct = Math.round((b.value / max) * 100);
            return '<div class="status-bar">' +
              '<div class="status-bar__fill" style="height:' + pct + '%"></div>' +
              '<span class="status-bar__label">' + U.esc(b.label) + '</span>' +
              '</div>';
          }).join('') +
        '</div>' +
      '</div>';

    var panels = grid.querySelectorAll('.status-panel');
    var values = grid.querySelectorAll('.status-panel__v');
    var subs = grid.querySelectorAll('.status-panel__sub');

    values[0].textContent = pick(s.status);
    subs[0].textContent = pick(s.updatedLabel);
    values[1].textContent = pick(s.location);
    values[2].textContent = pick(s.focus);
    values[3].textContent = pick(s.learning);
    values[4].textContent = pick(s.next);
    values[5].textContent = pick(s.slots);

    if (meta) meta.textContent = T('now.updated') + ' ' + (state.now.meta.updated || '—');
  }

  /* ==================================================================
     加载
     ================================================================== */
  function fail(targetId, err) {
    var box = document.getElementById(targetId);
    if (box) box.innerHTML = '<div class="works-empty">' + U.esc(T('ui.loadError')) + U.esc(err.message) + '</div>';
  }

  /** 优先读 data/*.js 挂到 window 上的对象（file:// 也能用），否则回退 fetch JSON */
  function getData(key) {
    if (global.PIAOSHU_DATA && global.PIAOSHU_DATA[key]) {
      return Promise.resolve(global.PIAOSHU_DATA[key]);
    }
    return U.fetchJSON('data/' + key + '.json');
  }

  function loadWorks() {
    return getData('works').then(function (json) {
      state.works = json;
      renderFilters();
      renderCards();
      // 主窗口的「作品数」跟数据保持一致，避免手改两处
      var n = String(json.works.length).padStart(2, '0');
      U.$$('[data-stat="works"]').forEach(function (el) { el.textContent = n; });

      // 深链 #work/<id> 可能比数据先到，这里补开
      if (state.pendingWorkId) {
        var id = state.pendingWorkId;
        state.pendingWorkId = null;
        openById(id);
      }
    }).catch(function (e) { fail('works-grid', e); });
  }

  function loadTimeline() {
    return getData('timeline').then(function (json) {
      state.timeline = json;
      renderTimeline();
    }).catch(function (e) { fail('timeline-tbody', e); });
  }

  function loadNow() {
    return getData('now').then(function (json) {
      state.now = json;
      renderNow();
    }).catch(function (e) { fail('now-grid', e); });
  }

  function init() {
    loadWorks();
    loadTimeline();
    loadNow();

    document.addEventListener('langchange', function () {
      if (state.works) {
        renderFilters();
        renderCards();
        // 详情窗口开着就按当前索引重绘
        var node = document.getElementById('window-detail');
        if (node && !node.hidden) openDetail(state.detailIndex);
      }
      if (state.timeline) renderTimeline();
      if (state.now) renderNow();
    });

    // 表格刷新
    var reload = document.getElementById('timeline-reload');
    if (reload) reload.addEventListener('click', loadTimeline);
    var nowReload = document.getElementById('now-reload');
    if (nowReload) nowReload.addEventListener('click', loadNow);
  }

  global.WORKS = {
    init: init,
    openDetail: openDetail,
    openById: openById,
    reload: function () { loadWorks(); loadTimeline(); loadNow(); }
  };
})(window);
