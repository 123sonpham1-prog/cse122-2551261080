const cacLienKetSidebar = document.querySelectorAll(".sidebar .nav-link");

cacLienKetSidebar.forEach(function (lienKet) {
  lienKet.addEventListener("click", function (suKien) {
    suKien.preventDefault();

    cacLienKetSidebar.forEach(function (khac) {
      khac.classList.remove("active", "bg-primary", "fg-white", "fg-opacity-50");
      khac.classList.add("fg-white", "fg-opacity-50");
    });

    lienKet.classList.remove("fg-opacity-50");
    lienKet.classList.add("active", "bg-primary", "fg-white");
  });
});

const nutThemBaiTap = document.querySelector(".noi-dung-chinh .btn-solid.theme-primary");
const dauTrangChinh = document.querySelector(".noi-dung-chinh > div");

nutThemBaiTap.addEventListener("click", function () {
  let thongBao = document.getElementById("thong-bao-them");

  if (!thongBao) {
    thongBao = document.createElement("div");
    thongBao.id = "thong-bao-them";
    thongBao.className = "alert theme-success align-items-center mb-3";
    thongBao.setAttribute("role", "alert");
    thongBao.innerHTML = '<p class="mb-0">Đã mở biểu mẫu thêm bài tập mới.</p><button type="button" class="btn-close ms-auto" data-bs-dismiss="alert" aria-label="Đóng"></button>';
    dauTrangChinh.insertAdjacentElement("afterend", thongBao);
  }
});
