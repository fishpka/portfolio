const siteHeader = document.querySelector(".site-header");

function syncHeaderSurface() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
}

syncHeaderSurface();
window.addEventListener("scroll", syncHeaderSurface, { passive: true });
