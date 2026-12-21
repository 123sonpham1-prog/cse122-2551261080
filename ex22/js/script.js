const congGat = document.getElementById("cong-gat");
const trangThaiEl = document.getElementById("trang-thai");

function capNhatTrangThai() {
  const dangToi = document.body.classList.contains("toi");

  congGat.setAttribute("aria-checked", String(dangToi));
  congGat.setAttribute("aria-label", dangToi ? "Tắt chế độ tối" : "Bật chế độ tối");

  if (dangToi) {
    trangThaiEl.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
  } else {
    trangThaiEl.textContent = "Đây là giao diện ở chế độ SÁNG (đang tắt).";
  }
}

congGat.addEventListener("click", function () {
  document.body.classList.toggle("toi");
  capNhatTrangThai();
});

capNhatTrangThai();
