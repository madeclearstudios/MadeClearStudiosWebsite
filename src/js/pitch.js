// Sales pitch deck (/pitch, src/pitch.njk) and client proposals (/pitch/p/<slug>/, src/proposal.njk): one slide on
// screen at a time.
// Keys: right / down / space / Page Down = next; left / up / Page Up = previous; Home / End; C = contents; F = full screen;
// Escape closes the contents. The address keeps the slide (#3), so a reload stays put. Case studies can be left out
// of a pitch from the contents (remembered in this browser under mc-pitch-skip). Leaving a slide pauses its video.
// Players load only when their slide comes up (and the next slide's, so it's ready): load="custom" is set here,
// before Vidstack defines its elements, and startLoading() is called from show().
document.querySelectorAll("media-player").forEach((p) => p.setAttribute("load", "custom"));
(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;
  const $ = (s) => document.querySelector(s);
  const cur = $("[data-current]"), total = $("[data-total]"), titleEl = $("[data-slide-title]"), bar = $("[data-progress]");
  const contents = $(".contents"), list = $("[data-contents-list]");
  const KEY = document.body.dataset.skipKey || "mc-pitch-skip"; // per deck (persona decks set data-skip-key); only slides with data-cs (the pitch deck's case studies) can be left out
  let skip = new Set();
  try { skip = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) {}
  let index = 0;

  const visible = () => slides.filter((s) => !s.classList.contains("is-skipped"));

  function applySkip() {
    slides.forEach((s) => s.classList.toggle("is-skipped", !!s.dataset.cs && skip.has(s.dataset.cs)));
    document.querySelectorAll(".work-index li[data-cs]").forEach((li) => li.classList.toggle("is-skipped", skip.has(li.dataset.cs)));
    try { localStorage.setItem(KEY, JSON.stringify(Array.from(skip))); } catch (e) {}
  }

  function pauseMedia(slide) {
    slide.querySelectorAll("media-player").forEach((p) => { try { p.pause(); } catch (e) {} });
  }

  // Start loading the players on slide i and the next one. Before Vidstack has defined <media-player> this does
  // nothing, so it runs again once it has (see the end of this file)
  function loadAround(i) {
    const vis = visible();
    [vis[i], vis[i + 1]].forEach((s) => s && s.querySelectorAll("media-player").forEach((p) => { try { p.startLoading(); } catch (e) {} }));
  }

  function show(i, push) {
    const vis = visible();
    if (!vis.length) return;
    i = Math.max(0, Math.min(vis.length - 1, i));
    const next = vis[i];
    slides.forEach((s) => { if (s !== next && s.classList.contains("is-active")) { s.classList.remove("is-active"); pauseMedia(s); } });
    next.classList.add("is-active");
    loadAround(i);
    next.scrollTop = 0;
    index = i;
    cur.textContent = i + 1;
    total.textContent = vis.length;
    titleEl.textContent = next.dataset.title || "";
    bar.style.width = (vis.length > 1 ? (i / (vis.length - 1)) * 100 : 100) + "%";
    const hash = "#" + (i + 1);
    if (location.hash !== hash) history[push ? "pushState" : "replaceState"](null, "", hash);
    markContents();
  }

  const go = (d) => show(index + d, false);

  function goToSlide(el) {
    const i = visible().indexOf(el);
    if (i >= 0) show(i, true);
  }

  // Contents: every visible slide plus the case studies' tick boxes
  function buildContents() {
    list.innerHTML = "";
    let n;
    const seenCs = new Set();
    slides.forEach((s) => {
      const cs = s.dataset.cs;
      if (cs && seenCs.has(cs)) return; // one row per case study (its first slide)
      if (cs) seenCs.add(cs);
      const skipped = s.classList.contains("is-skipped");
      n = visible().indexOf(s) + 1;
      const li = document.createElement("li");
      li.className = (cs ? "is-case " : "") + (skipped ? "is-skipped" : "");
      if (cs) {
        const box = document.createElement("input");
        box.type = "checkbox"; box.checked = !skipped;
        box.setAttribute("aria-label", "Include " + (s.dataset.title || cs));
        box.addEventListener("change", () => { box.checked ? skip.delete(cs) : skip.add(cs); refresh(); });
        li.appendChild(box);
      }
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "contents_go"; btn.disabled = skipped;
      btn.innerHTML = "<span>" + (skipped ? "" : n) + "</span><span></span>";
      btn.lastChild.textContent = s.dataset.title || "Slide";
      btn.addEventListener("click", () => { closeContents(); goToSlide(s); });
      li._slide = s;
      li.appendChild(btn);
      list.appendChild(li);
    });
    markContents();
  }

  function markContents() {
    const active = slides.find((s) => s.classList.contains("is-active"));
    list.querySelectorAll("li").forEach((li) => {
      const s = li._slide;
      li.classList.toggle("is-current", !!active && (s === active || (!!s.dataset.cs && s.dataset.cs === active.dataset.cs)));
    });
  }

  function refresh() {
    const active = slides.find((s) => s.classList.contains("is-active"));
    applySkip();
    buildContents();
    const vis = visible();
    let i = vis.indexOf(active);
    if (i < 0) i = Math.min(index, vis.length - 1);
    show(i, false);
  }

  let lastFocus = null;
  function openContents() { lastFocus = document.activeElement; contents.hidden = false; buildContents(); (contents.querySelector("[data-close]")).focus(); }
  function closeContents() { contents.hidden = true; if (lastFocus) lastFocus.focus(); }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
  }

  $("[data-prev]").addEventListener("click", () => go(-1));
  $("[data-next]").addEventListener("click", () => go(1));
  $("[data-contents]").addEventListener("click", openContents);
  $("[data-fullscreen]").addEventListener("click", toggleFullscreen);
  contents.querySelector("[data-close]").addEventListener("click", closeContents);
  const showAll = contents.querySelector("[data-all]");
  if (showAll) showAll.addEventListener("click", () => { skip.clear(); refresh(); });
  contents.addEventListener("click", (e) => { if (e.target === contents) closeContents(); });
  document.querySelectorAll("[data-goto]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const el = document.getElementById(a.dataset.goto);
    if (el) goToSlide(el);
  }));

  // A case study's film picker: swap the player's source (and drop the uploaded poster, so Vidstack shows the new film's own)
  document.querySelectorAll(".film-list").forEach((ul) => ul.addEventListener("click", (e) => {
    const btn = e.target.closest(".film-btn");
    if (!btn) return;
    const player = ul.closest(".case-media_main").querySelector("media-player");
    if (!player) return;
    const poster = player.querySelector("media-poster");
    if (poster) poster.removeAttribute("src");
    player.title = btn.dataset.filmTitle;
    player.src = btn.dataset.filmSrc;
    ul.querySelectorAll(".film-btn").forEach((b) => { const on = b === btn; b.classList.toggle("is-current", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
  }));

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (!contents.hidden) { if (e.key === "Escape") closeContents(); return; }
    // Leave keys alone while a video player or a form control has focus
    if (e.target.closest && e.target.closest("media-player, input, textarea, select")) return;
    switch (e.key) {
      case "ArrowRight": case "ArrowDown": case "PageDown": case " ": e.preventDefault(); go(1); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp": e.preventDefault(); go(-1); break;
      case "Home": e.preventDefault(); show(0, true); break;
      case "End": e.preventDefault(); show(visible().length - 1, true); break;
      case "c": case "C": openContents(); break;
      case "f": case "F": toggleFullscreen(); break;
    }
  });

  // Swipe on touch screens
  let x0 = null;
  document.addEventListener("touchstart", (e) => { if (!e.target.closest("media-player")) x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
  });

  // Hide the bar and cursor after a few seconds without the mouse moving (full-screen presenting)
  let idle;
  const wake = () => { document.body.classList.remove("is-idle"); clearTimeout(idle); idle = setTimeout(() => { if (contents.hidden) document.body.classList.add("is-idle"); }, 3000); };
  ["mousemove", "keydown", "touchstart"].forEach((t) => document.addEventListener(t, wake, { passive: true }));

  window.addEventListener("popstate", () => show(parseInt(location.hash.slice(1), 10) - 1 || 0, false));

  applySkip();
  buildContents();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1, false);
  wake();
  if (window.customElements) customElements.whenDefined("media-player").then(() => loadAround(index));
})();
