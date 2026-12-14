const NOTES = window.NOTES || [];
const LEARNING_RECORDS = window.LEARNING_RECORDS || [];
const SITE_CONFIG = window.SITE_CONFIG || { ownerName: "学习者", siteName: "拾章" };
const STORAGE_KEYS = {
  theme: "shizhang-theme",
  customNotes: "shizhang-custom-notes",
  completed: "shizhang-completed-notes",
};

const categoryColors = {
  人工智能: "coral",
  编程实践: "green",
  发布部署: "blue",
  技能创作: "gold",
};

const iconPaths = {
  arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>',
  book: '<path d="M6 3h9l3 3v15H6V3Z"/><path d="M15 3v4h4M9 11h6M9 15h6"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
};

let activeCategory = "全部";
let activeView = "home";
let noteSearchTerm = "";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function getCustomNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.customNotes) || "[]");
  } catch {
    return [];
  }
}

function getCompletedNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.completed) || "[]");
  } catch {
    return [];
  }
}

function allNotes() {
  return [...getCustomNotes(), ...NOTES];
}

function savedTheme() {
  return localStorage.getItem(STORAGE_KEYS.theme) || "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  $("#theme-toggle").setAttribute(
    "aria-label",
    theme === "dark" ? "切换浅色模式" : "切换深色模式"
  );
}

