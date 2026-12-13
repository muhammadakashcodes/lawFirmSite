/* Mobile menu: aria-expanded, Esc to close, focus trap, focus returns to the toggle. */
(() => {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  const closeBtn = document.getElementById("menu-close");
  if (!btn || !menu || !closeBtn) return;
  const bg = document.querySelectorAll("header, main, footer");
  const isOpen = () => !menu.classList.contains("hidden");
  const open = () => {
    menu.classList.remove("hidden");
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("overflow-hidden");
    bg.forEach((el) => {
      el.inert = true;
    });
    closeBtn.focus();
  };
  const close = (returnFocus = true) => {
    menu.classList.add("hidden");
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("overflow-hidden");
    bg.forEach((el) => {
      el.inert = false;
    });
    if (returnFocus) btn.focus();
  };
  btn.addEventListener("click", open);
  closeBtn.addEventListener("click", () => close());
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) close(false);
  });
  document.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") return close();
    if (e.key !== "Tab") return;
    const f = menu.querySelectorAll("a[href], button");
    const first = f[0],
      last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => {
    if (e.matches && isOpen()) close(false);
  });
})();

/* Sticky header: transparent over the hero, solid and compact once the page scrolls. */
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () =>
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  update();
  window.addEventListener("scroll", update, { passive: true });
})();
