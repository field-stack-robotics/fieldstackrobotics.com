// FAQ dropdowns (Caretta and Contact pages). Loaded on every page from conf.py;
// does nothing on pages without a dropdown.
// Opening: the answer slides open and the page scrolls down by the same amount.
// Closing: the answer slides shut and the page scrolls back up by the same amount.
const FAQ_SCROLL_MS = 900;   // longer = slower

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function slowScrollBy(dy) {
  if (!dy) return;
  if (reduceMotion()) { window.scrollBy(0, dy); return; }
  const y0 = window.scrollY, t0 = performance.now();
  requestAnimationFrame(function step(now) {
    const t = Math.min(1, (now - t0) / FAQ_SCROLL_MS);
    window.scrollTo(0, y0 + dy * ease(t));
    if (t < 1) requestAnimationFrame(step);
  });
}

function slide(d, from, to, done) {
  if (reduceMotion()) { done(); return; }
  d.style.overflow = "hidden";
  const a = d.animate([{ height: from + "px" }, { height: to + "px" }],
                      { duration: FAQ_SCROLL_MS, easing: "ease-in-out" });
  a.onfinish = () => { d.style.overflow = ""; done(); };
}

// Runs from <head>, before the page is built: wait for the page, then find the dropdowns.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("details.sd-dropdown").forEach((d) => {
    d.querySelector("summary").addEventListener("click", (e) => {
      e.preventDefault();
      if (d.dataset.sliding) return;
      d.dataset.sliding = "1";
      const start = d.offsetHeight;
      if (!d.open) {
        d.open = true;
        const end = d.offsetHeight;
        const room = d.getBoundingClientRect().top - 90;   // keep the question under the top bar
        slide(d, start, end, () => delete d.dataset.sliding);
        slowScrollBy(Math.max(0, Math.min(end - start, room)));
      } else {
        d.open = false;
        const end = d.offsetHeight;
        d.open = true;                                       // stay open while it slides shut
        slide(d, start, end, () => { d.open = false; delete d.dataset.sliding; });
        slowScrollBy(-Math.min(start - end, window.scrollY));
      }
    });
  });
});
