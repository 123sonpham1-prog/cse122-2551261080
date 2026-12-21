const carouselEl = document.getElementById("carousel");
const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl);

carouselEl.addEventListener("focusin", function () {
  carousel.pause();
});

carouselEl.addEventListener("focusout", function (event) {
  if (!carouselEl.contains(event.relatedTarget)) {
    carousel.cycle();
  }
});
