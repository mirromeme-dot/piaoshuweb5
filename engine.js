
// ============================================================
// Win98 窗口管理引擎（地基框架）
// 内容模块通过向 WINDOW_REGISTRY 注册条目来接入，不需要改这段代码
// 每个窗口条目规范: { id, titleZh, titleEn, icon, x, y, w, h, bodyHTML_zh, bodyHTML_en, hasMenu, autoOpen }
// 语言切换逻辑（currentLang/getTitle/getBody等）在 index.html 内联脚本中定义
// ============================================================

var zCounter = 10;
var openWindows = {};

function bringToFront(winEl) {
  document.querySelectorAll('.win').forEach(function(w) { w.classList.add('inactive'); });
  winEl.classList.remove('inactive');
  zCounter += 1;
  winEl.style.zIndex = zCounter;
}

function makeDraggable(winEl, handleEl) {
  var offsetX, offsetY, dragging = false;
  handleEl.addEventListener('mousedown', function(e) {
    if (e.target.closest('.btns')) return;
    dragging = true;
    bringToFront(winEl);
    offsetX = e.clientX - winEl.offsetLeft;
    offsetY = e.clientY - winEl.offsetTop;
    e.preventDefault();
  });
  document.addEventListener('mousemove', function(e) {
    if (!dragging) return;
    var nx = e.clientX - offsetX;
    var ny = e.clientY - offsetY;
    nx = Math.max(0, Math.min(nx, window.innerWidth - 100));
    ny = Math.max(0, Math.min(ny, window.innerHeight - 80));
    winEl.style.left = nx + 'px';
    winEl.style.top = ny + 'px';
  });
  document.addEventListener('mouseup', function() { dragging = false; });
}

function resolveTitle(def) {
  if (typeof getTitle === 'function') return getTitle(def);
  return def.titleZh || def.title || def.id;
}
function resolveBody(def) {
  if (typeof getBody === 'function') return getBody(def);
  return def.bodyHTML_zh || def.bodyHTML || '';
}

function createWindow(def) {
  var win = document.createElement('div');
  win.className = 'win';
  win.id = 'win-' + def.id;
  win.style.left = def.x + 'px';
  win.style.top = def.y + 'px';
  win.style.width = def.w + 'px';
  if (def.h) win.style.height = def.h + 'px';
  win.style.zIndex = ++zCounter;

  var menuHTML = '';
  if (def.hasMenu) {
    menuHTML = '<div class="win-menu"><span>文件</span><span>编辑</span><span>格式</span><span>查看</span><span>帮助</span></div>';
  }

  win.innerHTML =
    '<div class="win-title">' +
      '<span class="ttl">' + (def.icon || '') + ' ' + resolveTitle(def) + '</span>' +
      '<span class="btns">' +
        '<span data-act="min">_</span>' +
        '<span data-act="max">[ ]</span>' +
        '<span data-act="close">X</span>' +
      '</span>' +
    '</div>' +
    menuHTML +
    '<div class="win-body">' + resolveBody(def) + '</div>';

  document.getElementById('desktop').appendChild(win);

  var titleBar = win.querySelector('.win-title');
  makeDraggable(win, titleBar);

  win.addEventListener('mousedown', function() { bringToFront(win); });

  win.querySelector('[data-act="close"]').addEventListener('click', function(e) {
    e.stopPropagation();
    closeWindow(def.id);
  });
  win.querySelector('[data-act="min"]').addEventListener('click', function(e) {
    e.stopPropagation();
    win.classList.add('hidden');
    updateTaskbarActive();
  });
  win.querySelector('[data-act="max"]').addEventListener('click', function(e) {
    e.stopPropagation();
    if (win.dataset.maxed === '1') {
      win.style.width = def.w + 'px';
      if (def.h) win.style.height = def.h + 'px';
      win.style.left = def.x + 'px';
      win.style.top = def.y + 'px';
      win.dataset.maxed = '0';
    } else {
      win.style.left = '10px';
      win.style.top = '10px';
      win.style.width = (window.innerWidth - 40) + 'px';
      win.style.height = (window.innerHeight - 80) + 'px';
      win.dataset.maxed = '1';
    }
  });

  openWindows[def.id] = win;
  addTaskbarItem(def.id, resolveTitle(def));
  bringToFront(win);
  return win;
}

