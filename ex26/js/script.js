const formClb = document.getElementById("form-clb");
const vungThongBao = document.getElementById("thong-bao");
const cacTruong = Array.from(formClb.querySelectorAll("input, select, textarea"));

function hienThongBao(noiDung, loai) {
  vungThongBao.innerHTML = "";

  if (!noiDung) {
    return;
  }

  const hopThongBao = document.createElement("div");
  hopThongBao.className = "alert theme-" + loai + " mb-0";
  hopThongBao.setAttribute("role", "alert");

  const doan = document.createElement("p");
  doan.className = "mb-0";
  doan.textContent = noiDung;
  hopThongBao.appendChild(doan);

  vungThongBao.appendChild(hopThongBao);
}

function danhDauTruong(truong) {
  const khongHopLe = !truong.checkValidity();

  truong.classList.toggle("is-invalid", khongHopLe);
  if (khongHopLe) {
    truong.setAttribute("aria-invalid", "true");
  } else {
    truong.removeAttribute("aria-invalid");
  }
}

cacTruong.forEach(function (truong) {
  function lamSachLoi() {
    if (truong.classList.contains("is-invalid") && truong.checkValidity()) {
      truong.classList.remove("is-invalid");
      truong.removeAttribute("aria-invalid");
    }
  }

  truong.addEventListener("input", lamSachLoi);
  truong.addEventListener("change", lamSachLoi);
});

formClb.addEventListener("submit", function (event) {
  event.preventDefault();

  cacTruong.forEach(danhDauTruong);

  if (!formClb.checkValidity()) {
    hienThongBao("Vui lòng kiểm tra lại các thông tin bắt buộc trước khi đăng ký.", "danger");
    const truongDauTien = cacTruong.find(function (truong) {
      return truong.classList.contains("is-invalid");
    });
    if (truongDauTien) {
      truongDauTien.focus();
    }
    return;
  }

  const duLieu = new FormData(formClb);
  const hoTen = String(duLieu.get("hoTen") || "").trim();
  const maSv = String(duLieu.get("maSv") || "").trim();
  const email = String(duLieu.get("email") || "").trim();
  const lop = String(duLieu.get("lop") || "");
  const kyNang = String(duLieu.get("kyNang") || "");
  const mucTieu = String(duLieu.get("mucTieu") || "").trim();

  let thongDiep = "Đăng ký thành công! Họ và tên: " + hoTen +
    " — Mã sinh viên: " + maSv +
    " — Email: " + email +
    " — Lớp: " + lop +
    " — Kỹ năng yêu thích: " + kyNang;

  if (mucTieu) {
    thongDiep += " — Mục tiêu: " + mucTieu;
  }

  hienThongBao(thongDiep, "success");
});

formClb.addEventListener("reset", function () {
  cacTruong.forEach(function (truong) {
    truong.classList.remove("is-invalid");
    truong.removeAttribute("aria-invalid");
  });
  hienThongBao("", "success");
});
