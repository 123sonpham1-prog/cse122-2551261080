document.addEventListener("DOMContentLoaded", function () {
  const trinh = document.getElementById("trinh");

  if (!trinh || !window.bootstrap) {
    return;
  }

  const carousel = window.bootstrap.Carousel.getOrCreateInstance(trinh, { autoplay: true });
  const nutTamDung = trinh.querySelector(".carousel-control-play-pause");
  let tamDungViFocus = false;

  trinh.addEventListener("focusin", function () {
    if (trinh.classList.contains("carousel-playing")) {
      tamDungViFocus = true;
      carousel.pause();
    }
  });

  trinh.addEventListener("focusout", function (suKien) {
    if (trinh.contains(suKien.relatedTarget) || !tamDungViFocus) {
      return;
    }

    tamDungViFocus = false;
    if (!nutTamDung || !nutTamDung.classList.contains("paused")) {
      carousel.cycle();
    }
  });
});
