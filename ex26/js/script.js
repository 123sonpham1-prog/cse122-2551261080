const formClb = document.getElementById("form-clb");
const vungThongBao = document.getElementById("thong-bao");

function hienThongBao(noiDung, loai) {
  vungThongBao.innerHTML = "";

  if (!noiDung) {
    return;
  }

  const hopThongBao = document.createElement("div");
  hopThongBao.className = "alert alert-" + loai + " mb-0";
  hopThongBao.setAttribute("role", "alert");
  hopThongBao.textContent = noiDung;
  vungThongBao.appendChild(hopThongBao);
}

formClb.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!formClb.checkValidity()) {
    formClb.classList.add("was-validated");
    hienThongBao("Vui lòng kiểm tra lại các thông tin bắt buộc trước khi đăng ký.", "danger");
    return;
  }

  formClb.classList.remove("was-validated");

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
  formClb.classList.remove("was-validated");
  hienThongBao("", "success");
});
