const gallery = document.getElementById("paper-gallery");
const controls = document.querySelector(".gallery-controls");
const previous = controls.querySelector('[data-direction="-1"]');
const next = controls.querySelector('[data-direction="1"]');
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateControls() {
  const lastOffset = gallery.scrollWidth - gallery.clientWidth;
  controls.hidden = lastOffset < 2;
  previous.disabled = gallery.scrollLeft < 2;
  next.disabled = gallery.scrollLeft >= lastOffset - 2;
}

function moveGallery(direction) {
  const first = gallery.children[0];
  const second = gallery.children[1];
  if (!second) return;

  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  gallery.scrollBy({
    left: step * direction,
    behavior: reduceMotion.matches ? "instant" : "smooth"
  });
}

previous.addEventListener("click", () => moveGallery(-1));
next.addEventListener("click", () => moveGallery(1));
gallery.addEventListener("scroll", updateControls, { passive: true });
new ResizeObserver(updateControls).observe(gallery);
updateControls();

for (const figure of gallery.querySelectorAll("img")) {
  function showFallback() {
    figure.hidden = true;
    figure.parentElement.classList.add("paper-image--interaction");
  }

  figure.addEventListener("error", showFallback, { once: true });
  if (figure.complete && !figure.naturalWidth) showFallback();
}
