const cacDacSan = document.querySelectorAll(".hop-dac-san li");

cacDacSan.forEach(function (mon) {
  mon.tabIndex = 0;
  mon.addEventListener("click", function () {
    mon.classList.toggle("chon");
  });
  mon.addEventListener("keydown", function (suKien) {
    if (suKien.key === "Enter" || suKien.key === " ") {
      suKien.preventDefault();
      mon.classList.toggle("chon");
    }
  });
});
