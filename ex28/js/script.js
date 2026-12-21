const trinh = document.getElementById("trinh");
const carousel = bootstrap.Carousel.getOrCreateInstance(trinh);

trinh.addEventListener("focusin", function () {
  carousel.pause();
});

trinh.addEventListener("focusout", function (suKien) {
  if (!trinh.contains(suKien.relatedTarget)) {
    carousel.cycle();
  }
});
