// Persona journeys (hidden homepage version /home-journeys, _includes/journeys.njk; Dec 2026).
// Choosing "You are…" and Show me opens that persona's six slides in a full-screen dialog. Back / Next, the arrow
// keys and swipes move through them; Escape or Close shuts it. The address keeps the persona and step
// (#you=medtech-marketer&step=2), so a journey can be linked to directly. A film loads only when its slide opens and
// pauses when you leave it. GA4 events (only if the visitor accepted cookies): journey_open, journey_step and, from
// contact-form.js, generate_lead when the Book a call form is sent.
(function () {
  const dialog = document.querySelector("[data-journey]");
  const prompt = document.querySelector("[data-journey-prompt]");
  if (!dialog || !prompt) return;
  const who = dialog.querySelector("[data-journey-who]");
  const stepEl = dialog.querySelector("[data-journey-step]");
  const back = dialog.querySelector("[data-journey-back]");
  const next = dialog.querySelector("[data-journey-next]");
  const dots = Array.from(dialog.querySelectorAll(".journey_dots li"));
  let persona = null, slides = [], index = 0;

  // Films wait until their slide opens (set before Vidstack upgrades the players)
  dialog.querySelectorAll("media-player").forEach((p) => p.setAttribute("load", "custom"));

  const track = (name, params) => { if (typeof window.gtag === "function") window.gtag("event", name, params); };
  const labelFor = (slug) => { const o = prompt.querySelector('option[value="' + slug + '"]'); return o ? o.textContent : slug; };

  function setHash() {
    const h = "#you=" + persona.dataset.persona + "&step=" + (index + 1);
    if (location.hash !== h) history.replaceState(null, "", h);
  }

  function show(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, n) => {
      const on = n === i;
      if (!on && s.classList.contains("is-active")) s.querySelectorAll("media-player").forEach((p) => { try { p.pause(); } catch (e) {} });
      s.classList.toggle("is-active", on);
      s.toggleAttribute("inert", !on);
    });
    const cur = slides[i];
    cur.scrollTop = 0;
    cur.querySelectorAll("media-player").forEach((p) => { try { p.startLoading(); } catch (e) {} });
    index = i;
    stepEl.textContent = i + 1;
    dots.forEach((d, n) => { d.classList.toggle("is-done", n < i); d.classList.toggle("is-current", n === i); });
    back.disabled = i === 0;
    next.hidden = i === slides.length - 1;
    next.firstChild.textContent = i === slides.length - 2 ? "Book a call " : "Next ";
    setHash();
    track("journey_step", { persona: persona.dataset.persona, step: i + 1 });
  }

  function open(slug, step) {
    const target = dialog.querySelector('[data-persona="' + slug + '"]');
    if (!target) return;
    dialog.querySelectorAll("[data-persona]").forEach((p) => { p.hidden = p !== target; });
    persona = target;
    slides = Array.from(target.querySelectorAll(".journey_slide"));
    who.textContent = labelFor(slug);
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    track("journey_open", { persona: slug });
    show((step || 1) - 1);
    next.focus();
  }

  function close() {
    slides.forEach((s) => s.querySelectorAll("media-player").forEach((p) => { try { p.pause(); } catch (e) {} }));
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
    prompt.querySelector("select").focus();
  });

  prompt.addEventListener("submit", (e) => {
    e.preventDefault();
    const slug = prompt.querySelector("select").value;
    if (slug) open(slug, 1);
  });
  back.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  dialog.querySelector("[data-journey-close]").addEventListener("click", close);

  dialog.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, select, media-player")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
  });

  let x0 = null;
  dialog.addEventListener("touchstart", (e) => { x0 = e.target.closest("media-player, input, textarea") ? null : e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 60) show(index + (dx < 0 ? 1 : -1));
  });

  dialog.querySelectorAll("[data-journey-book]").forEach((a) => a.addEventListener("click", () => track("journey_book", { persona: persona && persona.dataset.persona })));

  // Open straight from a link: #you=<persona>&step=<n>
  const m = location.hash.match(/you=([a-z0-9-]+)(?:&step=(\d))?/);
  if (m) {
    prompt.querySelector("select").value = m[1];
    open(m[1], parseInt(m[2], 10) || 1);
  }
})();
