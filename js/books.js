/* =====================================================================
   books.js — Library.folder（作品专栏）
     data/books.js → 列表 / 筛选 / 目录树（卷 → 章节）
   与 works.js 同构：只读渲染；切语言整体重绘，不重建窗口状态。
   ===================================================================== */
(function (global) {
  'use strict';

  var U = global.U;
  var T = function (k, v) { return global.I18N ? I18N.t(k, v) : k; };

  var state = { data: null, filter: 'all', selectedId: null, pendingId: null };

  function lang() { return U.lang(); }
  function pick(f) { return U.pick(f, lang()); }

  function byId(id) {
    if (!state.data) return null;
    var books = state.data.books;
    for (var i = 0; i < books.length; i++) {
      if (books[i].id === id) return books[i];
    }
    // 旧链接兼容：允许通过 alias 命中（例如 ai-eidolon-manifesto → web4-manifesto）
    for (var j = 0; j < books.length; j++) {
      var al = books[j].alias;
      if (al && al.indexOf && al.indexOf(id) !== -1) return books[j];
    }
    return null;
  }

  function statusKey(s) {
    return 'library.status.' + (s === 'done' ? 'done' : s === 'planned' ? 'planned' : 'writing');
  }

  function catLabel(id) {
    if (!state.data) return id;
    for (var i = 0; i < state.data.categories.length; i++) {
      if (state.data.categories[i].id === id) return pick(state.data.categories[i].label);
    }
    return id;
  }

  function countOf(catId) {
    if (!state.data) return 0;
    return state.data.books.filter(function (b) {
      return catId === 'all' || b.cat === catId;
    }).length;
  }

  /* ==================================================================
     分类筛选
     ================================================================== */
  function renderFilters() {
    var box = document.getElementById('library-filters');
    if (!box || !state.data) return;
    box.innerHTML = '';
    state.data.categories.forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'works-filter' + (state.filter === cat.id ? ' is-active' : '');
      b.setAttribute('data-cat', cat.id);
      b.setAttribute('aria-pressed', state.filter === cat.id ? 'true' : 'false');
      var label = document.createElement('span');
      label.textContent = pick(cat.label);
      b.appendChild(label);
      var n = document.createElement('span');
      n.className = 'works-filter__n';
      n.textContent = String(countOf(cat.id));
      b.appendChild(n);
      b.addEventListener('click', function () {
        state.filter = cat.id;
        renderFilters();
        renderList();
      });
      box.appendChild(b);
    });
  }

  /* ==================================================================
     左侧书目
     ================================================================== */
  function renderList() {
    var list = document.getElementById('library-list');
    var count = document.getElementById('library-count');
    if (!list || !state.data) return;

    var items = state.data.books.filter(function (b) {
      return state.filter === 'all' || b.cat === state.filter;
    });
    if (count) count.textContent = String(items.length).padStart(2, '0') + ' ' + T('library.countUnit');

    // 当前选中项被筛掉时，自动落到第一本；没有则清空详情
    if (items.length && !items.some(function (b) { return b.id === state.selectedId; })) {
      state.selectedId = items[0].id;
    }
    if (!items.length) state.selectedId = null;

    list.innerHTML = '';
    items.forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'library-item' + (b.id === state.selectedId ? ' is-active' : '');
      btn.setAttribute('data-id', b.id);
      btn.setAttribute('aria-pressed', b.id === state.selectedId ? 'true' : 'false');

      var idx = document.createElement('span');
      idx.className = 'library-item__index';
      idx.textContent = b.index;

      var body = document.createElement('span');
      body.className = 'library-item__body';
      var title = document.createElement('span');
      title.className = 'library-item__title';
      title.textContent = pick(b.title);
      var sub = document.createElement('span');
      sub.className = 'library-item__subtitle';
      sub.textContent = pick(b.subtitle);
      body.appendChild(title);
      body.appendChild(sub);

      var badge = document.createElement('span');
      badge.className = 'library-item__status library-item__status--' + b.status;
      badge.textContent = T(statusKey(b.status));

      btn.appendChild(idx);
      btn.appendChild(body);
      btn.appendChild(badge);
      btn.addEventListener('click', function () { select(b.id); });
      list.appendChild(btn);
    });

    renderDetail();
  }

  /* ==================================================================
     右侧目录树
     ================================================================== */
  function volumeHtml(vol, vi) {
    var chapters = vol.chapters || [];
    var done = chapters.filter(function (c) { return c.done; }).length;
    var note = vol.note ? '<p class="library-vol__note">' + U.esc(pick(vol.note)) + '</p>' : '';
    var rows = chapters.map(function (c) {
      var flag = c.done ? ' is-done' : '';
      var mark = c.done ? '✓' : '○';
      var cn = c.note ? '<span class="library-chapter__note">' + U.esc(pick(c.note)) + '</span>' : '';
      return '<li class="library-chapter' + flag + '">' +
        '<span class="library-chapter__mark" aria-hidden="true">' + mark + '</span>' +
        '<span class="library-chapter__no">' + U.esc(c.no || '') + '</span>' +
        '<span class="library-chapter__title">' + U.esc(pick(c.title)) + '</span>' + cn +
        '</li>';
    }).join('');

    return '<section class="library-vol">' +
      '<header class="library-vol__head">' +
        '<span class="library-vol__ord">' + String(vi + 1).padStart(2, '0') + '</span>' +
        '<h4 class="library-vol__title">' + U.esc(pick(vol.title)) + '</h4>' +
        '<span class="library-vol__count">' + done + '/' + chapters.length + ' ' + T('library.chapterUnit') + '</span>' +
      '</header>' + note +
      (chapters.length
        ? '<ol class="library-chapters">' + rows + '</ol>'
        : '<p class="library-vol__empty">' + U.esc(T('library.tocPending')) + '</p>') +
      '</section>';
  }

  function renderDetail() {
    var box = document.getElementById('library-detail');
    if (!box) return;
    var b = byId(state.selectedId);

    if (!b) {
      box.innerHTML = '<div class="library-empty">' + U.esc(T('library.empty')) + '</div>';
      return;
    }

    var p = b.progress || { chapters: 0, done: 0 };
    var pct = p.chapters ? Math.round(p.done / p.chapters * 100) : 0;
    var vols = b.toc || [];
    var tagHtml = (b.tags || []).map(function (tg) {
      return '<span class="tag">' + U.esc(tg) + '</span>';
    }).join('');

    box.innerHTML =
      '<article class="library-book">' +
        '<header class="library-book__head">' +
          '<div class="library-book__heading">' +
            '<span class="library-book__index">' + U.esc(b.index) + '</span>' +
            '<div>' +
              '<h3 class="library-book__title">' + U.esc(pick(b.title)) + '</h3>' +
              '<p class="library-book__subtitle">' + U.esc(pick(b.subtitle)) + '</p>' +
            '</div>' +
          '</div>' +
          '<span class="library-book__status library-item__status--' + b.status + '">' + U.esc(T(statusKey(b.status))) + '</span>' +
        '</header>' +
        '<div class="library-book__meta">' +
          '<span>' + U.esc(b.year) + '</span><span>·</span>' +
          '<span>' + U.esc(catLabel(b.cat)) + '</span><span>·</span>' +
          '<span>' + U.esc(p.done) + '/' + U.esc(p.chapters) + ' ' + T('library.chapterUnit') + '</span>' +
        '</div>' +
        '<div class="library-progress" role="img" aria-label="' + U.esc(pct + '%') + '">' +
          '<span class="library-progress__bar" style="width:' + pct + '%"></span>' +
        '</div>' +
        '<p class="library-book__summary">' + U.esc(pick(b.summary)) + '</p>' +
        '<p class="library-book__claim">' + U.esc(pick(b.highlight)) + '</p>' +
        '<div class="library-book__tags">' + tagHtml + '</div>' +
        '<h4 class="library-book__toc-title">' + U.esc(T('library.tocTitle')) + '</h4>' +
        (vols.length
          ? '<div class="library-vols">' + vols.map(volumeHtml).join('') + '</div>'
          : '<div class="library-book__pending">' + U.esc(T('library.tocPending')) + '</div>') +
      '</article>';
  }

  function select(id) {
    var b = byId(id);
    if (!b) return false;
    // 别名要归一到真实 id，否则 selectedId 与列表里的 id 对不上
    state.selectedId = b.id;
    renderList();
    return true;
  }

  /* ==================================================================
     加载 / 生命周期
     ================================================================== */
  function fail() {
    var box = document.getElementById('library-list');
    if (box) box.innerHTML = '<div class="works-empty">' + U.esc(T('ui.loadError')) + '</div>';
  }

  function load() {
    var data = global.PIAOSHU_DATA && global.PIAOSHU_DATA.books;
    if (!data) { fail(); return Promise.resolve(); }
    state.data = data;
    // 先落数据再解析 pendingId，否则别名查不到
    var pending = state.pendingId;
    state.pendingId = null;
    var first = data.books[0] && data.books[0].id;
    var initial = (pending && byId(pending) && byId(pending).id) || first;
    state.selectedId = initial || null;
    renderFilters();
    renderList();
    return Promise.resolve();
  }

  /** 深链：/#book/<id> → 打开专栏并选中（数据未就绪时挂起） */
  function openById(id) {
    if (!id) return false;
    if (!state.data) { state.pendingId = id; return true; }
    if (!select(id)) return false;
    if (global.WM) WM.open('library');
    return true;
  }

  function init() {
    load();
    document.addEventListener('langchange', function () {
      if (state.data) { renderFilters(); renderList(); }
    });
  }

  global.BOOKS = { init: init, select: select, openById: openById, reload: load };
})(window);
