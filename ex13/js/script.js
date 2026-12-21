const cacOTai = {
  gioChuc: document.getElementById("gio-chuc"),
  gioDonVi: document.getElementById("gio-don-vi"),
  phutChuc: document.getElementById("phut-chuc"),
  phutDonVi: document.getElementById("phut-don-vi"),
  giayChuc: document.getElementById("giay-chuc"),
  giayDonVi: document.getElementById("giay-don-vi")
};

const haiCham = [
  document.getElementById("hai-cham-1"),
  document.getElementById("hai-cham-2")
];

const loiChaoEl = document.getElementById("loi-chao");

function haiChuSo(n) {
  return String(n).padStart(2, "0");
}

function datAnh(phanTu, chuSo) {
  phanTu.src = "images/0" + chuSo + ".gif";
  phanTu.alt = "Chữ số " + chuSo;
}

function capNhatDongHo() {
  const bayGio = new Date();
  const gio = haiChuSo(bayGio.getHours());
  const phut = haiChuSo(bayGio.getMinutes());
  const giay = haiChuSo(bayGio.getSeconds());

  datAnh(cacOTai.gioChuc, gio[0]);
  datAnh(cacOTai.gioDonVi, gio[1]);
  datAnh(cacOTai.phutChuc, phut[0]);
  datAnh(cacOTai.phutDonVi, phut[1]);
  datAnh(cacOTai.giayChuc, giay[0]);
  datAnh(cacOTai.giayDonVi, giay[1]);

  capNhatLoiChao(bayGio.getHours());
}

function capNhatLoiChao(gio) {
  if (gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChaoEl.textContent = "Chào buổi chiều";
  } else {
    loiChaoEl.textContent = "Chào buổi tối";
  }
}

function nhapNhayHaiCham() {
  haiCham.forEach(function (anh) {
    anh.classList.toggle("an");
  });
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
setInterval(nhapNhayHaiCham, 500);
