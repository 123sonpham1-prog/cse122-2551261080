const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinh = false;
let ketQuaXemTruoc = "0";

function dinhDangSo(so) {
  const lamTron = Math.round(so * 1e10) / 1e10;
  return String(lamTron);
}

// Bộ phân tích biểu thức an toàn: không dùng eval, hỗ trợ + − × ÷ %, () và số thập phân.
function tinhBieuThuc(chuoi) {
  const s = chuoi.replace(/\s+/g, "");
  if (!s) {
    return null;
  }

  let i = 0;

  function laChuSo(c) {
    return c >= "0" && c <= "9";
  }

  function docCoBan() {
    if (i >= s.length) {
      throw new Error("Thiếu toán hạng");
    }

    if (s[i] === "(") {
      i++;
      const giaTri = docBieuThuc();
      if (s[i] !== ")") {
        throw new Error("Thiếu dấu ngoặc đóng");
      }
      i++;
      return giaTri;
    }

    const batDau = i;
    let coDauCham = false;
    while (i < s.length && (laChuSo(s[i]) || (s[i] === "." && !coDauCham))) {
      if (s[i] === ".") {
        coDauCham = true;
      }
      i++;
    }

    if (batDau === i) {
      throw new Error("Ký tự không hợp lệ");
    }

    const so = Number(s.slice(batDau, i));
    if (!Number.isFinite(so)) {
      throw new Error("Số không hợp lệ");
    }
    return so;
  }

  function docNhan() {
    let dau = 1;
    while (i < s.length && (s[i] === "+" || s[i] === "-" || s[i] === "−")) {
      if (s[i] === "-" || s[i] === "−") {
        dau = -dau;
      }
      i++;
    }

    let giaTri = docCoBan() * dau;
    while (i < s.length && s[i] === "%") {
      i++;
      giaTri /= 100;
    }
    return giaTri;
  }

  function docHang() {
    let giaTri = docNhan();
    while (i < s.length && (s[i] === "×" || s[i] === "÷")) {
      const phep = s[i];
      i++;
      const phai = docNhan();
      if (phep === "÷") {
        if (phai === 0) {
          throw new Error("Không thể chia cho 0");
        }
        giaTri /= phai;
      } else {
        giaTri *= phai;
      }
    }
    return giaTri;
  }

  function docBieuThuc() {
    let giaTri = docHang();
    while (i < s.length && (s[i] === "+" || s[i] === "-" || s[i] === "−")) {
      const phep = s[i];
      i++;
      const phai = docHang();
      giaTri = phep === "+" ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  }

  const ketQua = docBieuThuc();
  if (i !== s.length) {
    throw new Error("Biểu thức chưa hoàn chỉnh");
  }
  if (!Number.isFinite(ketQua)) {
    throw new Error("Kết quả không hợp lệ");
  }
  return ketQua;
}

function hienThiBieuThuc(chuoi) {
  return chuoi
    .replace(/\s+/g, "")
    .replace(/([+−×÷])/g, " $1 ")
    .replace(/\s+/g, " ")
    .trim();
}

function capNhatXemTruoc() {
  phepTinhEl.textContent = hienThiBieuThuc(bieuThuc);

  if (!bieuThuc) {
    ketQuaXemTruoc = "0";
    ketQuaEl.textContent = "0";
    ketQuaEl.classList.remove("loi");
    return;
  }

  try {
    const ketQua = tinhBieuThuc(bieuThuc);
    ketQuaXemTruoc = dinhDangSo(ketQua);
    ketQuaEl.textContent = ketQuaXemTruoc;
    ketQuaEl.classList.remove("loi");
  } catch (loi) {
    // Biểu thức đang gõ dở: giữ kết quả xem trước gần nhất.
  }
}

function xoaHet() {
  bieuThuc = "";
  vuaTinh = false;
  ketQuaXemTruoc = "0";
  ketQuaEl.classList.remove("loi");
  capNhatXemTruoc();
}

function xoaMotKyTu() {
  if (vuaTinh) {
    xoaHet();
    return;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatXemTruoc();
}

function tinhKetQua() {
  if (!bieuThuc) {
    ketQuaEl.textContent = "0";
    return;
  }

  try {
    const ketQua = tinhBieuThuc(bieuThuc);
    const ketQuaText = dinhDangSo(ketQua);
    phepTinhEl.textContent = hienThiBieuThuc(bieuThuc) + " =";
    ketQuaEl.textContent = ketQuaText;
    ketQuaEl.classList.remove("loi");
    bieuThuc = ketQuaText;
    ketQuaXemTruoc = ketQuaText;
    vuaTinh = true;
  } catch (loi) {
    ketQuaEl.textContent = loi.message === "Không thể chia cho 0"
      ? "Không thể chia cho 0"
      : "Biểu thức không hợp lệ";
    ketQuaEl.classList.add("loi");
    vuaTinh = false;
  }
}

function laToanTu(kyTu) {
  return ["+", "−", "×", "÷", "%", ")"].includes(kyTu);
}

function bamPhim(giaTri) {
  if (giaTri === "C") {
    xoaHet();
    return;
  }

  if (giaTri === "=") {
    tinhKetQua();
    return;
  }

  if (vuaTinh) {
    if (laToanTu(giaTri)) {
      vuaTinh = false;
    } else {
      bieuThuc = "";
    }
    vuaTinh = false;
  }

  bieuThuc += giaTri;
  capNhatXemTruoc();
}

banPhimEl.addEventListener("click", function (event) {
  const nut = event.target.closest("button[data-gia-tri]");
  if (!nut) {
    return;
  }
  bamPhim(nut.dataset.giaTri);
  nut.blur();
});

document.addEventListener("keydown", function (event) {
  const phim = event.key;

  if (event.target && event.target.tagName === "BUTTON" &&
      (phim === "Enter" || phim === " ")) {
    return;
  }

  if (/^[0-9.]$/.test(phim)) {
    bamPhim(phim);
  } else if (phim === "+" || phim === "%" || phim === "(" || phim === ")") {
    event.preventDefault();
    bamPhim(phim);
  } else if (phim === "-") {
    event.preventDefault();
    bamPhim("−");
  } else if (phim === "*") {
    bamPhim("×");
  } else if (phim === "/") {
    event.preventDefault();
    bamPhim("÷");
  } else if (phim === "Enter" || phim === "=") {
    event.preventDefault();
    bamPhim("=");
  } else if (phim === "Escape" || phim.toLowerCase() === "c") {
    bamPhim("C");
  } else if (phim === "Backspace") {
    event.preventDefault();
    xoaMotKyTu();
  }
});

xoaHet();
