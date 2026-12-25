(function () {
  "use strict";

  const app = document.getElementById("app");
  const yearEl = document.getElementById("year");
  const themeToggle = document.getElementById("themeToggle");

  let activeTag = "全部";
  let keyword = "";

  yearEl.textContent = new Date().getFullYear();

  /* ===== 主题 ===== */
  const savedTheme = (function () {
    try { return localStorage.getItem("sb-theme"); } catch (e) { return null; }
  })();
  const initialTheme = savedTheme || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initialTheme);

  themeToggle.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("sb-theme", next); } catch (e) { /* ignore */ }
  });

  /* ===== 工具函数 ===== */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function formatDate(iso) {
    const parts = iso.split("-");
    return parts[0] + " 年 " + Number(parts[1]) + " 月 " + Number(parts[2]) + " 日";
  }

  function shortDate(iso) {
    const parts = iso.split("-");
    return parts[0] + "-" + parts[1] + "-" + parts[2];
  }

  function sortedPosts() {
    return POSTS.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
  }

  function allTags() {
    const set = new Set();
    POSTS.forEach(function (p) { (p.tags || []).forEach(function (t) { set.add(t); }); });
    return ["全部"].concat(Array.from(set));
  }

  function setNav(active) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === active);
    });
  }

  function setTitle(suffix) {
    document.title = suffix ? suffix + " · " + SITE.name : SITE.name + " · 个人博客";
  }

  /* ===== 首页 ===== */
  function renderHome() {
    setNav("home");
    setTitle("");
    const posts = sortedPosts();

    app.innerHTML = `
      <section class="hero">
        <span class="hero-kicker">${escapeHtml(SITE.kicker)}</span>
        <h1>${escapeHtml(SITE.heroTitle)}</h1>
        <p>${escapeHtml(SITE.heroDesc)}</p>
        <div class="hero-stats">
          <span><strong>${posts.length}</strong>篇文章</span>
          <span><strong>${allTags().length - 1}</strong>个标签</span>
          <span><strong>${posts[0] ? posts[0].date.slice(0, 4) : "-"}</strong>开始记录</span>
        </div>
      </section>

      <div class="toolbar">
        <h2 class="section-title">最近文章</h2>
        <label class="search-box">
          <span aria-hidden="true">⌕</span>
          <input id="searchInput" type="search" placeholder="搜索标题、摘要..." value="${escapeHtml(keyword)}" aria-label="搜索文章">
        </label>
      </div>

      <div class="tags" id="tagBar" role="group" aria-label="按标签筛选"></div>
      <div class="post-list" id="postList"></div>
    `;

    const tagBar = document.getElementById("tagBar");
    const postList = document.getElementById("postList");
    const searchInput = document.getElementById("searchInput");

    function drawTags() {
      tagBar.innerHTML = allTags().map(function (tag) {
        return `<button type="button" class="tag-btn ${tag === activeTag ? "active" : ""}" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`;
      }).join("");
      tagBar.querySelectorAll("[data-tag]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTag = btn.getAttribute("data-tag");
          drawTags();
          drawPosts();
        });
      });
    }

    function drawPosts() {
      const kw = keyword.trim().toLowerCase();
      const filtered = sortedPosts().filter(function (p) {
        const tagOk = activeTag === "全部" || (p.tags || []).indexOf(activeTag) !== -1;
        const text = (p.title + " " + p.excerpt + " " + (p.tags || []).join(" ")).toLowerCase();
        return tagOk && (!kw || text.indexOf(kw) !== -1);
      });

      if (!filtered.length) {
        postList.innerHTML = `<div class="empty-state">没有找到匹配的文章，换个关键词或标签试试吧。</div>`;
        return;
      }

      postList.innerHTML = filtered.map(function (p) {
        return `
          <a class="post-card" href="#/post/${encodeURIComponent(p.id)}">
            <div class="post-meta">
              <time datetime="${escapeHtml(p.date)}">${formatDate(p.date)}</time>
              <span class="dot">·</span>
              <span>约 ${escapeHtml(p.readTime || "3 分钟")}</span>
            </div>
            <h2>${escapeHtml(p.title)}</h2>
            <p class="post-excerpt">${escapeHtml(p.excerpt)}</p>
            <div class="post-footer">
              <div class="post-tags">${(p.tags || []).map(function (t) { return `<span class="pill">${escapeHtml(t)}</span>`; }).join("")}</div>
              <span class="read-more">阅读全文</span>
            </div>
          </a>
        `;
      }).join("");
    }

    searchInput.addEventListener("input", function (e) {
      keyword = e.target.value;
      drawPosts();
    });

    drawTags();
    drawPosts();
  }

  /* ===== 文章详情 ===== */
  function renderPost(id) {
    const post = POSTS.find(function (p) { return p.id === id; });
    if (!post) {
      setNav("");
      setTitle("文章不存在");
      app.innerHTML = `
        <a class="back-link" href="#/">← 返回首页</a>
        <div class="empty-state">这篇文章不存在，或者已经被移走了。</div>
      `;
      return;
    }
    setNav("home");
    setTitle(post.title);
    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <article class="article">
        <header class="article-header">
          <div class="post-meta">
            <time datetime="${escapeHtml(post.date)}">${formatDate(post.date)}</time>
            <span class="dot">·</span>
            <span>约 ${escapeHtml(post.readTime || "3 分钟")}</span>
          </div>
          <h1>${escapeHtml(post.title)}</h1>
          <div class="post-tags">${(post.tags || []).map(function (t) { return `<span class="pill">${escapeHtml(t)}</span>`; }).join("")}</div>
        </header>
        <div class="article-body">${post.content}</div>
        <div class="article-end">
          <span>写于 ${formatDate(post.date)}</span>
          <a class="read-more" href="#/">回到文章列表</a>
        </div>
      </article>
    `;
  }

  /* ===== 归档 ===== */
  function renderArchive() {
    setNav("archive");
    setTitle("归档");
    const posts = sortedPosts();
    const groups = {};
    posts.forEach(function (p) {
      const y = p.date.slice(0, 4);
      (groups[y] = groups[y] || []).push(p);
    });
    const years = Object.keys(groups).sort(function (a, b) { return b.localeCompare(a); });

    app.innerHTML = `
      <h1 class="page-title">文章归档</h1>
      <p class="page-subtitle">共 ${posts.length} 篇文章，按时间倒序排列。</p>
      ${years.map(function (y) {
        return `
          <section class="year-group">
            <div class="year-label">${y}</div>
            ${groups[y].map(function (p) {
              return `
                <a class="archive-item" href="#/post/${encodeURIComponent(p.id)}">
                  <span class="archive-date">${shortDate(p.date)}</span>
                  <span class="archive-title">${escapeHtml(p.title)}</span>
                </a>
              `;
            }).join("")}
          </section>
        `;
      }).join("")}
    `;
  }

  /* ===== 关于 ===== */
  function renderAbout() {
    setNav("about");
    setTitle("关于");
    app.innerHTML = `
      <div class="about-card">
        <div class="about-head">
          <div class="avatar" aria-hidden="true">${escapeHtml(SITE.name.slice(0, 1))}</div>
          <div>
            <h1>${escapeHtml(SITE.owner)}</h1>
            <p>${escapeHtml(SITE.role)}</p>
          </div>
        </div>
        <div class="article-body">
          ${SITE.about.map(function (para) { return `<p>${escapeHtml(para)}</p>`; }).join("")}
        </div>
        <div class="links-row">
          ${SITE.links.map(function (l) {
            return `<a class="link-chip" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  /* ===== 路由 ===== */
  function route() {
    const hash = decodeURIComponent(location.hash || "#/");
    if (hash.indexOf("#/post/") === 0) {
      renderPost(hash.slice("#/post/".length));
    } else if (hash === "#/archive") {
      renderArchive();
    } else if (hash === "#/about") {
      renderAbout();
    } else {
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", route);
  route();
})();
