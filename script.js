const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-button");
const nav = document.getElementById("site-nav");
const desktopNavQuery = window.matchMedia("(min-width: 1025px)");

function setNavOpen(isOpen) {
  if (!menuButton || !nav) return;
  nav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

function closeNav() {
  setNavOpen(false);
}

if (menuButton && nav) {
  menuButton.setAttribute("aria-label", "Open menu");

  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    setNavOpen(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      window.setTimeout(closeNav, 0);
    });
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) return;
    if (nav.contains(event.target) || menuButton.contains(event.target)) return;
    closeNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  const handleBreakpoint = () => {
    if (desktopNavQuery.matches) closeNav();
  };

  if (typeof desktopNavQuery.addEventListener === "function") {
    desktopNavQuery.addEventListener("change", handleBreakpoint);
  } else if (typeof desktopNavQuery.addListener === "function") {
    desktopNavQuery.addListener(handleBreakpoint);
  }
}
