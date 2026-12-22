const menu = document.getElementById("menu");
const cacLienKetMenu = menu.querySelectorAll(".nav-link");

cacLienKetMenu.forEach(function (lienKet) {
  lienKet.addEventListener("click", function (suKien) {
    suKien.preventDefault();
    cacLienKetMenu.forEach(function (khac) {
      khac.classList.remove("active");
      khac.removeAttribute("aria-current");
    });
    
    lienKet.classList.add("active");
    lienKet.setAttribute("aria-current", "page");

    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
document.getElementById("nam").textContent = new Date().getFullYear();
