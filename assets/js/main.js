/* ==========================================================================
   Progressive Enhancement — Xiefan Guo Academic Homepage
   - Earlier News Toggle
   - Shared research and writing filters
   - Survey Reading Progress Hairline & Scroll-Spy TOC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNewsToggle();
  initCollectionFilters();
  initSurveyReader();
});

/* 1. Earlier News Toggle */
function initNewsToggle() {
  const toggleBtn = document.querySelector("[data-news-toggle]");
  if (!toggleBtn) return;

  const archived = document.querySelectorAll(".news-item[data-archive]");
  if (archived.length === 0) {
    toggleBtn.hidden = true;
    return;
  }

  let expanded = false;
  toggleBtn.addEventListener("click", () => {
    expanded = !expanded;
    archived.forEach((item) => item.classList.toggle("is-hidden", !expanded));
    toggleBtn.setAttribute("aria-expanded", String(expanded));
    toggleBtn.textContent = expanded ? "Fewer news" : "Earlier news";
  });
}

/* 2. Keep the selected category when switching between gallery and list. */
function initCollectionFilters() {
  const section = document.querySelector(".papers-list-band");
  const filters = section?.querySelector(".filters");
  if (!filters) return;

  const buttons = [...filters.querySelectorAll("[data-paper-filter]")];
  const items = section.querySelectorAll(".paper-item");
  const years = section.querySelectorAll("[data-year-band]");
  const status = section.querySelector('[role="status"]');
  const switchView = document.querySelector(".view-switch");

  function applyFilter(key) {
    const active = buttons.find(b => b.dataset.paperFilter === key) || buttons[0];
    const filter = active.dataset.paperFilter;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button === active)));

    let count = 0;
    items.forEach(item => {
      const matches = filter === "all" || item.dataset.tags.split(/\s+/).includes(filter);
      item.classList.toggle("is-hidden", !matches);
      if (matches) count++;
    });
    years.forEach(year => {
      year.hidden = !year.querySelector(".paper-item:not(.is-hidden)");
    });
    status.textContent = count === 1 ? "1 entry shown" : count + " entries shown";
    switchView.hash = filter === "all" ? "" : filter;
  }

  function loadFilter() {
    const key = location.hash.slice(1);
    // Bookmarks from when Blog was part of Research.
    if (section.id === "publications" && ["blog", "note", "survey"].includes(key)) {
      const page = document.body.classList.contains("list-page") ? "blog-list.html" : "blog.html";
      location.replace(key === "blog" ? page : page + "#" + key);
      return;
    }
    applyFilter(key);
  }

  loadFilter();
  filters.hidden = false;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-paper-filter]");
    if (!button) return;
    applyFilter(button.dataset.paperFilter);
    const url = new URL(location.href);
    url.hash = switchView.hash;
    history.replaceState(null, "", url);
    if (section.getBoundingClientRect().top < 0) {
      section.scrollIntoView({ block: "start", behavior: "instant" });
    }
  });

  // Keep the category in the URL when jumping to the top or skipping navigation.
  document.querySelectorAll('a[href="#top"], a[href="#main-content"]').forEach(link => {
    link.addEventListener("click", event => {
      if (!switchView.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    });
  });

  window.addEventListener("hashchange", loadFilter);
}

/* 3. Long-Form Survey Reading Progress & TOC Scroll-Spy */
function initSurveyReader() {
  const bar = document.querySelector(".reading-progress");
  const links = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));

  /* Reveal the TOC scrollbar only while the TOC is being scrolled */
  const tocCol = document.querySelector(".survey-toc-col");
  if (tocCol) {
    let tocScrollTimer;
    tocCol.addEventListener("scroll", () => {
      tocCol.classList.add("is-scrolling");
      clearTimeout(tocScrollTimer);
      tocScrollTimer = setTimeout(() => tocCol.classList.remove("is-scrolling"), 700);
    }, { passive: true });
  }

  if (bar) {
    const updateBar = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / total) * 100)) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();
  }

  /* Auto-open collapsed <details> when jumping to a reference/table anchor */
  const revealHashTarget = () => {
    let id = "";
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch (_) {
      return;
    }
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    let parent = target.parentElement;
    let revealed = false;
    while (parent) {
      if (parent.tagName === "DETAILS" && !parent.open) {
        parent.open = true;
        revealed = true;
      }
      parent = parent.parentElement;
    }
    if (revealed) {
      requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
    }
  };
  window.addEventListener("hashchange", revealHashTarget);
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href^='#']");
    if (anchor && anchor.hash && anchor.hash === window.location.hash) {
      requestAnimationFrame(revealHashTarget);
    }
  });
  revealHashTarget();

  if (links.length === 0) return;

  // Preserve the original inline markup and line breaks on small screens.
  const desktop = window.matchMedia("(min-width: 861px)");
  const labels = links.map(link => Array.from(link.childNodes));
  function layoutContents() {
    links.forEach((link, index) => {
      const [first, ...rest] = labels[index];
      const prefix = first?.nodeValue?.match(/^((?:\d+|[A-Z])\.\d*|Appendix [A-Z]\.)(\s+)/);
      if (!prefix) return;
      if (!desktop.matches) {
        link.replaceChildren(first, ...rest);
        return;
      }

      const number = document.createElement("span");
      number.className = "toc-number";
      number.textContent = prefix[1];
      if (prefix[1].startsWith("Appendix")) number.classList.add("toc-appendix");

      const title = document.createElement("span");
      title.className = "toc-text";
      title.append(first.data.slice(prefix[0].length), ...rest);
      link.replaceChildren(number, prefix[2], title);
    });
  }
  if (desktop.matches) layoutContents();
  desktop.addEventListener("change", layoutContents);

  const targets = links
    .map((link) => {
      const el = document.getElementById(link.getAttribute("href").slice(1));
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  if (targets.length === 0 || !("IntersectionObserver" in window)) return;

  const markActive = (id) => {
    targets.forEach(({ link, el }) => link.classList.toggle("is-active", el.id === id));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        markActive(visible[0].target.id);
      }
    },
    { rootMargin: "-10% 0px -70% 0px", threshold: 0 }
  );

  targets.forEach(({ el }) => observer.observe(el));
  markActive(targets[0].el.id);
}
