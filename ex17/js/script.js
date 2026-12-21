const formDangKy = document.getElementById("form-dang-ky");
const thongBaoChung = document.getElementById("thong-bao-chung");

const truong = {
  hoTen: {
    input: document.getElementById("ho-ten"),
    tb: document.getElementById("tb-ho-ten")
  },
  email: {
    input: document.getElementById("email"),
    tb: document.getElementById("tb-email")
  },
  matKhau: {
    input: document.getElementById("mat-khau"),
    tb: document.getElementById("tb-mat-khau")
  },
  xacNhan: {
    input: document.getElementById("xac-nhan"),
    tb: document.getElementById("tb-xac-nhan")
  }
};

const daCham = {
  hoTen: false,
  email: false,
  matKhau: false,
  xacNhan: false
};

function kiemTraHoTen() {
  const giaTri = truong.hoTen.input.value.trim();
  if (!giaTri) {
    return { hopLe: false, thongDiep: "Vui lòng nhập họ và tên" };
  }
  if (giaTri.length < 2) {
    return { hopLe: false, thongDiep: "Họ và tên phải có ít nhất 2 ký tự" };
  }
  return { hopLe: true, thongDiep: "Hợp lệ" };
}

function kiemTraEmail() {
  const giaTri = truong.email.input.value.trim();
  const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!giaTri) {
    return { hopLe: false, thongDiep: "Vui lòng nhập email" };
  }
  if (mauEmail.test(giaTri)) {
    return { hopLe: true, thongDiep: "Hợp lệ" };
  }

  const viTriA = giaTri.indexOf("@");
  if (viTriA === -1) {
    return { hopLe: false, thongDiep: "Email không hợp lệ (thiếu ký tự @)" };
  }

  const phanTenMien = giaTri.slice(viTriA + 1);
  if (!phanTenMien || !phanTenMien.includes(".")) {
    return { hopLe: false, thongDiep: "Email không hợp lệ (thiếu tên miền)" };
  }
  return { hopLe: false, thongDiep: "Email không hợp lệ" };
}

function kiemTraMatKhau() {
  const giaTri = truong.matKhau.input.value;
  if (!giaTri) {
    return { hopLe: false, thongDiep: "Vui lòng nhập mật khẩu" };
  }
  if (giaTri.length < 6) {
    return { hopLe: false, thongDiep: "Mật khẩu phải có ít nhất 6 ký tự" };
  }
  return { hopLe: true, thongDiep: "Hợp lệ" };
}

function kiemTraXacNhan() {
  const giaTri = truong.xacNhan.input.value;
  if (!giaTri) {
    return { hopLe: false, thongDiep: "Vui lòng xác nhận mật khẩu" };
  }
  if (giaTri !== truong.matKhau.input.value) {
    return { hopLe: false, thongDiep: "Mật khẩu xác nhận không khớp" };
  }
  return { hopLe: true, thongDiep: "Hợp lệ" };
}

function hienThiKetQua(truongCanKiemTra, ketQua) {
  const oNhap = truongCanKiemTra.input;
  const vungTb = truongCanKiemTra.tb;

  oNhap.classList.toggle("ok", ketQua.hopLe);
  oNhap.classList.toggle("loi", !ketQua.hopLe);
  oNhap.setAttribute("aria-invalid", String(!ketQua.hopLe));

  vungTb.classList.toggle("ok", ketQua.hopLe);
  vungTb.classList.toggle("loi", !ketQua.hopLe);
  vungTb.textContent = (ketQua.hopLe ? "✓ " : "✗ ") + ketQua.thongDiep;
}

function kiemTraMotTruong(tenTruong) {
  let ketQua;

  if (tenTruong === "hoTen") {
    ketQua = kiemTraHoTen();
  } else if (tenTruong === "email") {
    ketQua = kiemTraEmail();
  } else if (tenTruong === "matKhau") {
    ketQua = kiemTraMatKhau();
  } else {
    ketQua = kiemTraXacNhan();
  }

  hienThiKetQua(truong[tenTruong], ketQua);
  return ketQua.hopLe;
}

function anThongBaoChung() {
  thongBaoChung.textContent = "";
  thongBaoChung.classList.remove("thanh-cong");
}

truong.hoTen.input.addEventListener("input", function () {
  daCham.hoTen = true;
  anThongBaoChung();
  kiemTraMotTruong("hoTen");
});

truong.email.input.addEventListener("input", function () {
  daCham.email = true;
  anThongBaoChung();
  kiemTraMotTruong("email");
});

truong.matKhau.input.addEventListener("input", function () {
  daCham.matKhau = true;
  anThongBaoChung();
  kiemTraMotTruong("matKhau");
  if (daCham.xacNhan || truong.xacNhan.input.value) {
    kiemTraMotTruong("xacNhan");
  }
});

truong.xacNhan.input.addEventListener("input", function () {
  daCham.xacNhan = true;
  anThongBaoChung();
  kiemTraMotTruong("xacNhan");
});

formDangKy.addEventListener("submit", function (event) {
  event.preventDefault();

  daCham.hoTen = true;
  daCham.email = true;
  daCham.matKhau = true;
  daCham.xacNhan = true;

  const hopLeHoTen = kiemTraMotTruong("hoTen");
  const hopLeEmail = kiemTraMotTruong("email");
  const hopLeMatKhau = kiemTraMotTruong("matKhau");
  const hopLeXacNhan = kiemTraMotTruong("xacNhan");

  anThongBaoChung();

  if (!hopLeHoTen) {
    truong.hoTen.input.focus();
    return;
  }
  if (!hopLeEmail) {
    truong.email.input.focus();
    return;
  }
  if (!hopLeMatKhau) {
    truong.matKhau.input.focus();
    return;
  }
  if (!hopLeXacNhan) {
    truong.xacNhan.input.focus();
    return;
  }

  thongBaoChung.textContent = "✓ Đăng ký thành công! Thông tin đã được kiểm tra hợp lệ.";
  thongBaoChung.classList.add("thanh-cong");
});
