const phanTrang = document.querySelector(".pagination");
const cacMuc = Array.from(phanTrang.querySelectorAll(".page-item"));
const mucTruoc = cacMuc.find(function (muc) {
  return muc.textContent.trim() === "Trước";
});
const mucSau = cacMuc.find(function (muc) {
  return muc.textContent.trim() === "Sau";
});
const mucSo = cacMuc.filter(function (muc) {
  return /^\d+$/.test(muc.textContent.trim());
});
let trangHienTai = 1;

function capNhatPhanTrang() {
  mucSo.forEach(function (muc) {
    const so = Number(muc.textContent.trim());
    const dangChon = so === trangHienTai;

    muc.classList.toggle("active", dangChon);
    if (dangChon) {
      muc.setAttribute("aria-current", "page");
    } else {
      muc.removeAttribute("aria-current");
    }
  });

  const dauTrang = trangHienTai === 1;
  const cuoiTrang = trangHienTai === mucSo.length;
  const lienKetTruoc = mucTruoc.querySelector(".page-link");
  const lienKetSau = mucSau.querySelector(".page-link");

  mucTruoc.classList.toggle("disabled", dauTrang);
  mucSau.classList.toggle("disabled", cuoiTrang);
  lienKetTruoc.setAttribute("aria-disabled", String(dauTrang));
  lienKetSau.setAttribute("aria-disabled", String(cuoiTrang));
  lienKetTruoc.tabIndex = dauTrang ? -1 : 0;
  lienKetSau.tabIndex = cuoiTrang ? -1 : 0;
}

phanTrang.addEventListener("click", function (suKien) {
  const lienKet = suKien.target.closest(".page-link");
  if (!lienKet) {
    return;
  }

  suKien.preventDefault();
  const muc = lienKet.closest(".page-item");
  if (muc.classList.contains("disabled")) {
    return;
  }

  const nhan = muc.textContent.trim();
  if (/^\d+$/.test(nhan)) {
    trangHienTai = Number(nhan);
  } else if (nhan === "Trước") {
    trangHienTai = Math.max(1, trangHienTai - 1);
  } else if (nhan === "Sau") {
    trangHienTai = Math.min(mucSo.length, trangHienTai + 1);
  }

  capNhatPhanTrang();
});

capNhatPhanTrang();
