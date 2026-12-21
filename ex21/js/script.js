const cacMucMenu = document.querySelectorAll(".menu a");

cacMucMenu.forEach(function (lienKet) {
  lienKet.addEventListener("click", function (suKien) {
    suKien.preventDefault();

    cacMucMenu.forEach(function (khac) {
      khac.classList.remove("dang-chon");
      khac.removeAttribute("aria-current");
    });

    lienKet.classList.add("dang-chon");
    lienKet.setAttribute("aria-current", "page");
  });
});
