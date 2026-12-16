/* Shared site logic. Reads SITE and SERIES from comics.js. You normally won't need to edit this. */
(function () {
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const NEW_DAYS = 14;

  /* ---------- storage (reading progress, theme) ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const readSet = (slug) => new Set(store.get("read:" + slug, []));
  const markRead = (slug, n) => { const s = readSet(slug); s.add(n); store.set("read:" + slug, [...s]); };

  /* ---------- theme ---------- */
  const applyTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    document.querySelectorAll(".theme-toggle").forEach((b) => b.setAttribute("aria-checked", t === "dark"));
  };
  applyTheme(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  window.toggleTheme = () => {
    const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(t); store.set("theme", t);
  };

  /* ---------- helpers ---------- */
  const findSeries = (slug) => SERIES.find((s) => s.slug === slug);
  const epImages = (s, n) => {
    const ep = s.episodes[n - 1];
    if (ep.images) return ep.images;
    const ext = ep.ext || "jpg";
    return Array.from({ length: ep.pages || 0 }, (_, i) => `comics/${s.slug}/ep${n}/${i + 1}.${ext}`);
  };
  const fmtDate = (d) =>
    d ? new Date(d + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "";
  const isNew = (d) => d && (Date.now() - new Date(d + "T00:00:00")) / 864e5 <= NEW_DAYS;
  const latestDate = (s) => s.episodes.reduce((m, e) => (e.date > m ? e.date : m), "");
  const setAccent = (c) => c && document.documentElement.style.setProperty("--accent", c);
  const seriesUrl = (s) => `series.html?s=${encodeURIComponent(s.slug)}`;
  const readUrl = (s, n) => `read.html?s=${encodeURIComponent(s.slug)}&e=${n}`;

  function header(extra = "") {
    return `<header class="site-header"><div class="header-inner">
      <a class="logo" href="index.html"><img src="assets/favicon.svg" alt="" width="28" height="28">${esc(SITE.name)}</a>
      ${extra}
      <nav class="nav">
        <a href="index.html#series" class="hide-sm">Series</a>
        <a href="index.html#about" class="hide-sm">About</a>
        <button class="theme-toggle" onclick="toggleTheme()" role="switch" aria-label="Dark mode" title="Switch light / dark mode"><span class="tt-icon tt-sun"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span><span class="tt-icon tt-moon"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></span><span class="tt-knob"></span></button>
      </nav></div></header>`;
  }
  const footer = () => `<footer>© ${new Date().getFullYear()} ${esc(SITE.name)}. All comics are the property of their creator.</footer>`;

  function card(s) {
    const latest = latestDate(s);
    return `<a class="card" href="${seriesUrl(s)}" style="--accent:${esc(s.color || "")}">
      <div class="card-cover">
        <img src="${esc(s.cover)}" alt="${esc(s.title)} cover" loading="lazy">
        <span class="badge">${esc(s.status || "")}</span>
        ${isNew(latest) ? '<span class="badge new">New</span>' : ""}
      </div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.tagline || "")}</p>
      <div class="tags">${(s.genres || []).map((g) => `<span class="tag">${esc(g)}</span>`).join("")}</div>
    </a>`;
  }

  /* ---------- pages ---------- */
  function renderHome() {
    document.title = SITE.name;
    const sorted = [...SERIES].sort((a, b) => latestDate(b).localeCompare(latestDate(a)));

    const updates = SERIES.flatMap((s) => s.episodes.map((e, i) => ({ s, e, n: i + 1 })))
      .filter((x) => x.e.date)
      .sort((a, b) => b.e.date.localeCompare(a.e.date))
      .slice(0, 6);

    const last = store.get("lastRead", null);
    const lastS = last && findSeries(last.slug);
    const cont = lastS && lastS.episodes[last.ep - 1]
      ? `<h2 class="section-title">Continue reading</h2>
         <a class="continue" href="${readUrl(lastS, last.ep)}">
           <img src="${esc(lastS.cover)}" alt="">
           <div><small>${esc(lastS.title)}</small><strong>Ep. ${last.ep}: ${esc(lastS.episodes[last.ep - 1].title)}</strong></div>
         </a>`
      : "";

    document.body.innerHTML = `${header()}
    <main>
      <section class="hero">
        <h1>${esc(SITE.name)}</h1>
        <p>${esc(SITE.tagline)}</p>
      </section>
      ${cont}
      <h2 class="section-title" id="series">All series <small style="font-size:.9rem;color:var(--muted)">${SERIES.length}</small></h2>
      <div class="grid">${sorted.map(card).join("")}</div>
      <h2 class="section-title">Latest updates</h2>
      <ul class="updates">${updates.map(({ s, e, n }) => `
        <li><a href="${readUrl(s, n)}">
          <img src="${esc(s.cover)}" alt="">
          <div class="meta"><small>${esc(s.title)}</small><br><strong>Ep. ${n}: ${esc(e.title)}</strong></div>
          <small>${fmtDate(e.date)}</small>
        </a></li>`).join("")}</ul>
      <section class="about" id="about">
        <h2>About</h2>
        <p>${esc(SITE.about)}</p>
        ${SITE.links && SITE.links.length ? `<div class="links">${SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}
      </section>
    </main>${footer()}`;
  }

  function renderSeries() {
    const s = findSeries(params.get("s"));
    if (!s) return notFound();
    document.title = `${s.title} · ${SITE.name}`;
    setAccent(s.color);
    const read = readSet(s.slug);
    let newestFirst = store.get("sortNewest", false);
    const nextUnread = s.episodes.findIndex((_, i) => !read.has(i + 1)) + 1;

    const list = () => {
      const items = s.episodes.map((e, i) => ({ e, n: i + 1 }));
      if (newestFirst) items.reverse();
      return items.map(({ e, n }) => `
        <li class="${read.has(n) ? "read" : ""}"><a href="${readUrl(s, n)}">
          <span class="num">#${n}</span>
          <span class="title">${esc(e.title)}</span>
          ${isNew(e.date) && !read.has(n) ? '<span class="dot" title="New"></span>' : ""}
          <span class="date">${fmtDate(e.date)}</span>
        </a></li>`).join("");
    };

    document.body.innerHTML = `${header()}
    <main>
      ${s.banner ? `<img src="${esc(s.banner)}" alt="" style="width:100%;border-radius:var(--radius);aspect-ratio:3/1;object-fit:cover">` : ""}
      <section class="series-head">
        <div class="card-cover"><img src="${esc(s.cover)}" alt="${esc(s.title)} cover"></div>
        <div>
          <div class="tags" style="margin-bottom:.6rem">
            <span class="tag">${esc(s.status || "")}</span>
            ${(s.genres || []).map((g) => `<span class="tag">${esc(g)}</span>`).join("")}
          </div>
          <h1>${esc(s.title)}</h1>
          <p class="desc">${esc(s.description || s.tagline || "")}</p>
          <div class="btn-row">
            ${s.episodes.length ? `<a class="btn" href="${readUrl(s, 1)}">Read first episode</a>` : ""}
            ${nextUnread > 1 ? `<a class="btn ghost" href="${readUrl(s, nextUnread)}">Continue: Ep. ${nextUnread}</a>` : ""}
            ${s.episodes.length > 1 ? `<a class="btn ghost" href="${readUrl(s, s.episodes.length)}">Latest</a>` : ""}
          </div>
        </div>
      </section>
      <div class="ep-toolbar">
        <h2>Episodes <small style="font-size:.9rem;color:var(--muted)">${s.episodes.length}</small></h2>
        <button class="icon-btn" id="sort">${newestFirst ? "Newest first ↓" : "Oldest first ↑"}</button>
      </div>
      ${s.episodes.length ? `<ul class="episodes" id="eps">${list()}</ul>` : `<p class="empty">Episodes coming soon!</p>`}
    </main>${footer()}`;

    $("#sort").onclick = (ev) => {
      newestFirst = !newestFirst;
      store.set("sortNewest", newestFirst);
      ev.target.textContent = newestFirst ? "Newest first ↓" : "Oldest first ↑";
      $("#eps").innerHTML = list();
    };
  }

  function renderReader() {
    const s = findSeries(params.get("s"));
    const n = parseInt(params.get("e"), 10) || 1;
    if (!s || !s.episodes[n - 1]) return notFound();
    const ep = s.episodes[n - 1];
    const total = s.episodes.length;
    document.title = `${s.title} Ep. ${n}: ${ep.title} · ${SITE.name}`;
    document.body.classList.add("reader-page");
    setAccent(s.color);
    store.set("lastRead", { slug: s.slug, ep: n });

    const prev = n > 1 ? readUrl(s, n - 1) : null;
    const next = n < total ? readUrl(s, n + 1) : null;
    const options = s.episodes.map((e, i) =>
      `<option value="${i + 1}" ${i + 1 === n ? "selected" : ""}>Ep. ${i + 1}: ${esc(e.title)}</option>`).join("");

    document.body.innerHTML = `<div class="progress" id="progress"></div>
    ${header(`<a class="reader-title" href="${seriesUrl(s)}"><small>${esc(s.title)}</small><strong>Ep. ${n}: ${esc(ep.title)}</strong></a>`)}
    <div class="strip">${epImages(s, n).map((src, i) =>
      `<img src="${esc(src)}" alt="Page ${i + 1}" ${i > 1 ? 'loading="lazy"' : ""} onload="this.classList.add('loaded')">`).join("")}</div>
    <section class="ep-end">
      <h2>${next ? "End of episode " + n : "You're all caught up!"}</h2>
      <p style="opacity:.7">${next ? "" : s.status === "Completed" ? "This series is complete. Thanks for reading!" : "New episodes are on the way. Check back soon."}</p>
      <div class="btn-row">
        ${next ? `<a class="btn" href="${next}">Next episode →</a>` : ""}
        <a class="btn ghost" href="${seriesUrl(s)}">All episodes</a>
        <a class="btn ghost" href="index.html">More series</a>
      </div>
    </section>
    <nav class="reader-nav" id="rnav">
      <a href="${prev || "#"}" class="${prev ? "" : "disabled"}" title="Previous (←)">‹ Prev</a>
      <select id="jump" aria-label="Jump to episode">${options}</select>
      <a href="${next || "#"}" class="${next ? "" : "disabled"}" title="Next (→)">Next ›</a>
    </nav>`;

    $("#jump").onchange = (e) => (location.href = readUrl(s, e.target.value));

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "SELECT") return;
      if (e.key === "ArrowLeft" && prev) location.href = prev;
      if (e.key === "ArrowRight" && next) location.href = next;
    });

    // Hide UI while scrolling down, show on scroll up; progress bar; mark read near the end
    const hdr = $(".site-header"), nav = $("#rnav"), bar = $("#progress");
    let lastY = scrollY, done = false;
    addEventListener("scroll", () => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      const pct = max > 0 ? y / max : 1;
      bar.style.width = pct * 100 + "%";
      const down = y > lastY && y > 120;
      hdr.classList.toggle("hidden", down);
      nav.classList.toggle("hidden", down && pct < 0.97);
      lastY = y;
      if (!done && pct > 0.9) { done = true; markRead(s.slug, n); }
    }, { passive: true });
    // Tap the comic to toggle the UI (handy on phones)
    $(".strip").addEventListener("click", () => {
      const hide = !hdr.classList.contains("hidden");
      hdr.classList.toggle("hidden", hide);
      nav.classList.toggle("hidden", hide);
    });
  }

  function notFound() {
    document.body.innerHTML = `${header()}<main><div class="empty"><h1>Hmm, that page wandered off.</h1>
      <p><a class="btn" href="index.html">Back to all comics</a></p></div></main>`;
  }

  const page = document.body.dataset.page;
  ({ home: renderHome, series: renderSeries, read: renderReader }[page] || renderHome)();
  applyTheme(document.documentElement.getAttribute("data-theme"));
})();
