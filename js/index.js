// The service carousel is optional: detail pages do not include it.
(() => {
  const carouselElement = document.querySelector("#carouselExampleControls");
  if (!carouselElement || !window.bootstrap || !window.jQuery) return;

  const $ = window.jQuery;
  if (!window.matchMedia("(min-width: 768px)").matches) {
    carouselElement.classList.add("slide");
    return;
  }

  new window.bootstrap.Carousel(carouselElement, { interval: false });
  const $inner = $(carouselElement).find(".carousel-inner");
  const items = carouselElement.querySelectorAll(".carousel-item");
  if (!items.length) return;

  let scrollPosition = 0;
  const cardWidth = $(items[0]).outerWidth(true);
  const maxScroll = Math.max(0, $inner[0].scrollWidth - cardWidth * 4);

  $(carouselElement).find(".carousel-control-next").on("click", () => {
    if (scrollPosition < maxScroll) {
      scrollPosition = Math.min(scrollPosition + cardWidth, maxScroll);
      $inner.stop().animate({ scrollLeft: scrollPosition }, 400);
    }
  });

  $(carouselElement).find(".carousel-control-prev").on("click", () => {
    if (scrollPosition > 0) {
      scrollPosition = Math.max(scrollPosition - cardWidth, 0);
      $inner.stop().animate({ scrollLeft: scrollPosition }, 400);
    }
  });
})();
