const anhMuiNe = document.querySelector(".anh-mui-ne img");

if (anhMuiNe) {
  anhMuiNe.tabIndex = 0;

  function daoPhongTo() {
    anhMuiNe.classList.toggle("phong-to");
  }

  anhMuiNe.addEventListener("click", daoPhongTo);
  anhMuiNe.addEventListener("keydown", function (suKien) {
    if (suKien.key === "Enter" || suKien.key === " ") {
      suKien.preventDefault();
      daoPhongTo();
    }
  });
}
