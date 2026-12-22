const bangGia = document.querySelector(".bang-gia");
const thongBaoGoi = document.createElement("p");

thongBaoGoi.className = "thong-bao-goi";
thongBaoGoi.setAttribute("role", "status");
bangGia.insertAdjacentElement("afterend", thongBaoGoi);

document.querySelectorAll(".nut-goi").forEach(function (nut) {
  nut.addEventListener("click", function () {
    const goi = nut.closest(".goi");
    const tenGoi = goi.querySelector(".ten-goi").textContent.trim();
    const gia = goi.querySelector(".gia").textContent.replace(/\s+/g, " ").trim();
    thongBaoGoi.textContent = "Bạn đã chọn gói " + tenGoi + " — " + gia + ".";
  });
});