function updateDateContext() {
  const now = new Date();
  const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const hour = now.getHours();
  const greeting = hour < 6 ? "夜深了" : hour < 12 ? "上午好" : hour < 18 ? "下午好" : "晚上好";
  $("#today-label").textContent = `${weekdays[now.getDay()]} · ${now.getMonth() + 1} 月 ${now.getDate()} 日`;
  $(".welcome-row h1").innerHTML = `${greeting}，<span>${escapeHtml(SITE_CONFIG.ownerName)}</span>`;
  $(".profile-copy strong").textContent = SITE_CONFIG.ownerName;
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return `${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

function relativeDate(dateString) {
  const target = new Date(`${dateString}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today - target) / 86400000);
  if (days <= 0) return "今天";
  if (days === 1) return "昨天";
  if (days < 7) return `${days} 天前`;
  return formatDate(dateString);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function noteCard(note) {
  const isComplete =
    note.progress === 100 || getCompletedNotes().includes(note.id);
  return `
    <article class="note-card" data-note-open="${escapeHtml(note.id)}" tabindex="0" role="link" aria-label="阅读：${escapeHtml(note.title)}">
      <div class="note-card-top">
        <span class="note-symbol ${escapeHtml(note.accent)}">${escapeHtml(note.icon)}</span>
        <span class="note-category">${escapeHtml(note.category)}</span>
        <span class="note-status ${isComplete ? "complete" : ""}">${isComplete ? "已掌握" : `${note.progress}%`}</span>
      </div>
      <h3>${escapeHtml(note.title)}</h3>
      <p>${escapeHtml(note.summary)}</p>
      <div class="note-card-tags">
        ${note.tags.slice(0, 3).map((tag) => `<span>#${escapeHtml(tag)}</span>`).join("")}
      </div>
      <div class="note-card-footer">
        <span>${relativeDate(note.updated)}</span>
        <span>${note.readTime} 分钟阅读</span>
      </div>
      <span class="card-arrow" aria-hidden="true">↗</span>
    </article>
  `;
}

function lessonPreviewCard(record) {
  return `
    <article class="learning-card lesson-preview" data-records-open="${record.lesson}" tabindex="0" role="link" aria-label="查看第 ${record.lesson} 课学习记录">
      <div class="lesson-card-head">
        <span class="lesson-number">第 0${record.lesson} 课</span>
        <span class="lesson-status">${escapeHtml(record.status)}</span>
      </div>
      <div class="lesson-symbol ${escapeHtml(record.color)}">${escapeHtml(record.icon)}</div>
      <span class="note-category">${escapeHtml(record.course)}</span>
      <h3>${escapeHtml(record.title)}</h3>
      <p class="lesson-summary">${escapeHtml(record.summary)}</p>
      <div class="lesson-points">
        ${record.points.slice(0, 2).map((point) => `<span>${escapeHtml(point)}</span>`).join("")}
      </div>
      <div class="lesson-card-footer">
        <span>学习记录 ${String(record.lesson).padStart(2, "0")} / ${String(LEARNING_RECORDS.length).padStart(2, "0")}</span>
        <span>查看详情 →</span>
      </div>
    </article>
  `;
}

function lessonRecord(record) {
  return `
    <article class="lesson-record" id="lesson-record-${record.lesson}">
      <div class="record-rail">
        <span>LESSON</span>
        <strong>${String(record.lesson).padStart(2, "0")}</strong>
        <i></i>
      </div>
      <div class="record-panel">
        <div class="record-top">
          <div class="record-icon ${escapeHtml(record.color)}">${escapeHtml(record.icon)}</div>
          <div class="record-title">
            <span>第 ${record.lesson} 课 · ${escapeHtml(record.course)}</span>
            <h2>${escapeHtml(record.title)}</h2>
          </div>
          <span class="record-status">${escapeHtml(record.status)}</span>
        </div>
        <p class="record-summary">${escapeHtml(record.summary)}</p>
        <div class="record-content-grid">
          <div class="record-knowledge">
            <span class="record-label">核心知识点</span>
            <div class="record-points">
              ${record.points.map((point) => `<span>${escapeHtml(point)}</span>`).join("")}
            </div>
          </div>
          <div class="record-gain">
            <span class="record-label">本节收获</span>
            <p>${escapeHtml(record.gain)}</p>
          </div>
        </div>
        <div class="record-actions">
          <button type="button" class="record-note-button" data-note-open="${escapeHtml(record.noteId || "")}">
            阅读本节课程笔记
            <span>→</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderLearningRecords() {
  const preview = $("#learning-grid");
  if (preview) {
    preview.innerHTML = LEARNING_RECORDS.map(lessonPreviewCard).join("");
  }

  const fullList = $("#lesson-record-list");
  if (fullList) {
    fullList.innerHTML = LEARNING_RECORDS.map(lessonRecord).join("");
  }
}

function renderHome() {
  const notes = allNotes();
  const recentNotes = [...notes]
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .slice(0, 4);

  renderLearningRecords();

  $("#recent-list").innerHTML = recentNotes
    .map(
      (note, index) => `
        <button class="recent-item" type="button" data-note-open="${escapeHtml(note.id)}">
          <span class="recent-number">0${index + 1}</span>
          <span class="recent-copy">
            <strong>${escapeHtml(note.title)}</strong>
            <small>${escapeHtml(note.category)} · ${note.readTime} 分钟阅读</small>
          </span>
          <span class="recent-date">${formatDate(note.updated)}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths.arrow}</svg>
        </button>
      `
    )
    .join("");

  $("#stat-notes").textContent = notes.length;
  $("#nav-note-count").textContent = notes.length;
}

function renderLibrary() {
  const categories = ["全部", ...new Set(allNotes().map((note) => note.category))];
  $("#category-filters").innerHTML = categories
    .map(
      (category) =>
        `<button type="button" class="filter-tab ${activeCategory === category ? "active" : ""}" data-category="${escapeHtml(category)}" role="tab" aria-selected="${activeCategory === category}">${escapeHtml(category)}</button>`
    )
    .join("");

  let notes = allNotes().filter((note) => {
    const categoryMatch = activeCategory === "全部" || note.category === activeCategory;
    const query = noteSearchTerm.toLowerCase();
    const text = `${note.title} ${note.summary} ${note.tags.join(" ")}`.toLowerCase();
    return categoryMatch && text.includes(query);
  });

  const sort = $("#note-sort").value;
  notes.sort((a, b) => {
    if (sort === "title") return a.title.localeCompare(b.title, "zh-CN");
    if (sort === "oldest") return a.date.localeCompare(b.date);
    return b.updated.localeCompare(a.updated);
  });

  $("#library-count").textContent = `共 ${notes.length} 篇课程笔记`;
  $("#notes-grid").innerHTML = notes.map(noteCard).join("");
  $("#notes-empty").hidden = notes.length > 0;
}

function renderTags() {
  const tagMap = new Map();
  allNotes().forEach((note) => {
    note.tags.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });
  const sortedTags = [...tagMap.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  $("#tag-cloud").innerHTML = sortedTags
    .map(
      ([tag, count], index) => `
        <button class="tag-chip tag-size-${Math.min(4, Math.max(1, count + 1))}" type="button" data-tag="${escapeHtml(tag)}">
          <span>#</span>${escapeHtml(tag)}<small>${String(count).padStart(2, "0")}</small>
        </button>
      `
    )
    .join("");
}

function renderNote(noteId) {
  const note = allNotes().find((item) => item.id === noteId);
  if (!note) {
    location.hash = "#notes";
    return;
  }
  document.title = `${note.title} · 拾章`;
  const headings = [];
  const body = note.body.replace(
    /<h2 id="([^"]+)">([^<]+)<\/h2>/g,
    (_, id, title) => {
      headings.push({ id, title });
      return `<h2 id="${id}">${title}</h2>`;
    }
  );

  const related = allNotes()
    .filter(
      (candidate) =>
        candidate.id !== note.id &&
        candidate.tags.some((tag) => note.tags.includes(tag))
    )
    .slice(0, 2);

  const isComplete =
    note.progress === 100 || getCompletedNotes().includes(note.id);
  $("#article-content").innerHTML = `
    <header class="article-header">
      <span class="article-category ${escapeHtml(note.accent)}">${escapeHtml(note.category)}</span>
      <h1 id="article-title">${escapeHtml(note.title)}</h1>
      <p class="article-summary">${escapeHtml(note.summary)}</p>
      <div class="article-meta">
        <span>${formatDate(note.updated)} 更新</span>
        <span>${note.readTime} 分钟阅读</span>
        <span>${note.tags.map((tag) => `#${escapeHtml(tag)}`).join("  ")}</span>
      </div>
    </header>
    <div class="article-body">${body}</div>
  `;

  $("#article-toc").innerHTML = headings
    .map(
      (heading, index) =>
        `<a href="#note/${encodeURIComponent(note.id)}" data-scroll-to="${escapeHtml(heading.id)}"><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(heading.title)}</a>`
    )
    .join("");

  $("#article-related").innerHTML = related.length
    ? related
        .map(
          (item) => `
            <button type="button" data-note-open="${escapeHtml(item.id)}">
              <span>${escapeHtml(item.category)}</span>
              <strong>${escapeHtml(item.title)}</strong>
            </button>
          `
        )
        .join("")
    : '<p class="aside-empty">还没有相关笔记，继续探索吧。</p>';

  const button = $("#complete-note");
  button.classList.toggle("is-complete", isComplete);
  button.querySelector("span").textContent = isComplete ? "已掌握这篇笔记" : "标记为已掌握";
}

function setView(nextView, noteId) {
  activeView = nextView;
  $$(".view").forEach((view) => view.classList.remove("active"));
  const target = $(`#view-${nextView}`);
  if (target) target.classList.add("active");
  $$(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.nav === (nextView === "note" ? "notes" : nextView));
  });
  document.body.classList.remove("nav-open");
  closeModal("search-modal");

  if (nextView === "notes") {
    renderLibrary();
    document.title = "全部笔记 · 拾章";
  } else if (nextView === "records") {
    renderLearningRecords();
    document.title = "人工智能应用课 · 拾章";
    if (noteId) {
      window.setTimeout(() => {
        document.getElementById(`lesson-record-${noteId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
    }
  } else if (nextView === "tags") {
    renderTags();
    document.title = "知识标签 · 拾章";
  } else if (nextView === "paths") {
    document.title = "学习路径 · 拾章";
  } else if (nextView === "note") {
    renderNote(noteId);
  } else {
    renderHome();
    document.title = "拾章 · 我的学习笔记";
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function route() {
  const hash = decodeURIComponent(location.hash.replace(/^#/, "")) || "home";
  const [view, ...rest] = hash.split("/");
  const validViews = ["home", "records", "notes", "paths", "tags", "note"];
  if (!validViews.includes(view)) {
    location.hash = "#home";
    return;
  }
  setView(view, rest.join("/"));
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const focusTarget = modal.querySelector("input, textarea, button");
  window.setTimeout(() => focusTarget?.focus(), 80);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!$(".modal-backdrop.open")) {
    document.body.classList.remove("modal-open");
  }
}

function openSearch() {
  openModal("search-modal");
  $("#global-search-input").value = "";
  $("#global-search-results").innerHTML = '<p class="command-hint">输入关键词开始搜索</p>';
  window.setTimeout(() => $("#global-search-input").focus(), 100);
}

function searchNotes(query) {
  const normalized = query.trim().toLowerCase();
  const results = allNotes()
    .filter((note) => {
      const haystack = `${note.title} ${note.summary} ${note.category} ${note.tags.join(" ")}`.toLowerCase();
      return normalized && haystack.includes(normalized);
    })
    .slice(0, 6);

  $("#global-search-results").innerHTML = results.length
    ? results
        .map(
          (note) => `
            <button class="command-result" type="button" data-note-open="${escapeHtml(note.id)}">
              <span class="result-icon ${escapeHtml(note.accent)}">${escapeHtml(note.icon)}</span>
              <span class="result-copy"><strong>${escapeHtml(note.title)}</strong><small>${escapeHtml(note.category)} · ${note.tags.map((tag) => `#${escapeHtml(tag)}`).join(" ")}</small></span>
              <span class="result-arrow">↵</span>
            </button>
          `
        )
        .join("")
    : `<div class="command-empty"><span>没有找到「${escapeHtml(query)}」</span><small>换一个关键词试试</small></div>`;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function saveNewNote(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const title = data.get("title").trim();
  const bodyText = data.get("body").trim();
  const category = data.get("category");
  const tags = data
    .get("tags")
    .split(/[,，]/)
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 5);
  const paragraphs = bodyText
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`)
    .join("");

  const note = {
    id: `custom-${Date.now()}`,
    title,
    summary: data.get("summary").trim() || bodyText.slice(0, 90),
    category,
    tags: tags.length ? tags : [category],
    date: "2026-12-07",
    updated: "2026-12-07",
    readTime: Math.max(1, Math.ceil(bodyText.length / 350)),
    progress: 10,
    body: `<p class="lead">${escapeHtml(bodyText.slice(0, 80))}${bodyText.length > 80 ? "…" : ""}</p><h2 id="my-note">我的记录</h2>${paragraphs}`,
    icon: "✎",
    accent: categoryColors[category] || "green",
  };

  localStorage.setItem(STORAGE_KEYS.customNotes, JSON.stringify([note, ...getCustomNotes()]));
  event.currentTarget.reset();
  closeModal("editor-modal");
  renderHome();
  showToast("笔记已保存到当前浏览器");
  location.hash = `#note/${note.id}`;
}

function handleDocumentClick(event) {
  const recordTrigger = event.target.closest("[data-records-open]");
  if (recordTrigger) {
    location.hash = `#records/${recordTrigger.dataset.recordsOpen}`;
    return;
  }

  const noteTrigger = event.target.closest("[data-note-open]");
  if (noteTrigger) {
    location.hash = `#note/${noteTrigger.dataset.noteOpen}`;
    return;
  }

  const categoryTrigger = event.target.closest("[data-category]");
  if (categoryTrigger) {
    activeCategory = categoryTrigger.dataset.category;
    renderLibrary();
    return;
  }

  const tagTrigger = event.target.closest("[data-tag]");
  if (tagTrigger) {
    activeCategory = "全部";
    noteSearchTerm = tagTrigger.dataset.tag;
    $("#library-search").value = tagTrigger.dataset.tag;
    location.hash = "#notes";
    renderLibrary();
    return;
  }

  const scrollTrigger = event.target.closest("[data-scroll-to]");
  if (scrollTrigger) {
    event.preventDefault();
    document.getElementById(scrollTrigger.dataset.scrollTo)?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  if (event.target.closest('[data-action="new-note"]')) {
    openModal("editor-modal");
    return;
  }

  const closeTrigger = event.target.closest("[data-close-modal]");
  if (closeTrigger) {
    closeModal(closeTrigger.dataset.closeModal);
  }
}

function bindEvents() {
  window.addEventListener("hashchange", route);
  document.addEventListener("click", handleDocumentClick);
  $("#search-trigger").addEventListener("click", openSearch);
  $("#new-note-button").addEventListener("click", () => openModal("editor-modal"));
  $("#theme-toggle").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
  $("#menu-button").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#mobile-overlay").addEventListener("click", () => document.body.classList.remove("nav-open"));
  $("#note-form").addEventListener("submit", saveNewNote);

  $("#library-search").addEventListener("input", (event) => {
    noteSearchTerm = event.target.value.trim();
    renderLibrary();
  });
  $("#note-sort").addEventListener("change", renderLibrary);
  $("#global-search-input").addEventListener("input", (event) => searchNotes(event.target.value));

  $$(".modal-backdrop").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  $("#complete-note").addEventListener("click", () => {
    const noteId = decodeURIComponent(location.hash.split("/").slice(1).join("/"));
    const completed = new Set(getCompletedNotes());
    if (completed.has(noteId)) completed.delete(noteId);
    else completed.add(noteId);
    localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify([...completed]));
    renderNote(noteId);
    showToast(completed.has(noteId) ? "已加入掌握清单" : "已取消掌握标记");
  });

  $("#copy-link-button").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      showToast("链接已复制");
    } catch {
      showToast("复制失败，请从地址栏复制");
    }
  });

  document.addEventListener("keydown", (event) => {
    const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    } else if (event.key === "Escape") {
      $$(".modal-backdrop.open").forEach((modal) => closeModal(modal.id));
      document.body.classList.remove("nav-open");
    } else if (!isTyping && event.key.toLowerCase() === "n") {
      event.preventDefault();
      openModal("editor-modal");
    } else if (
      event.key === "Enter" &&
      (document.activeElement?.classList.contains("note-card") ||
        document.activeElement?.classList.contains("lesson-preview"))
    ) {
      document.activeElement.click();
    }
  });
}

function initialize() {
  applyTheme(savedTheme());
  updateDateContext();
  bindEvents();
  renderHome();
  route();
}

initialize();
