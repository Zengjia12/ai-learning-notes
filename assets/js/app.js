/* ============================================================
   AI 应用学习笔记 — 交互逻辑
   数据来源：window.NOTES_DATA（由 build.mjs 生成）
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.NOTES_DATA || { chapters: [], generatedAt: '' };
  var CHAPTERS = DATA.chapters;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var docEl = $('#doc');
  var contentEl = $('#content');
  var tocEl = $('#toc');
  var pagerEl = $('#pager');
  var sidebar = $('#sidebar');
  var scrim = $('#scrim');
  var progressBar = $('#progressBar');
  var toTop = $('#toTop');
  var toastEl = $('#toast');

  var STORE_KEY = 'ai-notes-progress';
  var THEME_KEY = 'ai-notes-theme';
  var LAST_KEY = 'ai-notes-last';

  var readSet = loadRead();
  var currentKey = null;

  /* ---------------- 工具 ---------------- */

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function loadRead() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) { return new Set(); }
  }

  function saveRead() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(readSet))); } catch (e) {}
  }

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 1800);
  }

  /* ---------------- 代码高亮 ---------------- */

  var HASH_COMMENT_LANGS = /^(bash|sh|shell|zsh|powershell|ps1|cmd|console|toml|yaml|yml|ini|conf|)$/i;

  function highlightCode(code, lang) {
    var allowHash = HASH_COMMENT_LANGS.test(lang || '');
    var out = '';
    var buf = '';
    var i = 0;

    function flush() {
      if (buf) { out += escapeHtml(buf); buf = ''; }
    }

    while (i < code.length) {
      var c = code[i];

      if (c === '"' || c === "'") {
        flush();
        var j = i + 1;
        while (j < code.length && code[j] !== c) {
          if (code[j] === '\\' && c === '"') j++;
          j++;
        }
        var str = code.slice(i, Math.min(j + 1, code.length));
        out += '<span class="tok-string">' + escapeHtml(str) + '</span>';
        i = j + 1;
        continue;
      }

      if (allowHash && c === '#' && (i === 0 || /\s/.test(code[i - 1]))) {
        flush();
        var end = code.indexOf('\n', i);
        if (end === -1) end = code.length;
        out += '<span class="tok-comment">' + escapeHtml(code.slice(i, end)) + '</span>';
        i = end;
        continue;
      }

      buf += c;
      i++;
    }
    flush();
    return out;
  }

  function enhanceCodeBlocks(root) {
    $$('.code-block', root).forEach(function (block) {
      var code = $('code', block);
      if (!code || code.dataset.enhanced) return;
      var lang = block.getAttribute('data-lang') || '';
      code.innerHTML = highlightCode(code.textContent, lang);
      code.dataset.enhanced = '1';

      var btn = $('.copy-btn', block);
      if (btn) {
        btn.addEventListener('click', function () {
          var text = code.textContent;
          copyText(text).then(function () {
            btn.textContent = '已复制';
            btn.classList.add('is-done');
            setTimeout(function () {
              btn.textContent = '复制';
              btn.classList.remove('is-done');
            }, 1600);
          }).catch(function () { toast('复制失败，请手动选择'); });
        });
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy') ? resolve() : reject();
      } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  /* ---------------- 目录 ---------------- */

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function renderToc() {
    var html = '';
    CHAPTERS.forEach(function (ch, idx) {
      html += '<a class="toc__item" href="#/' + ch.key + '" data-key="' + ch.key + '">' +
        '<span class="toc__num">' + pad(idx + 1) + '</span>' +
        '<span class="toc__label">' + escapeHtml(ch.shortTitle) + '</span>' +
        '<span class="toc__dot"></span>' +
        '</a>';

      if (ch.headings && ch.headings.length) {
        html += '<div class="toc__subs">';
        ch.headings.forEach(function (h) {
          html += '<a class="toc__sub" href="#/' + ch.key + '" data-target="' + h.id + '">' + escapeHtml(h.text) + '</a>';
        });
        html += '</div>';
      }
    });
    tocEl.innerHTML = html;
    $('#chapterCount').textContent = CHAPTERS.length + ' 节';
    updateReadMarks();
  }

  function updateReadMarks() {
    $$('.toc__item', tocEl).forEach(function (el) {
      el.classList.toggle('is-read', readSet.has(el.dataset.key));
    });
  }

  function setActiveToc(key) {
    $$('.toc__item', tocEl).forEach(function (el) {
      el.classList.toggle('is-active', el.dataset.key === key);
    });
    var active = $('.toc__item.is-active', tocEl);
    if (active && active.scrollIntoView) {
      var box = sidebar.getBoundingClientRect();
      var rect = active.getBoundingClientRect();
      if (rect.top < box.top + 8 || rect.bottom > box.bottom - 8) {
        active.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function updateReadProgress() {
    var total = CHAPTERS.length || 1;
    var done = readSet.size;
    $('#progressText').textContent = done + ' / ' + total;
    $('#progressFill').style.width = Math.min(100, (done / total) * 100) + '%';
  }

  /* ---------------- 视图：首页 ---------------- */

  function renderHome() {
    currentKey = null;
    setActiveToc(null);

    var totalMin = CHAPTERS.reduce(function (n, c) { return n + c.minutes; }, 0);
    var codeCount = (DATA.chapters.reduce(function (n, c) {
      return n + (c.html.match(/class="code-block"/g) || []).length;
    }, 0));

    var lastKey = null;
    try { lastKey = localStorage.getItem(LAST_KEY); } catch (e) {}
    var last = CHAPTERS.filter(function (c) { return c.key === lastKey; })[0] || CHAPTERS[0];

    var cards = CHAPTERS.map(function (ch, idx) {
      return '<a class="card' + (readSet.has(ch.key) ? ' is-read' : '') + '" href="#/' + ch.key + '">' +
        '<div class="card__top"><span class="card__num">CH ' + pad(idx + 1) + '</span></div>' +
        '<h3 class="card__title">' + escapeHtml(ch.shortTitle) + '</h3>' +
        '<p class="card__desc">' + escapeHtml(ch.excerpt) + '</p>' +
        '<div class="card__meta">' + ch.minutes + ' 分钟阅读</div>' +
        '</a>';
    }).join('');

    docEl.innerHTML =
      '<div class="home">' +
        '<span class="home__eyebrow">Learning Notes</span>' +
        '<h1>用 AI 把想法<br><span>变成一个上线的项目</span></h1>' +
        '<p class="home__lead">这是一份完整的实操记录：从把 DeepSeek 配进 Codex，到在本地写出第一个页面，' +
        '再到交作业、推上 GitHub、生成公网链接。每一步都写清了命令、易错点和排查方法。</p>' +
        '<div class="home__actions">' +
          '<a class="btn btn--primary" href="#/' + last.key + '">' +
            (readSet.size ? '继续阅读：' + escapeHtml(last.shortTitle) : '从头开始阅读') +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
          '</a>' +
          '<button class="btn btn--ghost" id="homeSearch" type="button">搜索关键词</button>' +
        '</div>' +
        '<div class="home__stats">' +
          '<div class="stat"><div class="stat__num">' + CHAPTERS.length + '</div><div class="stat__label">章节</div></div>' +
          '<div class="stat"><div class="stat__num">' + totalMin + '</div><div class="stat__label">分钟总时长</div></div>' +
          '<div class="stat"><div class="stat__num">' + codeCount + '</div><div class="stat__label">可复制代码片段</div></div>' +
          '<div class="stat"><div class="stat__num">' + readSet.size + '</div><div class="stat__label">已读章节</div></div>' +
        '</div>' +
        '<div class="home__section-title"><h2>全部章节</h2><span>按学习顺序排列</span></div>' +
        '<div class="cards">' + cards + '</div>' +
        '<div class="home__note"><strong>关于这份笔记：</strong>内容来自实际动手过程，命令和配置均经过验证。' +
        '遇到报错时，先看「常见问题」一节，再回对应章节核对配置。' +
        '笔记源文件为 Markdown，改完执行 <code>node build.mjs</code> 重新生成页面。</div>' +
      '</div>';

    pagerEl.innerHTML = '';
    $('#homeSearch').addEventListener('click', openSearch);

    contentEl.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'AI 应用学习笔记';
    progressBar.style.width = '0%';
    toTop.classList.remove('is-visible');
  }

  /* ---------------- 视图：章节 ---------------- */

  function findIndexByKey(key) {
    for (var i = 0; i < CHAPTERS.length; i++) {
      if (CHAPTERS[i].key === key) return i;
    }
    return -1;
  }

  function renderChapter(key) {
    var idx = findIndexByKey(key);
    if (idx === -1) { renderHome(); return; }

    var ch = CHAPTERS[idx];
    currentKey = key;
    setActiveToc(key);

    docEl.innerHTML = ch.html;
    enhanceCodeBlocks(docEl);

    // 翻页
    var prev = CHAPTERS[idx - 1];
    var next = CHAPTERS[idx + 1];
    var pagerHtml = '';
    if (prev) {
      pagerHtml += '<a class="pager__link pager__link--prev" href="#/' + prev.key + '">' +
        '<span class="pager__dir">上一节</span><span class="pager__title">' + escapeHtml(prev.shortTitle) + '</span></a>';
    }
    if (next) {
      pagerHtml += '<a class="pager__link pager__link--next" href="#/' + next.key + '">' +
        '<span class="pager__dir">下一节</span><span class="pager__title">' + escapeHtml(next.shortTitle) + '</span></a>';
    }
    if (!pagerHtml) {
      pagerHtml = '<a class="pager__link pager__link--next" href="#/">' +
        '<span class="pager__dir">已完成</span><span class="pager__title">返回目录</span></a>';
    }
    pagerEl.innerHTML = pagerHtml;

    document.title = ch.shortTitle + ' · AI 应用学习笔记';

    window.scrollTo({ top: 0, behavior: 'auto' });
    toTop.classList.remove('is-visible');
    progressBar.style.width = '0%';

    // 标记已读
    if (!readSet.has(key)) {
      readSet.add(key);
      saveRead();
      updateReadMarks();
      updateReadProgress();
    }
    try { localStorage.setItem(LAST_KEY, key); } catch (e) {}

    if (window.innerWidth <= 900) closeSidebar();

    setTimeout(updateScrollSpy, 60);
  }

  /* ---------------- 滚动相关 ---------------- */

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var pct = height > 0 ? (scrollTop / height) * 100 : 0;
      progressBar.style.width = Math.min(100, Math.max(0, pct)) + '%';

      toTop.classList.toggle('is-visible', scrollTop > 500);
      updateScrollSpy();
      ticking = false;
    });
  }

  function updateScrollSpy() {
    if (!currentKey) return;
    var h2s = $$('.doc h2', docEl);
    if (!h2s.length) return;

    var line = (window.pageYOffset || 0) + 120;
    var activeId = null;
    for (var i = 0; i < h2s.length; i++) {
      if (h2s[i].offsetTop + docEl.offsetTop <= line) activeId = h2s[i].id;
      else break;
    }

    $$('.toc__sub', tocEl).forEach(function (el) {
      el.classList.toggle('is-visible', el.dataset.target === activeId);
    });
  }

  /* ---------------- 路由 ---------------- */

  function route() {
    var hash = location.hash.replace(/^#\/?/, '').trim();
    if (!hash) { renderHome(); return; }
    renderChapter(decodeURIComponent(hash));
  }

  /* ---------------- 搜索 ---------------- */

  var searchModal = $('#searchModal');
  var searchInput = $('#searchInput');
  var searchResults = $('#searchResults');
  var searchIndex = [];
  var cursor = 0;

  function buildIndex() {
    CHAPTERS.forEach(function (ch, idx) {
      var plain = ch.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      searchIndex.push({
        key: ch.key,
        num: pad(idx + 1),
        title: ch.shortTitle,
        sub: ch.excerpt,
        body: plain.toLowerCase()
      });
      (ch.headings || []).forEach(function (h) {
        searchIndex.push({
          key: ch.key,
          anchor: h.id,
          num: pad(idx + 1),
          title: h.text,
          sub: ch.shortTitle + ' · 小节',
          body: h.text.toLowerCase()
        });
      });
    });
  }

  function renderSearch(query) {
    var q = query.trim().toLowerCase();
    var list = q
      ? searchIndex.filter(function (it) {
          return it.title.toLowerCase().indexOf(q) > -1 || it.body.indexOf(q) > -1;
        }).slice(0, 24)
      : searchIndex.filter(function (it) { return !it.anchor; });

    if (!list.length) {
      searchResults.innerHTML = '<div class="search-empty">没有找到「' + escapeHtml(query) + '」相关内容</div>';
      cursor = 0;
      return;
    }

    cursor = Math.min(cursor, list.length - 1);
    if (cursor < 0) cursor = 0;

    searchResults.innerHTML = list.map(function (it, i) {
      var title = escapeHtml(it.title);
      if (q) {
        title = title.replace(new RegExp('(' + escapeRegExp(escapeHtml(q)) + ')', 'gi'), '<mark>$1</mark>');
      }
      return '<a class="search-item' + (i === cursor ? ' is-cursor' : '') + '" href="#/' + it.key + '" data-anchor="' + (it.anchor || '') + '">' +
        '<span class="search-item__num">' + it.num + '</span>' +
        '<span class="search-item__main">' +
          '<span class="search-item__title">' + title + '</span>' +
          '<span class="search-item__sub">' + escapeHtml(it.sub || '') + '</span>' +
        '</span>' +
        '</a>';
    }).join('');

    $$('.search-item', searchResults).forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        var anchor = el.dataset.anchor;
        location.hash = '#/' + el.getAttribute('href').slice(2);
        closeSearch();
        if (anchor) {
          setTimeout(function () {
            var t = document.getElementById(anchor);
            if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }
      });
    });
  }

  function openSearch() {
    searchModal.hidden = false;
    cursor = 0;
    searchInput.value = '';
    renderSearch('');
    setTimeout(function () { searchInput.focus(); }, 30);
  }

  function closeSearch() {
    searchModal.hidden = true;
    searchInput.blur();
  }

  /* ---------------- 侧边栏 ---------------- */

  function openSidebar() {
    sidebar.classList.add('is-open');
    scrim.classList.add('is-visible');
  }
  function closeSidebar() {
    sidebar.classList.remove('is-open');
    scrim.classList.remove('is-visible');
  }

  /* ---------------- 主题 ---------------- */

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (!saved) {
      saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(saved);
  }

  /* ---------------- 事件绑定 ---------------- */

  function bindEvents() {
    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeSidebar();
    });

    $('#themeBtn').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    $('#menuBtn').addEventListener('click', function () {
      sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar();
    });
    scrim.addEventListener('click', closeSidebar);

    $('#searchBtn').addEventListener('click', openSearch);

    searchModal.addEventListener('click', function (e) {
      if (e.target.dataset.close) closeSearch();
    });

    searchInput.addEventListener('input', function () {
      cursor = 0;
      renderSearch(searchInput.value);
    });

    searchInput.addEventListener('keydown', function (e) {
      var items = $$('.search-item', searchResults);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cursor = Math.min(cursor + 1, items.length - 1);
        renderSearch(searchInput.value);
        var cur = $('.search-item.is-cursor', searchResults);
        if (cur) cur.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cursor = Math.max(cursor - 1, 0);
        renderSearch(searchInput.value);
        var cur2 = $('.search-item.is-cursor', searchResults);
        if (cur2) cur2.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        var active = $('.search-item.is-cursor', searchResults);
        if (active) active.click();
      }
    });

    document.addEventListener('keydown', function (e) {
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      var typing = /^(INPUT|TEXTAREA)$/.test(tag);

      if (e.key === 'Escape' && !searchModal.hidden) { closeSearch(); return; }
      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchModal.hidden ? openSearch() : closeSearch();
      }
    });

    // 子标题点击：平滑滚动
    tocEl.addEventListener('click', function (e) {
      var sub = e.target.closest('.toc__sub');
      if (!sub) return;
      e.preventDefault();
      var target = document.getElementById(sub.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#/' + sub.getAttribute('href').slice(2));
      }
      if (window.innerWidth <= 900) closeSidebar();
    });

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------- 启动 ---------------- */

  initTheme();
  buildIndex();
  renderToc();
  updateReadProgress();
  bindEvents();
  route();
  $('#updatedAt').textContent = DATA.generatedAt || '';

  if (!CHAPTERS.length) {
    docEl.innerHTML = '<p style="padding:80px 0;text-align:center;color:#888">' +
      '未找到内容数据，请先运行 <code>node build.mjs</code></p>';
  }
})();
