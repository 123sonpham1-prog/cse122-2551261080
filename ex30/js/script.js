const cacLienKetSidebar = document.querySelectorAll(".sidebar .nav-link");

cacLienKetSidebar.forEach(function (lienKet) {
  lienKet.addEventListener("click", function (suKien) {
    suKien.preventDefault();

    cacLienKetSidebar.forEach(function (khac) {
      khac.classList.remove("active", "bg-primary", "text-white");
      khac.classList.add("text-white-50");
    });

    lienKet.classList.remove("text-white-50");
    lienKet.classList.add("active", "bg-primary", "text-white");
  });
});

const nutThemBaiTap = document.querySelector(".noi-dung-chinh .btn-primary");
const dauTrangChinh = document.querySelector(".noi-dung-chinh > div");

nutThemBaiTap.addEventListener("click", function () {
  let thongBao = document.getElementById("thong-bao-them");

  if (!thongBao) {
    thongBao = document.createElement("div");
    thongBao.id = "thong-bao-them";
    thongBao.className = "alert alert-success alert-dismissible fade show";
    thongBao.setAttribute("role", "alert");
    thongBao.innerHTML = 'Đã mở biểu mẫu thêm bài tập mới. <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Đóng"></button>';
    dauTrangChinh.insertAdjacentElement("afterend", thongBao);
  }
});
