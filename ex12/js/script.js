const formLich = document.getElementById("form-lich");

const namEl = document.getElementById("nam");
const thangEl = document.getElementById("thang");
const ngayEl = document.getElementById("ngay");
const thuEl = document.getElementById("thu");
const loiChaoEl = document.getElementById("loi-chao");
const thongBaoEl = document.getElementById("thong-bao");

const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const tenThang = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4",
  "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8",
  "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
];

function hienThiLoiChao() {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChaoEl.textContent = "Chào buổi chiều!";
  } else {
    loiChaoEl.textContent = "Chào buổi tối!";
  }
}

function inLich(ngay, thang, nam) {
  // monthIndex trong Date bắt đầu từ 0 nên phải trừ tháng đi 1.
  const ngayCanKiemTra = new Date(nam, thang - 1, ngay);

  // Kiểm tra ngày/tháng có thực sự tồn tại hay không.
  if (
    ngayCanKiemTra.getFullYear() !== nam ||
    ngayCanKiemTra.getMonth() !== thang - 1 ||
    ngayCanKiemTra.getDate() !== ngay
  ) {
    thongBaoEl.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng nhập lại.";
    return;
  }

  const thuTrongTuan = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(ngayCanKiemTra);

  namEl.textContent = nam;
  thangEl.textContent = tenThang[thang - 1];
  ngayEl.textContent = ngay;
  thuEl.textContent = thuTrongTuan.charAt(0).toLocaleUpperCase("vi-VN") +
    thuTrongTuan.slice(1);

  thongBaoEl.textContent = "";
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();

  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  if (!Number.isInteger(ngay) || !Number.isInteger(thang) ||
      !Number.isInteger(nam) || ngay < 1 || thang < 1 || thang > 12 || nam < 1) {
    thongBaoEl.textContent = "Vui lòng nhập ngày, tháng, năm hợp lệ.";
    return;
  }

  inLich(ngay, thang, nam);
});

// Hiển thị ngày hiện tại khi vừa mở trang.
const homNay = new Date();
inputNgay.value = homNay.getDate();
inputThang.value = homNay.getMonth() + 1;
inputNam.value = homNay.getFullYear();

inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
hienThiLoiChao();