function openWindowById(id) {
  if (openWindows[id]) {
    openWindows[id].classList.remove('hidden');
    bringToFront(openWindows[id]);
    updateTaskbarActive();
    return;
  }
  var def = WINDOW_REGISTRY.find(function(w) { return w.id === id; });
  if (def) {
    createWindow(def);
    updateTaskbarActive();
  }
}

function closeWindow(id) {
  if (openWindows[id]) {
    openWindows[id].remove();
    delete openWindows[id];
  }
  removeTaskbarItem(id);
}

function addTaskbarItem(id, title) {
  if (document.getElementById('task-' + id)) return;
  var item = document.createElement('div');
  item.className = 'task-item';
  item.id = 'task-' + id;
  item.textContent = title;
  item.addEventListener('click', function() {
    var win = openWindows[id];
    if (!win) return;
    if (win.classList.contains('hidden')) {
      win.classList.remove('hidden');
      bringToFront(win);
    } else if (parseInt(win.style.zIndex) === zCounter) {
      win.classList.add('hidden');
    } else {
      bringToFront(win);
    }
    updateTaskbarActive();
  });
  document.getElementById('task-items').appendChild(item);
}

function removeTaskbarItem(id) {
  var el = document.getElementById('task-' + id);
  if (el) el.remove();
}

function updateTaskbarActive() {
  document.querySelectorAll('.task-item').forEach(function(t) { t.classList.remove('active'); });
  var topWin = null, topZ = -1;
  Object.keys(openWindows).forEach(function(id) {
    var win = openWindows[id];
    if (!win.classList.contains('hidden') && parseInt(win.style.zIndex) > topZ) {
      topZ = parseInt(win.style.zIndex);
      topWin = id;
    }
  });
  if (topWin) {
    var el = document.getElementById('task-' + topWin);
    if (el) el.classList.add('active');
  }
}

function updateClock() {
  var now = new Date();
  var h = String(now.getHours()).padStart(2, '0');
  var m = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = 'CN [spk] [wifi] ' + h + ':' + m;
}

function initDesktopIcons() {
  document.querySelectorAll('.icon[data-open]').forEach(function(icon) {
    icon.addEventListener('click', function() {
      openWindowById(icon.dataset.open);
    });
  });
}

function toggleStartMenu() {
  var existing = document.getElementById('start-menu');
  if (existing) {
    existing.remove();
    return;
  }
  var menu = document.createElement('div');
  menu.id = 'start-menu';
  menu.className = 'start-menu';
  var items = WINDOW_REGISTRY.map(function(def) {
    return '<div class="start-menu-item" data-open="' + def.id + '">' + (def.icon || '') + ' ' + resolveTitle(def) + '</div>';
  }).join('');
  menu.innerHTML = items;
  document.getElementById('desktop').appendChild(menu);
  menu.querySelectorAll('.start-menu-item').forEach(function(el) {
    el.addEventListener('click', function() {
      openWindowById(el.dataset.open);
      menu.remove();
    });
  });
  document.addEventListener('click', function closeMenuOnce(e) {
    if (!menu.contains(e.target) && e.target.id !== 'start-btn') {
      menu.remove();
      document.removeEventListener('click', closeMenuOnce);
    }
  }, { capture: true });
}

window.addEventListener('DOMContentLoaded', function() {
  initDesktopIcons();
  updateClock();
  setInterval(updateClock, 30000);

  var autoOpen = WINDOW_REGISTRY.filter(function(w) { return w.autoOpen; });
  autoOpen.forEach(function(w) { createWindow(w); });

  document.getElementById('start-btn').addEventListener('click', function(e) {
    e.stopPropagation();
    toggleStartMenu();
  });
});
