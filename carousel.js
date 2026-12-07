const carousel = document.querySelector(".carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll("[data-carousel-slide]")];
  const indicators = [...carousel.querySelectorAll("[data-carousel-indicator]")];
  const toggleButton = carousel.querySelector("[data-carousel-toggle]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentIndex = 0;
  let isPaused = prefersReducedMotion.matches;
  let timer;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentIndex;
    });
    indicators.forEach((indicator, indicatorIndex) => {
      if (indicatorIndex === currentIndex) {
        indicator.setAttribute("aria-current", "true");
      } else {
        indicator.removeAttribute("aria-current");
      }
    });
  }

  function stopRotation() {
    window.clearInterval(timer);
    timer = undefined;
  }

  function startRotation() {
    stopRotation();
    if (
      isPaused ||
      prefersReducedMotion.matches ||
      slides.length < 2 ||
      carousel.matches(":hover") ||
      carousel.contains(document.activeElement)
    ) return;
    timer = window.setInterval(() => showSlide(currentIndex + 1), 6000);
  }

  function updateToggle() {
    toggleButton.textContent = isPaused ? "Play" : "Pause";
    toggleButton.setAttribute("aria-label", `${isPaused ? "Play" : "Pause"} slideshow`);
  }

  carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => {
    showSlide(currentIndex - 1);
    startRotation();
  });
  carousel.querySelector("[data-carousel-next]").addEventListener("click", () => {
    showSlide(currentIndex + 1);
    startRotation();
  });
  indicators.forEach(indicator => {
    indicator.addEventListener("click", () => {
      showSlide(Number(indicator.dataset.carouselIndicator));
      startRotation();
    });
  });
  toggleButton.addEventListener("click", () => {
    isPaused = !isPaused;
    updateToggle();
    startRotation();
  });
  carousel.addEventListener("mouseenter", stopRotation);
  carousel.addEventListener("mouseleave", startRotation);
  carousel.addEventListener("focusin", stopRotation);
  carousel.addEventListener("focusout", event => {
    if (!carousel.contains(event.relatedTarget)) startRotation();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopRotation();
    else startRotation();
  });
  prefersReducedMotion.addEventListener("change", event => {
    if (event.matches) {
      isPaused = true;
      updateToggle();
    }
    startRotation();
  });

  showSlide(0);
  updateToggle();
  startRotation();
}
