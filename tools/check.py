#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""tools/check.py — 零依赖静态站自检

用法：
    python tools/check.py

退出码：全部通过 0，存在 FAIL 1。只读，不改动任何文件。
"""

import glob
import json
import os
import re
import shutil
import subprocess
import sys

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CJK = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]")
SKIP_URL = re.compile(r"^(?:https?:)?//|^#|^data:|^mailto:|^tel:|^javascript:")

results = []  # (status, name, detail)


def record(status, name, detail=""):
    results.append((status, name, detail))


def read(path):
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def rel(path):
    return os.path.relpath(path, ROOT).replace("\\", "/")


def node_bin():
    return shutil.which("node")


# ---------------------------------------------------------------------------
# 1. JS 语法
# ---------------------------------------------------------------------------
def check_js_syntax():
    name = "JS 语法"
    node = node_bin()
    if not node:
        record("SKIP", name, "未找到 node，跳过语法检查")
        return
    files = sorted(glob.glob(os.path.join(ROOT, "js", "*.js"))) + \
        sorted(glob.glob(os.path.join(ROOT, "data", "*.js")))
    if not files:
        record("FAIL", name, "未找到任何 js/data 脚本")
        return
    bad = []
    for f in files:
        p = subprocess.run([node, "--check", f], capture_output=True, text=True,
                           encoding="utf-8", errors="replace")
        if p.returncode != 0:
            msg = (p.stderr or p.stdout).strip().splitlines()
            bad.append("%s: %s" % (rel(f), msg[-1] if msg else "语法错误"))
    if bad:
        record("FAIL", name, "%d/%d 个文件报错 — %s" % (len(bad), len(files), "; ".join(bad[:5])))
    else:
        record("PASS", name, "%d 个文件" % len(files))


# ---------------------------------------------------------------------------
# 2 & 3. i18n
# ---------------------------------------------------------------------------
def parse_dict(src, var):
    """抓 dict.zh / dict.en 块，按行首 "key": 收集键与整段原文。"""
    m = re.search(re.escape(var) + r"\s*=\s*\{", src)
    if not m:
        return None, None
    start = m.end()
    end = src.find("\n  };", start)
    if end < 0:
        end = src.find("};", start)
    if end < 0:
        return None, None
    block = src[start:end]
    entries = {}
    cur = None
    for line in block.splitlines():
        km = re.match(r'\s*"([^"]+)"\s*:', line)
        if km:
            cur = km.group(1)
            entries[cur] = line
        elif cur is not None:
            entries[cur] += "\n" + line
    return entries, block


def check_i18n():
    name = "i18n 对称"
    path = os.path.join(ROOT, "js", "i18n.js")
    if not os.path.exists(path):
        record("FAIL", name, "缺少 js/i18n.js")
        return
    src = read(path)
    zh, _ = parse_dict(src, "dict.zh")
    en, _ = parse_dict(src, "dict.en")
    if zh is None or en is None:
        record("FAIL", name, "无法定位 dict.zh / dict.en 块")
        return
    only_zh = sorted(set(zh) - set(en))
    only_en = sorted(set(en) - set(zh))
    problems = []
    if only_zh:
        problems.append("仅 zh: " + ", ".join(only_zh[:5]))
    if only_en:
        problems.append("仅 en: " + ", ".join(only_en[:5]))

    html = read(os.path.join(ROOT, "index.html"))
    used = set(re.findall(r'data-i18n(?:-html)?="([^"]+)"', html))
    missing = sorted(used - set(zh))
    if missing:
        problems.append("HTML 引用但词典缺失: " + ", ".join(missing[:5]))

    if problems:
        record("FAIL", name, "zh %d / en %d 键 — %s" % (len(zh), len(en), "; ".join(problems)))
    else:
        record("PASS", name, "zh/en 各 %d 键，HTML 引用 %d 键全部命中" % (len(zh), len(used)))


def check_en_no_cjk():
    name = "英文词典无中文"
    src = read(os.path.join(ROOT, "js", "i18n.js"))
    en, _ = parse_dict(src, "dict.en")
    if en is None:
        record("FAIL", name, "无法定位 dict.en")
        return
    hits = [k for k, v in en.items() if CJK.search(v)]
    if hits:
        record("FAIL", name, "%d 个键含中文 — %s" % (len(hits), ", ".join(hits[:5])))
    else:
        record("PASS", name, "%d 个键均为纯英文" % len(en))


# ---------------------------------------------------------------------------
# 4. 断点一致
# ---------------------------------------------------------------------------
def check_breakpoints():
    name = "断点一致"
    css_files = sorted(glob.glob(os.path.join(ROOT, "css", "*.css")))
    if not css_files:
        record("FAIL", name, "未找到 css/*.css")
        return
    values = set()
    drift = set()
    for f in css_files:
        for m in re.finditer(r"@media[^{]*?(?:max|min)-width:\s*(\d+)px", read(f)):
            v = int(m.group(1))
            values.add(v)
            if v in (767, 769):
                drift.add(v)
    utils = read(os.path.join(ROOT, "js", "utils.js"))
    js_bp = {int(x) for x in re.findall(r"max-width:\s*(\d+)px", utils)}

    problems = []
    if 768 not in values:
        problems.append("CSS 未出现 768px")
    if 768 not in js_bp:
        problems.append("js/utils.js 未出现 768")
    if drift:
        problems.append("出现漂移断点 " + ", ".join(str(v) for v in sorted(drift)))
    if problems:
        record("FAIL", name, "; ".join(problems))
    else:
        record("PASS", name, "CSS 断点 %s，JS 断点 %s，无 767/769 漂移"
               % (sorted(values), sorted(js_bp)))


# ---------------------------------------------------------------------------
# 5. 版本号一致
# ---------------------------------------------------------------------------
def check_versions():
    name = "版本号一致"
    html = read(os.path.join(ROOT, "index.html"))
    vers = re.findall(r"\?v=([A-Za-z0-9._-]+)", html)
    if not vers:
        record("SKIP", name, "index.html 未使用 ?v= 版本参数")
        return
    uniq = sorted(set(vers))
    if len(uniq) == 1:
        record("PASS", name, "%d 处均为 v=%s" % (len(vers), uniq[0]))
    else:
        counts = ", ".join("%s×%d" % (v, vers.count(v)) for v in uniq)
        record("FAIL", name, "存在 %d 种版本值 — %s" % (len(uniq), counts))


# ---------------------------------------------------------------------------
# 6. 本地资源存在
# ---------------------------------------------------------------------------
def check_local_assets():
    name = "本地资源存在"
    html = read(os.path.join(ROOT, "index.html"))
    refs = re.findall(r'(?:src|href)="([^"]+)"', html)
    checked, missing = 0, []
    for r in refs:
        if SKIP_URL.match(r):
            continue
        p = r.split("?")[0].split("#")[0]
        if not p:
            continue
        checked += 1
        if not os.path.exists(os.path.join(ROOT, p)):
            missing.append(r)
    if missing:
        record("FAIL", name, "%d 个引用缺失 — %s" % (len(missing), ", ".join(missing[:5])))
    else:
        record("PASS", name, "%d 个本地引用全部存在" % checked)


# ---------------------------------------------------------------------------
# 7. 作品数据完整性
# ---------------------------------------------------------------------------
WORKS_JS = r"""
global.window = {};
require(process.argv[1]);
var d = window.PIAOSHU_DATA.works;
var cats = {};
d.categories.forEach(function (c) { cats[c.id] = true; });
var ids = {}, idxs = {}, errs = [], covers = [];
d.works.forEach(function (w, i) {
  if (ids[w.id]) errs.push("id 重复: " + w.id); ids[w.id] = true;
  if (idxs[w.index]) errs.push("index 重复: " + w.index); idxs[w.index] = true;
  if (!cats[w.cat]) errs.push(w.id + " cat 非法: " + w.cat);
  ["title", "role", "client", "duration", "summary", "highlight"].forEach(function (f) {
    var v = w[f];
    if (!v || typeof v !== "object" || !v.zh || !v.en) errs.push(w.id + " 字段缺失: " + f);
  });
  covers.push(w.cover);
});
console.log(JSON.stringify({ count: d.works.length, errs: errs, covers: covers }));
"""


def check_works_data():
    name = "作品数据完整性"
    node = node_bin()
    if not node:
        record("SKIP", name, "未找到 node，无法载入 data/works.js")
        return
    path = os.path.join(ROOT, "data", "works.js")
    if not os.path.exists(path):
        record("FAIL", name, "缺少 data/works.js")
        return
    p = subprocess.run([node, "-e", WORKS_JS, path], capture_output=True,
                       text=True, encoding="utf-8", errors="replace")
    if p.returncode != 0:
        err = (p.stderr or "").strip().splitlines()
        record("FAIL", name, "载入失败 — " + (err[-1] if err else "未知错误"))
        return
    try:
        data = json.loads(p.stdout.strip().splitlines()[-1])
    except Exception as e:
        record("FAIL", name, "无法解析 node 输出 — %s" % e)
        return

    errs = list(data["errs"])
    missing_cover = [c for c in data["covers"]
                     if c and not os.path.exists(os.path.join(ROOT, c))]
    if missing_cover:
        errs.append("封面缺失: " + ", ".join(missing_cover[:5]))
    if errs:
        record("FAIL", name, "%d 条问题 — %s" % (len(errs), "; ".join(errs[:5])))
    else:
        record("PASS", name, "%d 条作品，id/index 唯一，分类合法，zh/en 齐全，封面存在"
               % data["count"])


# ---------------------------------------------------------------------------
# 8. 字体
# ---------------------------------------------------------------------------
def check_fonts():
    name = "字体文件"
    files = sorted(glob.glob(os.path.join(ROOT, "assets", "fonts", "*.woff2")))
    if not files:
        record("FAIL", name, "assets/fonts 下没有 woff2")
        return
    bad = []
    for f in files:
        with open(f, "rb") as fh:
            if fh.read(4) != b"wOF2":
                bad.append(rel(f))
    if bad:
        record("FAIL", name, "魔数不是 wOF2 — " + ", ".join(bad))
    else:
        record("PASS", name, "%d 个 woff2 均为合法 wOF2" % len(files))


# ---------------------------------------------------------------------------
# 9. 作品专栏目录完整性（data/books.js）
# ---------------------------------------------------------------------------
BOOKS_JS = r"""
global.window = {};
require(process.argv[1]);
var d = window.PIAOSHU_DATA.books;
var cats = {};
d.categories.forEach(function (c) { cats[c.id] = true; });
var ids = {}, idxs = {}, errs = [];
var fields = ["title", "subtitle", "summary", "highlight"];
d.books.forEach(function (b) {
  if (ids[b.id]) errs.push("id 重复: " + b.id); ids[b.id] = true;
  if (idxs[b.index]) errs.push("index 重复: " + b.index); idxs[b.index] = true;
  if (!cats[b.cat]) errs.push(b.id + " cat 非法: " + b.cat);
  if (["done", "writing", "planned"].indexOf(b.status) < 0) errs.push(b.id + " status 非法: " + b.status);
  fields.forEach(function (f) {
    var v = b[f];
    if (!v || typeof v !== "object" || !v.zh || !v.en) errs.push(b.id + " 字段缺失: " + f);
  });
  var p = b.progress || {};
  if (typeof p.chapters !== "number" || typeof p.done !== "number") errs.push(b.id + " progress 非法");
  else if (p.done > p.chapters) errs.push(b.id + " done 超过 chapters");
  if (!Array.isArray(b.toc)) { errs.push(b.id + " toc 不是数组"); return; }
  b.toc.forEach(function (v, vi) {
    if (!v.title || !v.title.zh || !v.title.en) errs.push(b.id + " 第" + (vi + 1) + "卷缺标题");
    if (!Array.isArray(v.chapters)) { errs.push(b.id + " 第" + (vi + 1) + "卷 chapters 非法"); return; }
    v.chapters.forEach(function (c, ci) {
      if (!c.title || !c.title.zh || !c.title.en)
        errs.push(b.id + " 卷" + (vi + 1) + " 章" + (ci + 1) + " 缺标题");
      if (typeof c.done !== "boolean")
        errs.push(b.id + " 卷" + (vi + 1) + " 章" + (ci + 1) + " done 非布尔");
    });
  });
});
console.log(JSON.stringify({ count: d.books.length, vols: d.books.reduce(function (a, b) {
  return a + b.toc.length; }, 0), errs: errs }));
