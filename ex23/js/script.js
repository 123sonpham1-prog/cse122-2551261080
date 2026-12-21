document.querySelectorAll(".o-anh").forEach(function (khung) {
  const chuThich = khung.querySelector("figcaption");

  khung.tabIndex = 0;
  if (chuThich) {
    khung.setAttribute("aria-label", chuThich.textContent.trim());
  }
});
