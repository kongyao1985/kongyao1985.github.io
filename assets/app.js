(function () {
  "use strict";

  const app = document.getElementById("app");
  const yearEl = document.getElementById("year");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  let classicFilter = "all";
  let brandFilter = "all";
  let essayKeyword = "";

  const LINE_SHORT = { ski: "SKI 滑雪服", moto: "MOTO 机车服", f1: "F1 赛车服" };

  yearEl.textContent = new Date().getFullYear();

  /* ===== 主题与移动导航 ===== */
  const savedTheme = (function () {
    try { return localStorage.getItem("apex-theme"); } catch (e) { return null; }
  })();
  const initialTheme = savedTheme || "dark";
  document.documentElement.setAttribute("data-theme", initialTheme);

  themeToggle.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("apex-theme", next); } catch (e) { /* ignore */ }
  });

  menuToggle.addEventListener("click", function () {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  mainNav.addEventListener("click", function () {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });

  /* ===== 工具 ===== */
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tagsHtml(tags, accent) {
    return '<div class="tag-row">' + (tags || []).map(function (t) {
      return '<span class="tag' + (accent ? ' tag-accent' : '') + '">' + esc(t) + '</span>';
    }).join("") + '</div>';
  }

  function setNav(active) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === active);
    });
  }

  function setTitle(suffix) {
    document.title = suffix ? suffix + " · APEX ARCHIVE 机车服文化志" : "APEX ARCHIVE · 机车服文化志";
  }

  function sectionHead(title, en, link) {
    return '<div class="section-head"><div><h2 class="section-title">' + esc(title) + '</h2>' +
      '<span class="section-en">' + esc(en) + '</span></div>' +
      (link ? '<a class="section-link" href="' + esc(link.href) + '">' + esc(link.text) + '</a>' : '') + '</div>';
  }

  function categoryCard(c) {
    return '<a class="category-card" href="#/category/' + esc(c.id) + '">' +
      '<div class="category-thumb"><img src="' + esc(c.image) + '" alt="' + esc(c.title) + '" loading="lazy"><span class="category-code">' + esc(c.code) + '</span></div>' +
      '<div class="category-body"><span class="category-en">' + esc(c.en) + '</span>' +
      '<h3>' + esc(c.title) + '</h3><p>' + esc(c.summary) + '</p>' +
      tagsHtml(c.tags) + '<span class="category-cta">进入谱系</span></div></a>';
  }

  function lineBadges(lines, clickable) {
    const tag = clickable ? "a" : "span";
    return '<div class="line-badges">' + (lines || []).map(function (l) {
      return '<' + tag + ' class="line-badge line-' + esc(l) + '"' +
        (clickable ? ' href="#/brands/' + esc(l) + '" title="查看该谱系厂牌"' : '') + '>' +
        esc(LINE_SHORT[l] || l) + '</' + tag + '>';
    }).join("") + '</div>';
  }

  function brandMark(b) {
    if (!b.icon) return '<span class="brand-mark">' + esc(b.mark) + '</span>';
    const credit = (typeof PHOTO_CREDITS !== "undefined" && PHOTO_CREDITS[b.icon]) || {};
    const title = b.iconTitle || credit.caption || (b.name + ' 90 年代经典服装');
    return '<span class="brand-mark has-image" title="' + esc(title) + '">' +
      '<img src="' + esc(b.icon) + '" alt="' + esc(title) + '" loading="lazy"></span>';
  }

  function brandCard(b) {
    const siteLabel = b.websiteLabel || "官方网站";
    const site = b.website
      ? '<a class="brand-site-link" href="' + esc(b.website) + '" target="_blank" rel="noopener noreferrer" title="' + esc(siteLabel + '：' + b.website) + '">官网 ↗ <span>' + esc(siteLabel) + '</span></a>'
      : '';
    return '<article class="brand-card" style="--brand-color:' + esc(b.color) + '">' +
      '<a class="brand-card-main" href="#/brand/' + esc(b.id) + '">' +
      '<div class="brand-top">' + brandMark(b) + '<div>' +
      '<div class="brand-name">' + esc(b.name) + '</div><div class="brand-cn">' + esc(b.cn) + '</div></div></div>' +
      '<p>' + esc(b.summary) + '</p>' +
      lineBadges(b.lines, false) +
      '<div class="brand-foot"><span>' + esc(b.country) + ' · ' + esc(b.founded) + '</span><em>查看档案 →</em></div></a>' + site + '</article>';
  }

  function classicItem(item) {
    const story = (typeof CLASSIC_STORIES !== "undefined" && CLASSIC_STORIES[item.year + "|" + item.name]) || null;
    const images = (story && story.images) || item.images || [];
    const photoNote = (story && story.photoNote) || item.photoNote || "";
    const gallery = images.length
      ? '<div class="classic-gallery' + (images.length === 1 ? ' single' : '') + '">' + images.map(function (src, index) {
          const c = (typeof PHOTO_CREDITS !== "undefined" && PHOTO_CREDITS[src]) || {};
          const caption = c.caption || (item.name + ' 参考影像 ' + (index + 1));
          const credit = [c.author, c.license].filter(Boolean).join(' · ');
          const titleHtml = c.page
            ? '<a href="' + esc(c.page) + '" target="_blank" rel="noopener noreferrer" title="查看原始文件与授权说明">' + esc(caption) + '</a>'
            : esc(caption);
          return '<figure class="classic-photo">' +
            '<a class="classic-photo-link" href="' + esc(src) + '" target="_blank" rel="noopener noreferrer" title="点击查看大图">' +
            '<img src="' + esc(src) + '" alt="' + esc(caption) + '" loading="lazy"></a>' +
            '<figcaption>' + titleHtml + (credit ? '<span class="photo-credit">' + esc(credit) + ' · 网页压缩版</span>' : '') + '</figcaption>' +
            '</figure>';
        }).join('') + '</div>'
      : '';
    const note = photoNote
      ? '<p class="classic-photo-note">' + esc(photoNote) + '</p>'
      : '';
    let storyHtml = '';
    if (story && story.paragraphs && story.paragraphs.length) {
      const charCount = story.paragraphs.join('').replace(/\s/g, '').length;
      const sources = (story.sources || []).map(function (source) {
        return '<li><a href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(source.label) + '</a></li>';
      }).join('');
      storyHtml = '<details class="classic-story">' +
        '<summary><span>阅读完整故事</span><small>' + charCount + ' 字 · 史料与来源</small></summary>' +
        '<div class="classic-story-body">' + story.paragraphs.map(function (p) {
          return '<p>' + esc(p) + '</p>';
        }).join('') +
        (sources ? '<div class="classic-story-sources"><h4>史料来源</h4><ul>' + sources + '</ul></div>' : '') +
        '</div></details>';
    }
    return '<article class="classic-item"><div class="classic-year">' + esc(item.year) + '</div>' +
      '<div class="classic-info"><h3>' + esc(item.name) + '</h3><p>' + esc(item.desc) + '</p></div>' +
      '<div class="classic-meta">' + tagsHtml([item.brand, item.tag], true) + '</div>' +
      gallery + note + storyHtml + '</article>';
  }

  function essayCard(e) {
    return '<a class="essay-card" href="#/essay/' + esc(e.id) + '">' +
      '<div class="essay-meta"><span>' + esc(e.date) + '</span><span>· ' + esc(e.readTime) + '</span></div>' +
      '<h3>' + esc(e.title) + '</h3><p>' + esc(e.excerpt) + '</p>' + tagsHtml(e.tags) + '</a>';
  }

  function timelineHtml(items) {
    return '<div class="timeline">' + items.map(function (t) {
      return '<div class="timeline-item"><div class="timeline-year">' + esc(t.year) + '</div>' +
        '<h3 class="timeline-title">' + esc(t.title) + '</h3>' +
        '<p class="timeline-desc">' + esc(t.desc) + '</p></div>';
    }).join("") + '</div>';
  }

  /* ===== 首页 ===== */
  function renderHome() {
    setNav("home");
    setTitle("");
    app.innerHTML = `
      <section class="hero">
        <img class="hero-bg" src="assets/img/hero-suit-culture.jpg" alt="复古竞速雪服与皮革机车服陈列">
        <div class="hero-stripe"></div>
        <div class="hero-inner">
          <span class="hero-kicker">${esc(SITE.kicker)}</span>
          <h1>${esc(SITE.heroTitle)}</h1>
          <p>${esc(SITE.heroDesc)}</p>
          <div class="hero-actions">
            <a class="btn" href="#/category/f1">探索三大谱系</a>
            <a class="btn btn-outline" href="#/brands">浏览品牌档案</a>
          </div>
          <div class="hero-stats">
            <span><strong>3</strong>条装备谱系</span>
            <span><strong>${BRANDS.length}</strong>个核心厂牌</span>
            <span><strong>${CLASSICS.length}</strong>件经典款式</span>
            <span><strong>120</strong>年速度文化</span>
          </div>
        </div>
      </section>

      <section class="section">
        ${sectionHead("三大装备谱系", " THREE LINEAGES · F1 / MOTO / SKI", { href: "#/category/f1", text: "全部谱系 →" })}
        <div class="category-grid">${CATEGORIES.map(categoryCard).join("")}</div>
      </section>

      <section class="section">
        ${sectionHead("核心厂牌档案", "MANUFACTURERS & HERITAGE · SKI / MOTO / F1", { href: "#/brands", text: "按谱系浏览全部 →" })}
        <div class="brand-grid">${BRANDS.map(brandCard).join("")}</div>
      </section>

      <section class="section">
        ${sectionHead("经典款式选录", "ICONIC RACEWEAR ARCHIVE", { href: "#/classics", text: "完整款式表 →" })}
        <div class="classic-list">${CLASSICS.slice(0, 5).map(classicItem).join("")}</div>
      </section>

      <section class="section">
        ${sectionHead("文化史速览", "A CENTURY OF SPEED WEAR", { href: "#/history", text: "完整时间线 →" })}
        <div class="panel">${timelineHtml(TIMELINE.slice(0, 5))}</div>
      </section>

      <section class="section">
        ${sectionHead("文化专栏", "ESSAYS ON RACEWEAR CULTURE", { href: "#/essays", text: "全部文章 →" })}
        <div class="essay-list">${ESSAYS.slice(0, 2).map(essayCard).join("")}</div>
      </section>
    `;
  }

  /* ===== 装备谱系详情 ===== */
  function renderCategory(id) {
    const c = CATEGORIES.find(function (x) { return x.id === id; }) || CATEGORIES[0];
    setNav("category");
    setTitle(c.title);
    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <div class="category-switch">
        ${CATEGORIES.map(function (x) {
          return '<a class="switch-btn' + (x.id === c.id ? ' active' : '') + '" href="#/category/' + esc(x.id) + '">' + esc(x.code + ' · ' + x.title) + '</a>';
        }).join("")}
      </div>
      <div class="panel">
        <div class="panel-header">
          <span class="panel-kicker">${esc(c.code)} / ${esc(c.en)}</span>
          <h1>${esc(c.title)}</h1>
          <p>${esc(c.subtitle)}</p>
          <div style="margin-top:14px">${tagsHtml(c.tags, true)}</div>
        </div>
        <figure class="hero-figure"><img src="${esc(c.image)}" alt="${esc(c.title)}"></figure>
        <div class="prose">
          <p><strong>${esc(c.summary)}</strong></p>
          <h2>核心规格与设计要点</h2>
          <dl class="spec-table">${c.specs.map(function (s) {
            return '<div class="spec-row"><dt>' + esc(s.k) + '</dt><dd>' + esc(s.v) + '</dd></div>';
          }).join("")}</dl>
          ${c.sections.map(function (s) { return '<h2>' + esc(s.h) + '</h2><p>' + esc(s.p) + '</p>'; }).join("")}
          <h2>关键坐标</h2>
          <ul>${c.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join("")}</ul>
        </div>
      </div>
      <section class="section">
        ${sectionHead("相关经典款式", "RELATED ICONS")}
        <div class="classic-list">${CLASSICS.filter(function (i) { return i.cat === c.id; }).map(classicItem).join("")}</div>
      </section>
    `;
  }

  /* ===== 品牌列表（按滑雪服 / 机车服 / F1 赛车服划分） ===== */
  function renderBrands(filter) {
    brandFilter = filter || "all";
    setNav("brands");
    setTitle("品牌档案");
    const allBrands = BRANDS.concat(MORE_BRANDS);
    const tabs = [{ id: "all", title: "全部谱系" }].concat(BRAND_LINES.map(function (l) {
      return { id: l.id, title: l.title };
    }));
    const groups = BRAND_LINES.filter(function (l) {
      return brandFilter === "all" || brandFilter === l.id;
    }).map(function (l) {
      const core = BRANDS.filter(function (b) { return (b.lines || []).indexOf(l.id) !== -1; });
      const more = MORE_BRANDS.filter(function (b) { return (b.lines || []).indexOf(l.id) !== -1; });
      return '<section class="brand-group" id="brand-group-' + esc(l.id) + '">' +
        '<div class="brand-group-head"><div><h2>' + esc(l.title) + '</h2>' +
        '<span class="section-en">' + esc(l.en) + '</span></div>' +
        '<span class="brand-group-count">核心 ' + core.length + ' · 延伸 ' + more.length + '</span></div>' +
        '<p class="brand-group-desc">' + esc(l.desc) + '</p>' +
        (core.length ? '<div class="brand-subhead">CORE ARCHIVES · 核心档案</div><div class="brand-grid">' + core.map(brandCard).join("") + '</div>' : '') +
        (more.length ? '<div class="brand-subhead">EXTENDED ROSTER · 延伸谱系</div><div class="more-brand-grid">' + more.map(function (b) {
          const site = b.website
            ? '<a class="mb-site" href="' + esc(b.website) + '" target="_blank" rel="noopener noreferrer">' + esc(b.websiteLabel || "官方网站") + ' ↗</a>'
            : '<span class="mb-site muted">' + esc(b.websiteLabel || "无独立官网") + '</span>';
          const official = b.officialNote
            ? '<div class="mb-official"><b>官网补充</b>' + esc(b.officialNote) + '</div>'
            : '';
          return '<article class="more-brand-card"><div class="mb-head"><h3>' + esc(b.name) + '</h3>' +
            lineBadges(b.lines, false) + '</div>' +
            '<div class="mb-meta">' + esc(b.country) + ' · ' + esc(b.year) + '</div><p>' + esc(b.note) + '</p>' +
            official + '<div class="mb-site-row">' + site + '</div></article>';
        }).join("") + '</div>' : '') +
        '</section>';
    }).join("");

    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <div class="panel">
        <div class="panel-header">
          <span class="panel-kicker">MANUFACTURERS · ${BRANDS.length} CORE + ${MORE_BRANDS.length} EXTENDED</span>
          <h1>厂牌档案</h1>
          <p>按<strong>滑雪服</strong>、<strong>机车服</strong>、<strong>F1 赛车服</strong>三大谱系划分，共收录 ${allBrands.length} 家核心与延伸厂牌；HONDA、Alpinestars 等跨线厂牌会同时出现在对应谱系中。每家均附官方网站入口，并在档案中依据官网自述补充品牌理念与年表。</p>
        </div>
        <div class="notice"><strong>名称小注：</strong>常见名录里写作「WGsport」的，通常是日本 Goldwin 旗下的 <strong>GW SPORT</strong>（现 GOLDWIN MOTORCYCLE）；而「ascia」在本站按品类语境对应为 <strong>ASICS 亚瑟士</strong>。<strong>Marlboro Yamaha</strong> 则作为赛事赞助文化档案收录，用于解读 1980–90 年代红白涂装与机车服贴片美学，不代表任何产品推广。两处品牌名称与相关文化背景均已在档案中说明。</div>
        <div class="category-switch" id="brandLineSwitch">
          ${tabs.map(function (t) {
            const n = t.id === "all" ? allBrands.length : allBrands.filter(function (b) {
              return (b.lines || []).indexOf(t.id) !== -1;
            }).length;
            return '<button type="button" class="switch-btn' + (brandFilter === t.id ? ' active' : '') +
              '" data-brand-line="' + esc(t.id) + '">' + esc(t.title) + ' <span class="switch-count">' + n + '</span></button>';
          }).join("")}
        </div>
        <div class="brand-groups">${groups}</div>
      </div>
    `;
    app.querySelectorAll("[data-brand-line]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const f = btn.getAttribute("data-brand-line");
        location.hash = f === "all" ? "#/brands" : "#/brands/" + f;
      });
    });
  }

  /* ===== 品牌详情 ===== */
  function renderBrand(id) {
    const b = BRANDS.find(function (x) { return x.id === id; }) || BRANDS[0];
    setNav("brands");
    setTitle(b.name + " " + b.cn);
    const related = CLASSICS.filter(function (i) { return i.brand.toLowerCase().indexOf(b.name.toLowerCase()) !== -1; });
    app.innerHTML = `
      <a class="back-link" href="#/brands">← 返回品牌档案</a>
      <div class="panel" style="--brand-color:${esc(b.color)}">
        <div class="panel-header">
          <div class="brand-hero">
            ${brandMark(b)}
            <div><h1>${esc(b.name)}</h1><div class="brand-cn">${esc(b.cn)}</div></div>
          </div>
          <p class="tagline">${esc(b.tagline)}</p>
          <div class="brand-facts">
            <span class="fact-chip"><b>国家</b>${esc(b.country)}</span>
            <span class="fact-chip"><b>创立</b>${esc(b.founded)}</span>
            <span class="fact-chip"><b>领域</b>${esc(b.field)}</span>
            <span class="fact-chip"><b>谱系</b>${(b.lines || []).map(function (l) {
              return '<a href="#/brands/' + esc(l) + '">' + esc(LINE_SHORT[l] || l) + '</a>';
            }).join(" / ")}</span>
            <span class="fact-chip"><b>官网</b>${b.website
              ? '<a href="' + esc(b.website) + '" target="_blank" rel="noopener noreferrer">' + esc(b.websiteLabel || b.website) + ' ↗</a>'
              : esc(b.websiteLabel || "无独立官网")}</span>
          </div>
        </div>
        <div class="prose">
          <p><strong>${esc(b.summary)}</strong></p>
          <h2>品牌故事</h2>
          ${b.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("")}
        </div>
        ${b.officialNote ? '<div class="official-block">' +
          '<div class="official-head"><span>OFFICIAL BRAND NOTE · 官网品牌档案</span>' +
          (b.officialSource ? '<a href="' + esc(b.officialSource) + '" target="_blank" rel="noopener noreferrer">查看官网原文 ↗</a>' : '') + '</div>' +
          '<p>' + esc(b.officialNote) + '</p>' +
          ((b.officialLinks && b.officialLinks.length) ? '<div class="official-links">' + b.officialLinks.map(function (lk) {
            return '<a href="' + esc(lk.url) + '" target="_blank" rel="noopener noreferrer">' + esc(lk.label) + ' ↗</a>';
          }).join("") + '</div>' : '') + '</div>' : ''}
        <div class="two-col">
          <div>
            <h2 class="subhead">关键年表</h2>
            <div class="milestone-list">${b.milestones.map(function (m) {
              return '<div class="milestone"><b>' + esc(m.y) + '</b><span>' + esc(m.t) + '</span></div>';
            }).join("")}</div>
          </div>
          <div>
            <h2 class="subhead">代表产品与符号</h2>
            <div class="signature-list">${b.signature.map(function (s) { return '<span class="tag tag-accent">' + esc(s) + '</span>'; }).join("")}</div>
          </div>
        </div>
        ${related.length ? '<div class="brand-related">' +
          '<h2 class="subhead">入选经典档案</h2>' +
          '<div class="classic-list classic-list--compact">' + related.map(classicItem).join("") + '</div>' +
          '</div>' : ''}
      </div>
    `;
  }

  /* ===== 经典款式 ===== */
  function renderClassics() {
    setNav("classics");
    setTitle("经典款式");
    const cats = [{ id: "all", title: "全部" }].concat(CATEGORIES.map(function (c) { return { id: c.id, title: c.title }; }));
    const list = classicFilter === "all" ? CLASSICS : CLASSICS.filter(function (i) { return i.cat === classicFilter; });
    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <div class="panel">
        <div class="panel-header">
          <span class="panel-kicker">ICONIC SUITS · 1950s — 2020s</span>
          <h1>经典赛车服与机车服</h1>
          <p>每一件代表性装备背后，都对应着一次材料、法规或审美上的转折。仅收录与条目年代、人物或款式直接对应的真实影像，逐张标注来源与授权；暂无可考据影像的条目留空。</p>
        </div>
        <div class="category-switch">
          ${cats.map(function (c) {
            return '<button type="button" class="switch-btn' + (classicFilter === c.id ? ' active' : '') + '" data-filter="' + esc(c.id) + '">' + esc(c.title) + '</button>';
          }).join("")}
        </div>
        <div class="classic-list">${list.map(classicItem).join("") || '<div class="empty-state">该分类暂无条目</div>'}</div>
      </div>
    `;
    app.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () { classicFilter = btn.getAttribute("data-filter"); renderClassics(); });
    });
  }

  /* ===== 文化史 ===== */
  function renderHistory() {
    setNav("history");
    setTitle("文化史");
    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <div class="panel">
        <div class="panel-header">
          <span class="panel-kicker">CHRONICLE · 1907 — 2020s</span>
          <h1>速度装备文化史</h1>
          <p>皮革、尼龙、芳纶与气囊：一条由事故、规则与风格共同写就的百年时间线。</p>
        </div>
        ${timelineHtml(TIMELINE)}
      </div>
      <section class="section">
        ${sectionHead("延伸阅读", "FURTHER READING")}
        <div class="essay-list">${ESSAYS.slice(0, 2).map(essayCard).join("")}</div>
      </section>
    `;
  }

  /* ===== 专栏列表 ===== */
  function renderEssays() {
    setNav("essays");
    setTitle("文化专栏");
    const kw = essayKeyword.trim().toLowerCase();
    const list = ESSAYS.filter(function (e) {
      return !kw || (e.title + " " + e.excerpt + " " + e.tags.join(" ")).toLowerCase().indexOf(kw) !== -1;
    });
    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <div class="section-head">
        <div><h1 class="section-title">文化专栏</h1><span class="section-en">ESSAYS ON RACEWEAR CULTURE</span></div>
        <label class="search-box"><span aria-hidden="true">⌕</span>
          <input id="essaySearch" type="search" placeholder="搜索文章或标签" value="${esc(essayKeyword)}" aria-label="搜索专栏文章"></label>
      </div>
      <div class="essay-list">${list.map(essayCard).join("") || '<div class="empty-state">没有找到相关文章</div>'}</div>
    `;
    const input = document.getElementById("essaySearch");
    input.addEventListener("input", function (e) {
      essayKeyword = e.target.value;
      const pos = e.target.selectionStart;
      renderEssays();
      const next = document.getElementById("essaySearch");
      if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (err) { /* ignore */ } }
    });
  }

  /* ===== 专栏详情 ===== */
  function renderEssay(id) {
    const e = ESSAYS.find(function (x) { return x.id === id; }) || ESSAYS[0];
    setNav("essays");
    setTitle(e.title);
    app.innerHTML = `
      <a class="back-link" href="#/essays">← 返回专栏</a>
      <article class="panel">
        <header class="panel-header">
          <div class="essay-meta"><span>${esc(e.date)}</span><span>· 约 ${esc(e.readTime)}</span></div>
          <h1>${esc(e.title)}</h1>
          <p>${esc(e.subtitle)}</p>
          <div style="margin-top:14px">${tagsHtml(e.tags, true)}</div>
        </header>
        <div class="prose">${e.content}</div>
        <div class="article-end" style="margin-top:36px;padding-top:20px;border-top:1px solid var(--border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13px;color:var(--text-muted)">
          <span>APEX ARCHIVE · 机车服文化志</span><a class="section-link" href="#/essays">返回文章列表 →</a>
        </div>
      </article>
    `;
  }

  /* ===== 关于 ===== */
  function renderAbout() {
    setNav("about");
    setTitle("关于本站");
    app.innerHTML = `
      <a class="back-link" href="#/">← 返回首页</a>
      <div class="panel">
        <div class="panel-header">
          <span class="panel-kicker">ABOUT APEX ARCHIVE</span>
          <h1>${esc(SITE.owner)}</h1>
          <p>${esc(SITE.role)}</p>
        </div>
        <div class="prose">
          ${SITE.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("")}
          <h2>命名与考据说明</h2>
          <ul>
            <li><strong>WGsport / GW SPORT</strong>：日本 Goldwin 自 1983 年经营的摩托车装备线，2023 年秋冬起整合为 GOLDWIN MOTORCYCLE。本站统一以 GW SPORT 称呼。</li>
            <li><strong>ascia / ASICS</strong>：公开资料中未见名为 ascia 的赛车或滑雪服厂商，结合品类与拼写，本站的对应档案为 ASICS（亚瑟士）。如你指的是另一品牌，欢迎告知名称与背景，我会补入。</li>
            <li><strong>FI / F1</strong>：本站按 F1（Formula 1，一级方程式）理解「FI 赛车服设计的滑雪服」，专题聚焦 F1 赛车服剪裁、色块与贴片语言对竞速雪服的影响。</li>
          </ul>
          <h2>资料来源</h2>
          <p>品牌年表与技术规格整理自各品牌官方历史页、FIA / FIM 赛事规则及公开行业资料；文化叙述为编辑性综述，具体型号与年份以品牌官方档案为准。</p>
        </div>
        <div class="links-row" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">
          ${SITE.links.map(function (l) {
            return '<a class="btn btn-outline" style="color:var(--text);background:var(--bg-soft);border-color:var(--border)" href="' + esc(l.href) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' ↗</a>';
          }).join("")}
        </div>
      </div>
    `;
  }

  /* ===== 路由 ===== */
  function route() {
    const hash = decodeURIComponent(location.hash || "#/");
    if (hash.indexOf("#/category/") === 0) renderCategory(hash.slice("#/category/".length));
    else if (hash === "#/brands") renderBrands("all");
    else if (hash.indexOf("#/brands/") === 0) renderBrands(hash.slice("#/brands/".length));
    else if (hash.indexOf("#/brand/") === 0) renderBrand(hash.slice("#/brand/".length));
    else if (hash === "#/classics") renderClassics();
    else if (hash === "#/history") renderHistory();
    else if (hash === "#/essays") renderEssays();
    else if (hash.indexOf("#/essay/") === 0) renderEssay(hash.slice("#/essay/".length));
    else if (hash === "#/about") renderAbout();
    else renderHome();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", route);
  route();
})();
