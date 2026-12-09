// Case study pull quote slider: previous / next, dots, arrow keys and swipes; the quotes fade between.
document.querySelectorAll("[data-pq-slider]").forEach((el) => {
  const slides = [...el.querySelectorAll(".pq-slide")];
  const dots = [...el.querySelectorAll("[data-pq-dot]")];
  let i = 0;
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.classList.toggle("is-active", k === i);
      if (k === i) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
    });
    dots.forEach((d, k) => {
      d.classList.toggle("is-active", k === i);
      if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
    });
  };
  el.querySelector("[data-pq-prev]").addEventListener("click", () => go(i - 1));
  el.querySelector("[data-pq-next]").addEventListener("click", () => go(i + 1));
  dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.pqDot)));
  el.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); go(i - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); go(i + 1); }
  });
  let x0 = null;
  el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
});