"""


def check_books_data():
    name = "作品专栏目录"
    node = node_bin()
    if not node:
        record("SKIP", name, "未找到 node，无法载入 data/books.js")
        return
    path = os.path.join(ROOT, "data", "books.js")
    if not os.path.exists(path):
        record("FAIL", name, "缺少 data/books.js")
        return
    p = subprocess.run([node, "-e", BOOKS_JS, path], capture_output=True,
                       text=True, encoding="utf-8", errors="replace")
    if p.returncode != 0:
        err = (p.stderr or "").strip().splitlines()
        record("FAIL", name, "载入失败 — " + (err[-1] if err else "未知错误"))
        return
    try:
        data = json.loads(p.stdout.strip().splitlines()[-1])
    except Exception as e:
        record("FAIL", name, "无法解析 node 输出 — %s" % e)
        return
    if data["errs"]:
        record("FAIL", name, "%d 条问题 — %s" % (len(data["errs"]), "; ".join(data["errs"][:5])))
    else:
        record("PASS", name, "%d 部著述 / %d 卷，id/index 唯一，卷章双语齐全"
               % (data["count"], data["vols"]))


# ---------------------------------------------------------------------------
def main():
    checks = [
        check_js_syntax,
        check_i18n,
        check_en_no_cjk,
        check_breakpoints,
        check_versions,
        check_local_assets,
        check_works_data,
        check_books_data,
        check_fonts,
    ]
    for fn in checks:
        try:
            fn()
        except Exception as e:  # 单个检查异常不应中断整体
            record("FAIL", fn.__name__, "检查异常 — %s" % e)

    passed = sum(1 for s, _, _ in results if s == "PASS")
    failed = sum(1 for s, _, _ in results if s == "FAIL")
    skipped = sum(1 for s, _, _ in results if s == "SKIP")

    for status, name, detail in results:
        if detail:
            print("[%s] %s — %s" % (status, name, detail))
        else:
            print("[%s] %s" % (status, name))
    tail = "结果: %d passed, %d failed" % (passed, failed)
    if skipped:
        tail += ", %d skipped" % skipped
    print(tail)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
